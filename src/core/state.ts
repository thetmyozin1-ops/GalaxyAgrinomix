import { useSyncExternalStore } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, FOUNDER_EMAIL, testConnection } from './firebase';
import { firestoreRepo } from './firestoreRepo';
import { INITIAL_STATE } from './seedData';
import type {
  AppState,
  Certificate,
  CertificateSnapshot,
  Language,
  Lesson,
  ModuleItem,
  ModuleProgress,
  Question,
  ScientificReference,
  SiteSettings,
  Thesis,
  ThesisStatus,
  Track,
  User,
  UserRole,
} from './types';

const LANG_KEY = 'galaxy_agrinomix_lang_v1';

function loadSavedLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'mm' ? 'mm' : 'en';
  } catch {
    return 'en';
  }
}

function generateCertId(prefix: string): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `CERT-${prefix}-${suffix}`;
}

function formatError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  try {
    const parsed = JSON.parse(raw) as { error?: string; operationType?: string; path?: string };
    if (parsed?.error) {
      return `Sync error (${parsed.operationType ?? 'op'} ${parsed.path ?? ''}): ${parsed.error}`;
    }
  } catch {
    // Plain message
  }
  return raw;
}

let state: AppState = {
  ...INITIAL_STATE,
  language: loadSavedLanguage(),
};

const listeners = new Set<() => void>();

function commit(next: AppState): void {
  state = next;
  listeners.forEach((l) => l());
}

function patch(partial: Partial<AppState>): void {
  commit({ ...state, ...partial });
}

export function getState(): AppState {
  return state;
}

export function useAppState(): AppState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => INITIAL_STATE
  );
}

export function getCurrentUser(s: AppState = state): User | null {
  if (!s.currentUserId) return null;
  return s.users.find((u) => u.id === s.currentUserId) ?? null;
}

export function getModuleProgress(userId: string | null, moduleId: string, s: AppState = state): ModuleProgress {
  if (!userId) {
    return {
      completedLessonIds: [],
      bestQuizScore: null,
      quizAttempts: 0,
      quizPassed: false,
      bestExamScore: null,
      examAttempts: 0,
      examPassed: false,
      lastAccessedAt: '',
    };
  }
  return (
    s.progress[userId]?.[moduleId] ?? {
      completedLessonIds: [],
      bestQuizScore: null,
      quizAttempts: 0,
      quizPassed: false,
      bestExamScore: null,
      examAttempts: 0,
      examPassed: false,
      lastAccessedAt: '',
    }
  );
}

export function isModuleUnlocked(userId: string | null, mod: ModuleItem, s: AppState = state): boolean {
  const user = userId ? s.users.find((u) => u.id === userId) : null;
  if (user?.role === 'admin') return true;
  if (mod.number <= 1) return true;
  const prev = s.curriculum
    .filter((m) => m.status === 'published' && m.number < mod.number)
    .sort((a, b) => b.number - a.number)[0];
  if (!prev) return true;
  const prevProg = getModuleProgress(userId, prev.id, s);
  return prevProg.quizPassed;
}

function buildSnapshot(
  settings: SiteSettings,
  moduleTitleEn: string,
  moduleTitleMm: string,
  score: number,
  certId: string,
  issuedAt: string
): CertificateSnapshot {
  return {
    academy_name_en: settings.academyName.en,
    academy_name_mm: settings.academyName.mm,
    logo_url: settings.logoUrl,
    signature_url: settings.signatureUrl,
    signatory_name_en: settings.signatoryName.en,
    signatory_name_mm: settings.signatoryName.mm,
    signatory_title_en: settings.signatoryTitle.en,
    signatory_title_mm: settings.signatoryTitle.mm,
    module_title_en: moduleTitleEn,
    module_title_mm: moduleTitleMm,
    score,
    issued_at: issuedAt,
    cert_id: certId,
  };
}

let bootStarted = false;

