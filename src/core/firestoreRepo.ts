import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { signInWithPopup, signOut } from 'firebase/auth';
import {
  auth,
  db,
  FOUNDER_EMAIL,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from './firebase';
import { INITIAL_CURRICULUM, INITIAL_SITE_SETTINGS, INITIAL_TRACKS } from './seedData';
import type {
  Certificate,
  ModuleItem,
  ModuleProgress,
  SiteSettings,
  Thesis,
  Track,
  User,
  UserRole,
} from './types';

function cleanUndefined<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) out[k] = v;
  }
  return out as T;
}

export const firestoreRepo = {
  async signInWithGoogle(): Promise<User> {
    const cred = await signInWithPopup(auth, googleProvider);
    const fbUser = cred.user;
    if (!fbUser.email || !fbUser.emailVerified) {
      throw new Error('Please use a verified Google account.');
    }
    const uid = fbUser.uid;
    const isFounder = fbUser.email.toLowerCase() === FOUNDER_EMAIL.toLowerCase();
    const userRef = doc(db, 'users', uid);

    let existingSnap;
    try {
      existingSnap = await getDoc(userRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    }

    const now = new Date().toISOString();
    if (existingSnap.exists()) {
      const existingData = existingSnap.data() as User;
      // Ensure Founder email always holds admin role marker
      if (isFounder && existingData.role !== 'admin') {
        await setDoc(doc(db, 'admins', uid), { uid }).catch(() => undefined);
        const promoted: User = { ...existingData, role: 'admin', updatedAt: now };
        await updateDoc(userRef, { role: 'admin', updatedAt: now });
        return promoted;
      }
      return existingData;
    }

    const profile: User = {
      id: uid,
      name: (fbUser.displayName || fbUser.email.split('@')[0]).slice(0, 120),
      email: fbUser.email,
      role: isFounder ? 'admin' : 'student',
      region: 'Myanmar',
      organization: isFounder ? 'Galaxy Agrinomix' : 'Field Technician',
      joinedAt: now,
      updatedAt: now,
    };

    try {
      await setDoc(userRef, profile);
      if (isFounder) {
        await setDoc(doc(db, 'admins', uid), { uid }).catch(() => undefined);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${uid}`);
    }

    return profile;
  },

  async signOut(): Promise<void> {
    await signOut(auth);
  },

  async getUserProfile(uid: string): Promise<User | null> {
    try {
      const snap = await getDoc(doc(db, 'users', uid));
      if (!snap.exists()) return null;
      return snap.data() as User;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    }
  },

  async createUserProfileIfMissing(profile: User, isFounder: boolean): Promise<void> {
    try {
      await setDoc(doc(db, 'users', profile.id), profile);
      if (isFounder) {
        await setDoc(doc(db, 'admins', profile.id), { uid: profile.id }).catch(() => undefined);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${profile.id}`);
    }
  },

  async updateUserProfile(
    uid: string,
    patch: Partial<Pick<User, 'name' | 'region' | 'organization'>>
  ): Promise<void> {
    try {
      await updateDoc(
        doc(db, 'users', uid),
        cleanUndefined({
          name: patch.name?.slice(0, 120),
          region: patch.region?.slice(0, 100),
          organization: patch.organization?.slice(0, 160),
          updatedAt: new Date().toISOString(),
        })
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
    }
  },

  async listAllUsers(): Promise<User[]> {
    try {
      const q = query(collection(db, 'users'), limit(100));
      const snap = await getDocs(q);
      return snap.docs.map((d) => d.data() as User);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'users');
    }
  },

  async setUserRole(uid: string, role: UserRole): Promise<void> {
    try {
      await updateDoc(doc(db, 'users', uid), {
        role,
        updatedAt: new Date().toISOString(),
      });
      if (role === 'admin') {
        await setDoc(doc(db, 'admins', uid), { uid });
        await deleteDoc(doc(db, 'reviewers', uid)).catch(() => undefined);
      } else if (role === 'reviewer') {
        await setDoc(doc(db, 'reviewers', uid), { uid });
        await deleteDoc(doc(db, 'admins', uid)).catch(() => undefined);
      } else {
        await deleteDoc(doc(db, 'admins', uid)).catch(() => undefined);
        await deleteDoc(doc(db, 'reviewers', uid)).catch(() => undefined);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
    }
  },

  async loadPublicCatalog(isAdmin: boolean): Promise<{
    settings: SiteSettings | null;
    tracks: Track[];
    modules: ModuleItem[];
    initialized: boolean;
  }> {
    let settings: SiteSettings | null = null;
    try {
      const sSnap = await getDoc(doc(db, 'config', 'siteSettings'));
      if (sSnap.exists()) settings = sSnap.data() as SiteSettings;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'config/siteSettings');
    }

    let tracks: Track[] = [];
    try {
      const tSnap = await getDocs(query(collection(db, 'tracks'), limit(30)));
      tracks = tSnap.docs.map((d) => d.data() as Track).sort((a, b) => a.order - b.order);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'tracks');
    }

    let modules: ModuleItem[] = [];
    try {
      const mq = isAdmin
        ? query(collection(db, 'modules'), limit(60))
        : query(collection(db, 'modules'), where('status', '==', 'published'), limit(60));
      const mSnap = await getDocs(mq);
      modules = mSnap.docs.map((d) => d.data() as ModuleItem).sort((a, b) => a.number - b.number);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'modules');
    }

    return {
      settings,
      tracks,
      modules,
      initialized: Boolean(settings && modules.length > 0),
    };
  },

  async loadUserProgress(uid: string): Promise<Record<string, ModuleProgress>> {
    try {
      const snap = await getDocs(query(collection(db, 'progress', uid, 'modules'), limit(60)));
      const map: Record<string, ModuleProgress> = {};
      snap.docs.forEach((d) => {
        const data = d.data() as ModuleProgress & { moduleId: string };
        map[data.moduleId] = {
          completedLessonIds: data.completedLessonIds ?? [],
          bestQuizScore: data.bestQuizScore ?? null,
          quizAttempts: data.quizAttempts ?? 0,
          quizPassed: Boolean(data.quizPassed),
          bestExamScore: data.bestExamScore ?? null,
          examAttempts: data.examAttempts ?? 0,
          examPassed: Boolean(data.examPassed),
          lastAccessedAt: data.lastAccessedAt ?? '',
        };
      });
      return map;
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `progress/${uid}/modules`);
    }
  },

  async saveModuleProgress(uid: string, moduleId: string, prog: ModuleProgress): Promise<void> {
    try {
      await setDoc(doc(db, 'progress', uid, 'modules', moduleId), {
        userId: uid,
        moduleId,
        completedLessonIds: prog.completedLessonIds.slice(0, 60),
        bestQuizScore: prog.bestQuizScore,
        quizAttempts: prog.quizAttempts,
        quizPassed: prog.quizPassed,
        bestExamScore: prog.bestExamScore,
        examAttempts: prog.examAttempts,
        examPassed: prog.examPassed,
        lastAccessedAt: prog.lastAccessedAt,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `progress/${uid}/modules/${moduleId}`);
    }
  },

  async loadCertificates(uid: string | null, isAdmin: boolean): Promise<Certificate[]> {
    if (!uid && !isAdmin) return [];
    try {
      const q = isAdmin
        ? query(collection(db, 'certificates'), limit(100))
        : query(collection(db, 'certificates'), where('userId', '==', uid), limit(100));
      const snap = await getDocs(q);
      return snap.docs
        .map((d) => d.data() as Certificate)
        .sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'certificates');
    }
  },

  async getCertificateById(certId: string): Promise<Certificate | null> {
    const clean = certId.trim();
    if (!clean || !/^[a-zA-Z0-9_-]{1,64}$/.test(clean)) return null;
    try {
      const snap = await getDoc(doc(db, 'certificates', clean));
      if (!snap.exists()) return null;
      return snap.data() as Certificate;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `certificates/${clean}`);
    }
  },

  async saveCertificate(cert: Certificate): Promise<void> {
    try {
      await setDoc(doc(db, 'certificates', cert.id), cleanUndefined({ ...cert }));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `certificates/${cert.id}`);
    }
  },

  async loadTheses(uid: string | null, isReviewerOrAdmin: boolean): Promise<Thesis[]> {
    try {
      if (isReviewerOrAdmin) {
        const snap = await getDocs(query(collection(db, 'theses'), limit(100)));
        return snap.docs
          .map((d) => d.data() as Thesis)
          .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
      }

      const approvedSnap = await getDocs(
        query(collection(db, 'theses'), where('status', '==', 'Approved'), limit(50))
      );
      const map = new Map<string, Thesis>();
      approvedSnap.docs.forEach((d) => map.set(d.id, d.data() as Thesis));

      if (uid) {
        const ownSnap = await getDocs(
          query(collection(db, 'theses'), where('userId', '==', uid), limit(50))
        );
        ownSnap.docs.forEach((d) => map.set(d.id, d.data() as Thesis));
      }

      return Array.from(map.values()).sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'theses');
    }
  },

  async saveThesis(thesis: Thesis): Promise<void> {
    try {
      await setDoc(doc(db, 'theses', thesis.id), cleanUndefined({ ...thesis }));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `theses/${thesis.id}`);
    }
  },

  async updateThesisReview(
    thesisId: string,
    patch: Partial<Pick<Thesis, 'status' | 'reviewerNotes' | 'reviewedAt' | 'honorsCertId'>>
  ): Promise<void> {
    try {
      await updateDoc(doc(db, 'theses', thesisId), cleanUndefined(patch));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `theses/${thesisId}`);
    }
  },

  async saveSiteSettings(settings: SiteSettings): Promise<void> {
    try {
      await setDoc(doc(db, 'config', 'siteSettings'), settings);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'config/siteSettings');
    }
  },

  async saveTrack(track: Track): Promise<void> {
    try {
      await setDoc(doc(db, 'tracks', track.id), track);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `tracks/${track.id}`);
    }
  },

  async saveModule(mod: ModuleItem): Promise<void> {
    try {
      const payload = cleanUndefined({
        ...mod,
        coverImage: mod.coverImage,
        simulatorTag: mod.simulatorTag ?? null,
      });
      await setDoc(doc(db, 'modules', mod.id), payload);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `modules/${mod.id}`);
    }
  },

  async deleteModule(moduleId: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'modules', moduleId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `modules/${moduleId}`);
    }
  },

  /**
   * Explicit one-time Admin bootstrap action to populate Galaxy Agrinomix
   * branding, default track, and the 6 real agronomy core modules in Firestore.
   * Never invoked automatically on mount.
   */
  async initializeCoreCurriculum(): Promise<void> {
    const batch = writeBatch(db);
    batch.set(doc(db, 'config', 'siteSettings'), {
      ...INITIAL_SITE_SETTINGS,
      updatedAt: new Date().toISOString(),
    });
    for (const track of INITIAL_TRACKS) {
      batch.set(doc(db, 'tracks', track.id), track);
    }
    for (const mod of INITIAL_CURRICULUM) {
      batch.set(
        doc(db, 'modules', mod.id),
        cleanUndefined({
          ...mod,
          simulatorTag: mod.simulatorTag ?? null,
        })
      );
    }
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'bootstrap/core-curriculum');
    }
  },
};
