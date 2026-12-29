export type Language = 'en' | 'mm';
export type UserRole = 'student' | 'reviewer' | 'admin';

export interface BiText {
  en: string;
  mm: string;
}

export interface ScientificReference {
  id: string;
  source: string; // e.g., FAO, IRRI, IRAC, FRAC
  title: string;
  year: string;
  url: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'scenario';
  prompt: BiText;
  options: BiText[];
  correctIndex: number;
  explanation: BiText;
}

export interface Lesson {
  id: string;
  title: BiText;
  durationMin: number;
  summary: BiText;
  body: BiText;
  keyTakeaways: BiText[];
  simulatorTag?: 'disease-risk' | 'tank-mix' | null;
  status: 'published' | 'draft';
}

export interface Track {
  id: string;
  title: BiText;
  description: BiText;
  order: number;
}

export interface ModuleItem {
  id: string;
  trackId: string;
  number: number;
  code: string;
  title: BiText;
  description: BiText;
  coverImage?: string;
  estimatedHours: number;
  quizPassThreshold: number; // default 70
  examPassThreshold: number; // default 80
  examDurationMin: number; // timed final exam
  status: 'published' | 'draft';
  simulatorTag?: 'disease-risk' | 'tank-mix' | null;
  lessons: Lesson[];
  references: ScientificReference[];
  quizQuestions: Question[];
  examQuestions: Question[];
}

export interface SiteSettings {
  academyName: BiText;
  tagline: BiText;
  summary: BiText;
  logoUrl: string;
  signatureUrl: string;
  signatoryName: BiText;
  signatoryTitle: BiText;
  phone: string;
  email: string;
  address: BiText;
  website: string;
  linkedinOrgUrl: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  region: string;
  organization: string;
  joinedAt: string;
  updatedAt?: string;
}

export interface ModuleProgress {
  completedLessonIds: string[];
  bestQuizScore: number | null;
  quizAttempts: number;
  quizPassed: boolean;
  bestExamScore: number | null;
  examAttempts: number;
  examPassed: boolean;
  lastAccessedAt: string;
}

export type UserProgressMap = Record<string, Record<string, ModuleProgress>>; // userId -> moduleId -> progress

export type CertificateType = 'module' | 'master' | 'research';

/**
 * Snapshot preservation: every issued certificate stores a frozen snapshot
 * of Academy branding, logo, signature, and signatory details at issuance time
 * so later Admin edits NEVER alter previously issued certificates.
 */
export interface CertificateSnapshot {
  academy_name_en: string;
  academy_name_mm: string;
  logo_url: string;
  signature_url: string;
  signatory_name_en: string;
  signatory_name_mm: string;
  signatory_title_en: string;
  signatory_title_mm: string;
  module_title_en: string;
  module_title_mm: string;
  score: number;
  issued_at: string;
  cert_id: string;
}

export interface Certificate {
  id: string; // CERT-XXXX
  userId: string;
  studentName: string;
  type: CertificateType;
  moduleId?: string;
  thesisId?: string;
  issuedAt: string;
  score: number;
  snapshot: CertificateSnapshot;
}

export type ThesisStatus = 'Submitted' | 'Under Peer Review' | 'Approved';

export interface Thesis {
  id: string;
  userId: string;
  authorName: string;
  organization: string;
  title: BiText;
  cropFocus: string;
  region: string;
  abstract: BiText;
  fieldTrialNotes: string;
  fileName: string;
  fileSizeLabel: string;
  status: ThesisStatus;
  reviewerNotes?: string;
  submittedAt: string;
  reviewedAt?: string;
  honorsCertId?: string;
}

export interface AppState {
  language: Language;
  authReady: boolean;
  loading: boolean;
  dbInitialized: boolean;
  syncError: string | null;
  siteSettings: SiteSettings;
  tracks: Track[];
  curriculum: ModuleItem[];
  users: User[];
  currentUserId: string | null;
  progress: UserProgressMap;
  certificates: Certificate[];
  theses: Thesis[];
}

export interface ActiveIngredient {
  id: string;
  name: string;
  nameMm: string;
  category: 'Insecticide' | 'Fungicide' | 'Herbicide';
  system: 'IRAC' | 'FRAC' | 'HRAC';
  groupCode: string; // e.g., "1A", "3", "9"
  modeOfAction: BiText;
  formulations: Array<'SC' | 'WP' | 'SL' | 'EC' | 'WG'>;
  resistanceRisk: 'Low' | 'Medium' | 'High';
  targetPests: BiText;
  phiDays: number;
  phCompatibility: 'Acidic-Neutral' | 'Neutral' | 'Alkaline-Sensitive';
}