async function hydrateFromFirestore(fbUid: string | null, fbEmail: string | null, fbVerified: boolean, fbDisplayName: string | null) {
  patch({ loading: true, syncError: null });
  try {
    let activeUser: User | null = null;
    if (fbUid) {
      activeUser = await firestoreRepo.getUserProfile(fbUid);
      if (!activeUser && fbEmail && fbVerified) {
        const isFounder = fbEmail.toLowerCase() === FOUNDER_EMAIL.toLowerCase();
        const now = new Date().toISOString();
        activeUser = {
          id: fbUid,
          name: (fbDisplayName || fbEmail.split('@')[0]).slice(0, 120),
          email: fbEmail,
          role: isFounder ? 'admin' : 'student',
          region: 'Myanmar',
          organization: isFounder ? 'Galaxy Agrinomix' : 'Field Technician',
          joinedAt: now,
          updatedAt: now,
        };
        await firestoreRepo.createUserProfileIfMissing(activeUser, isFounder);
      }
    }

    const isAdmin = activeUser?.role === 'admin' || (fbVerified && fbEmail?.toLowerCase() === FOUNDER_EMAIL.toLowerCase());
    const isReviewerOrAdmin = isAdmin || activeUser?.role === 'reviewer';

    const [catalog, userProgress, certificates, theses] = await Promise.all([
      firestoreRepo.loadPublicCatalog(Boolean(isAdmin)),
      activeUser ? firestoreRepo.loadUserProgress(activeUser.id) : Promise.resolve({}),
      activeUser ? firestoreRepo.loadCertificates(activeUser.id, Boolean(isAdmin)) : Promise.resolve([]),
      firestoreRepo.loadTheses(activeUser?.id ?? null, Boolean(isReviewerOrAdmin)),
    ]);

    commit({
      ...state,
      authReady: true,
      loading: false,
      dbInitialized: catalog.initialized,
      syncError: null,
      siteSettings: catalog.settings ? { ...INITIAL_STATE.siteSettings, ...catalog.settings } : INITIAL_STATE.siteSettings,
      tracks: catalog.tracks,
      curriculum: catalog.modules,
      users: activeUser ? [activeUser] : [],
      currentUserId: activeUser?.id ?? null,
      progress: activeUser ? { [activeUser.id]: userProgress } : {},
      certificates,
      theses,
    });
  } catch (err) {
    commit({
      ...state,
      authReady: true,
      loading: false,
      syncError: formatError(err),
    });
  }
}

export function initAppStore(): void {
  if (bootStarted) return;
  bootStarted = true;
  void testConnection();
  onAuthStateChanged(auth, (fbUser) => {
    void hydrateFromFirestore(
      fbUser?.uid ?? null,
      fbUser?.email ?? null,
      Boolean(fbUser?.emailVerified),
      fbUser?.displayName ?? null
    );
  });
}

async function persistMasterDiplomaIfEligible(
  user: User,
  progressMap: Record<string, ModuleProgress>
): Promise<Certificate | null> {
  const coreMods = [1, 2, 3, 4, 5, 6]
    .map((num) => state.curriculum.find((m) => m.number === num))
    .filter((m): m is ModuleItem => Boolean(m));
  if (coreMods.length < 6) return null;

  const allPassed = coreMods.every((m) => progressMap[m.id]?.examPassed);
  if (!allPassed) return null;

  const existingMaster = state.certificates.find((c) => c.userId === user.id && c.type === 'master');
  if (existingMaster) return existingMaster;

  const avgScore = Math.round(
    coreMods.reduce((sum, m) => sum + (progressMap[m.id]?.bestExamScore ?? 80), 0) / coreMods.length
  );
  const certId = generateCertId('MSTR');
  const issuedAt = new Date().toISOString();
  const masterCert: Certificate = {
    id: certId,
    userId: user.id,
    studentName: user.name,
    type: 'master',
    issuedAt,
    score: avgScore,
    snapshot: buildSnapshot(
      state.siteSettings,
      'Master Certified Agricultural Technician',
      'မဟာအသိအမှတ်ပြု စိုက်ပျိုးရေးနည်းပညာရှင် ဒီပလိုမာ',
      avgScore,
      certId,
      issuedAt
    ),
  };
  await firestoreRepo.saveCertificate(masterCert);
  return masterCert;
}

export const storeActions = {
  setLanguage(language: Language) {
    try {
      localStorage.setItem(LANG_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
    patch({ language });
  },

  clearSyncError() {
    patch({ syncError: null });
  },

  async refreshAll() {
    const fbUser = auth.currentUser;
    await hydrateFromFirestore(
      fbUser?.uid ?? null,
      fbUser?.email ?? null,
      Boolean(fbUser?.emailVerified),
      fbUser?.displayName ?? null
    );
  },

  async signInWithGoogle(): Promise<{ ok: boolean; error?: string; user?: User }> {
    try {
      const user = await firestoreRepo.signInWithGoogle();
      await hydrateFromFirestore(user.id, user.email, true, user.name);
      return { ok: true, user };
    } catch (err) {
      const message = formatError(err);
      patch({ syncError: message });
      return { ok: false, error: message };
    }
  },

  async logout(): Promise<void> {
    try {
      await firestoreRepo.signOut();
    } catch (err) {
      patch({ syncError: formatError(err) });
    }
  },

  async updateProfile(patchData: Partial<Pick<User, 'name' | 'region' | 'organization'>>): Promise<{ ok: boolean; error?: string }> {
    const current = getCurrentUser();
    if (!current) return { ok: false, error: 'Not signed in.' };
    try {
      await firestoreRepo.updateUserProfile(current.id, patchData);
      patch({
        users: state.users.map((u) =>
          u.id === current.id ? { ...u, ...patchData, updatedAt: new Date().toISOString() } : u
        ),
      });
      return { ok: true };
    } catch (err) {
      const message = formatError(err);
      patch({ syncError: message });
      return { ok: false, error: message };
    }
  },

  async toggleLessonComplete(moduleId: string, lessonId: string): Promise<void> {
    const user = getCurrentUser();
    if (!user) return;
    const prev = getModuleProgress(user.id, moduleId);
    const exists = prev.completedLessonIds.includes(lessonId);
    const nextProg: ModuleProgress = {
      ...prev,
      completedLessonIds: exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId],
      lastAccessedAt: new Date().toISOString(),
    };
    try {
      await firestoreRepo.saveModuleProgress(user.id, moduleId, nextProg);
      patch({
        progress: {
          ...state.progress,
          [user.id]: {
            ...(state.progress[user.id] ?? {}),
            [moduleId]: nextProg,
          },
        },
      });
    } catch (err) {
      patch({ syncError: formatError(err) });
    }
  },

  async recordQuizAttempt(moduleId: string, scorePct: number): Promise<{ passed: boolean; error?: string }> {
    const user = getCurrentUser();
    const mod = state.curriculum.find((m) => m.id === moduleId);
    if (!user || !mod) return { passed: false, error: 'Sign in required.' };
    const passed = scorePct >= mod.quizPassThreshold;
    const prev = getModuleProgress(user.id, moduleId);
    const nextProg: ModuleProgress = {
      ...prev,
      quizAttempts: prev.quizAttempts + 1,
      bestQuizScore: Math.max(prev.bestQuizScore ?? 0, scorePct),
      quizPassed: prev.quizPassed || passed,
      lastAccessedAt: new Date().toISOString(),
    };
    try {
      await firestoreRepo.saveModuleProgress(user.id, moduleId, nextProg);
      patch({
        progress: {
          ...state.progress,
          [user.id]: {
            ...(state.progress[user.id] ?? {}),
            [moduleId]: nextProg,
          },
        },
      });
      return { passed };
    } catch (err) {
      const msg = formatError(err);
      patch({ syncError: msg });
      return { passed: false, error: msg };
    }
  },

  async recordExamAttempt(
    moduleId: string,
    scorePct: number
  ): Promise<{ passed: boolean; issuedCert?: Certificate; masterCert?: Certificate | null; error?: string }> {
    const user = getCurrentUser();
    const mod = state.curriculum.find((m) => m.id === moduleId);
    if (!user || !mod) return { passed: false, error: 'Sign in required.' };
    const passed = scorePct >= mod.examPassThreshold;
    const prev = getModuleProgress(user.id, moduleId);
    const nextProg: ModuleProgress = {
      ...prev,
      examAttempts: prev.examAttempts + 1,
      bestExamScore: Math.max(prev.bestExamScore ?? 0, scorePct),
      examPassed: prev.examPassed || passed,
      lastAccessedAt: new Date().toISOString(),
    };

    try {
      await firestoreRepo.saveModuleProgress(user.id, moduleId, nextProg);
      const nextUserProgress = {
        ...(state.progress[user.id] ?? {}),
        [moduleId]: nextProg,
      };
      let nextCerts = [...state.certificates];
      let issuedCert: Certificate | undefined;
      let masterCert: Certificate | null = null;

      if (passed) {
        const existing = nextCerts.find(
          (c) => c.userId === user.id && c.type === 'module' && c.moduleId === moduleId
        );
        if (!existing) {
          const certId = generateCertId(mod.code.replace(/[^A-Z0-9]/g, '').slice(-4));
          const issuedAt = new Date().toISOString();
          issuedCert = {
            id: certId,
            userId: user.id,
            studentName: user.name,
            type: 'module',
            moduleId,
            issuedAt,
            score: scorePct,
            snapshot: buildSnapshot(
              state.siteSettings,
              mod.title.en,
              mod.title.mm,
              scorePct,
              certId,
              issuedAt
            ),
          };
          await firestoreRepo.saveCertificate(issuedCert);
          nextCerts = [issuedCert, ...nextCerts];
        } else {
          issuedCert = existing;
        }
        masterCert = await persistMasterDiplomaIfEligible(user, nextUserProgress);
        if (masterCert && !nextCerts.some((c) => c.id === masterCert!.id)) {
          nextCerts = [masterCert, ...nextCerts];
        }
      }

      patch({
        progress: {
          ...state.progress,
          [user.id]: nextUserProgress,
        },
        certificates: nextCerts,
      });
      return { passed, issuedCert, masterCert };
    } catch (err) {
      const msg = formatError(err);
      patch({ syncError: msg });
      return { passed: false, error: msg };
    }
  },

  async verifyCertificate(certId: string): Promise<Certificate | null> {
    return firestoreRepo.getCertificateById(certId);
  },

  // Admin CMS: One-time explicit seed of the 6 core modules + branding
  async initializeCoreCurriculum(): Promise<{ ok: boolean; error?: string }> {
    try {
      await firestoreRepo.initializeCoreCurriculum();
      const fbUser = auth.currentUser;
      await hydrateFromFirestore(
        fbUser?.uid ?? null,
        fbUser?.email ?? null,
        Boolean(fbUser?.emailVerified),
        fbUser?.displayName ?? null
      );
      return { ok: true };
    } catch (err) {
      const msg = formatError(err);
      patch({ syncError: msg });
      return { ok: false, error: msg };
    }
  },

  // Admin CMS: Site Settings (does NOT mutate existing certificate snapshots!)
  async updateSiteSettings(patchSettings: Partial<SiteSettings>): Promise<{ ok: boolean; error?: string }> {
    const nextSettings: SiteSettings = {
      ...state.siteSettings,
      ...patchSettings,
      updatedAt: new Date().toISOString(),
    };
    try {
      await firestoreRepo.saveSiteSettings(nextSettings);
      patch({ siteSettings: nextSettings, dbInitialized: state.curriculum.length > 0 });
      return { ok: true };
    } catch (err) {
      const msg = formatError(err);
      patch({ syncError: msg });
      return { ok: false, error: msg };
    }
  },

  // Admin CMS: Tracks
  async addTrack(track: Omit<Track, 'id' | 'order'>): Promise<void> {
    const newTrack: Track = {
      ...track,
      id: `track-${Date.now()}`,
      order: state.tracks.length + 1,
    };
    try {
      await firestoreRepo.saveTrack(newTrack);
      patch({ tracks: [...state.tracks, newTrack] });
    } catch (err) {
      patch({ syncError: formatError(err) });
    }
  },

  // Admin CMS: Modules CRUD
  async addModule(mod: Partial<ModuleItem>): Promise<void> {
    const nextNum = state.curriculum.length
      ? Math.max(...state.curriculum.map((m) => m.number)) + 1
      : 1;
    const newMod: ModuleItem = {
      id: `mod-${Date.now()}`,
      trackId: mod.trackId || state.tracks[0]?.id || 'track-core',
      number: mod.number ?? nextNum,
      code: mod.code || `MOD-${String(nextNum).padStart(2, '0')}`,
      title: mod.title || { en: 'New Agronomy Module', mm: 'သင်ခန်းစာအသစ်' },
      description: mod.description || { en: 'Module description.', mm: 'သင်ခန်းစာ ဖော်ပြချက်။' },
      coverImage: mod.coverImage,
      estimatedHours: mod.estimatedHours ?? 3.5,
      quizPassThreshold: mod.quizPassThreshold ?? 70,
      examPassThreshold: mod.examPassThreshold ?? 80,
      examDurationMin: mod.examDurationMin ?? 12,
      status: mod.status ?? 'draft',
      simulatorTag: mod.simulatorTag ?? null,
      lessons: mod.lessons ?? [],
      references: mod.references ?? [],
      quizQuestions: mod.quizQuestions ?? [],
      examQuestions: mod.examQuestions ?? [],
    };
    try {
      await firestoreRepo.saveModule(newMod);
      patch({ curriculum: [...state.curriculum, newMod].sort((a, b) => a.number - b.number), dbInitialized: true });
    } catch (err) {
      patch({ syncError: formatError(err) });
    }
  },

  async updateModule(moduleId: string, modPatch: Partial<ModuleItem>): Promise<void> {
    const existing = state.curriculum.find((m) => m.id === moduleId);
    if (!existing) return;
    const updated: ModuleItem = { ...existing, ...modPatch };
    try {
      await firestoreRepo.saveModule(updated);
      patch({ curriculum: state.curriculum.map((m) => (m.id === moduleId ? updated : m)) });
    } catch (err) {
      patch({ syncError: formatError(err) });
    }
  },

  async deleteModule(moduleId: string): Promise<void> {
    try {
      await firestoreRepo.deleteModule(moduleId);
      patch({ curriculum: state.curriculum.filter((m) => m.id !== moduleId) });
    } catch (err) {
      patch({ syncError: formatError(err) });
    }
  },

  async reorderModule(moduleId: string, direction: 'up' | 'down'): Promise<void> {
    const sorted = [...state.curriculum].sort((a, b) => a.number - b.number);
    const idx = sorted.findIndex((m) => m.id === moduleId);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    const a = { ...sorted[idx], number: sorted[targetIdx].number };
    const b = { ...sorted[targetIdx], number: sorted[idx].number };
    try {
      await Promise.all([firestoreRepo.saveModule(a), firestoreRepo.saveModule(b)]);
      sorted[idx] = a;
      sorted[targetIdx] = b;
      patch({ curriculum: sorted.sort((x, y) => x.number - y.number) });
    } catch (err) {
      patch({ syncError: formatError(err) });
    }
  },

  async addLesson(moduleId: string, lesson: Omit<Lesson, 'id'>): Promise<void> {
    const existing = state.curriculum.find((m) => m.id === moduleId);
    if (!existing) return;
    const newLesson: Lesson = { ...lesson, id: `les-${Date.now()}` };
    const updated: ModuleItem = { ...existing, lessons: [...existing.lessons, newLesson] };
    await storeActions.updateModule(moduleId, { lessons: updated.lessons });
  },

  async updateLesson(moduleId: string, lessonId: string, lesPatch: Partial<Lesson>): Promise<void> {
    const existing = state.curriculum.find((m) => m.id === moduleId);
    if (!existing) return;
    await storeActions.updateModule(moduleId, {
      lessons: existing.lessons.map((l) => (l.id === lessonId ? { ...l, ...lesPatch } : l)),
    });
  },

  async deleteLesson(moduleId: string, lessonId: string): Promise<void> {
    const existing = state.curriculum.find((m) => m.id === moduleId);
    if (!existing) return;
    await storeActions.updateModule(moduleId, {
      lessons: existing.lessons.filter((l) => l.id !== lessonId),
    });
  },

  async addReference(moduleId: string, ref: Omit<ScientificReference, 'id'>): Promise<void> {
    const existing = state.curriculum.find((m) => m.id === moduleId);
    if (!existing) return;
    const newRef: ScientificReference = { ...ref, id: `ref-${Date.now()}` };
    await storeActions.updateModule(moduleId, { references: [...existing.references, newRef] });
  },

  async addQuestion(moduleId: string, target: 'quiz' | 'exam', q: Omit<Question, 'id'>): Promise<void> {
    const existing = state.curriculum.find((m) => m.id === moduleId);
    if (!existing) return;
    const newQ: Question = { ...q, id: `q-${Date.now()}` };
    if (target === 'quiz') {
      await storeActions.updateModule(moduleId, { quizQuestions: [...existing.quizQuestions, newQ] });
    } else {
      await storeActions.updateModule(moduleId, { examQuestions: [...existing.examQuestions, newQ] });
    }
  },

  async deleteQuestion(moduleId: string, target: 'quiz' | 'exam', questionId: string): Promise<void> {
    const existing = state.curriculum.find((m) => m.id === moduleId);
    if (!existing) return;
    if (target === 'quiz') {
      await storeActions.updateModule(moduleId, { quizQuestions: existing.quizQuestions.filter((q) => q.id !== questionId) });
    } else {
      await storeActions.updateModule(moduleId, { examQuestions: existing.examQuestions.filter((q) => q.id !== questionId) });
    }
  },

  // Admin: User Role Management
  async loadUsersForAdmin(): Promise<User[]> {
    const users = await firestoreRepo.listAllUsers();
    patch({ users });
    return users;
  },

  async setUserRole(uid: string, role: UserRole): Promise<{ ok: boolean; error?: string }> {
    try {
      await firestoreRepo.setUserRole(uid, role);
      patch({
        users: state.users.map((u) => (u.id === uid ? { ...u, role, updatedAt: new Date().toISOString() } : u)),
      });
      return { ok: true };
    } catch (err) {
      const msg = formatError(err);
      patch({ syncError: msg });
      return { ok: false, error: msg };
    }
  },

  // Research & Thesis Portal
  async submitThesis(
    input: Omit<Thesis, 'id' | 'userId' | 'authorName' | 'organization' | 'status' | 'submittedAt'>
  ): Promise<{ thesis: Thesis | null; error?: string }> {
    const user = getCurrentUser();
    if (!user) return { thesis: null, error: 'Please sign in with Google to submit research.' };
    const thesis: Thesis = {
      ...input,
      id: `th-${Date.now()}`,
      userId: user.id,
      authorName: user.name,
      organization: user.organization,
      status: 'Submitted',
      submittedAt: new Date().toISOString(),
    };
    try {
      await firestoreRepo.saveThesis(thesis);
      patch({ theses: [thesis, ...state.theses] });
      return { thesis };
    } catch (err) {
      const msg = formatError(err);
      patch({ syncError: msg });
      return { thesis: null, error: msg };
    }
  },

  async updateThesisStatus(
    thesisId: string,
    status: ThesisStatus,
    reviewerNotes?: string
  ): Promise<{ ok: boolean; error?: string }> {
    const thesis = state.theses.find((t) => t.id === thesisId);
    if (!thesis) return { ok: false, error: 'Thesis not found.' };

    const reviewPatch: Partial<Pick<Thesis, 'status' | 'reviewerNotes' | 'reviewedAt' | 'honorsCertId'>> = {
      status,
      ...(reviewerNotes !== undefined ? { reviewerNotes } : {}),
      ...(status !== 'Submitted' ? { reviewedAt: new Date().toISOString() } : {}),
    };

    try {
      let issuedCert: Certificate | null = null;
      if (status === 'Approved' && !thesis.honorsCertId) {
        const certId = generateCertId('RES');
        const issuedAt = new Date().toISOString();
        issuedCert = {
          id: certId,
          userId: thesis.userId,
          studentName: thesis.authorName,
          type: 'research',
          thesisId: thesis.id,
          issuedAt,
          score: 95,
          snapshot: buildSnapshot(
            state.siteSettings,
            'Special Honors Certificate in Applied Agricultural Research',
            'လက်တွေ့စိုက်ပျိုးရေး သုတေသန အထူးဂုဏ်ထူးဆောင် လက်မှတ်',
            95,
            certId,
            issuedAt
          ),
        };
        await firestoreRepo.saveCertificate(issuedCert);
        reviewPatch.honorsCertId = certId;
      }

      await firestoreRepo.updateThesisReview(thesisId, reviewPatch);
      patch({
        theses: state.theses.map((t) => (t.id === thesisId ? { ...t, ...reviewPatch } : t)),
        certificates: issuedCert ? [issuedCert, ...state.certificates] : state.certificates,
      });
      return { ok: true };
    } catch (err) {
      const msg = formatError(err);
      patch({ syncError: msg });
      return { ok: false, error: msg };
    }
  },
};
