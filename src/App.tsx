/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Database,
  FlaskConical,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { HERO_IMAGE } from './core/seedData';
import {
  getCurrentUser,
  getModuleProgress,
  initAppStore,
  isModuleUnlocked,
  storeActions,
  useAppState,
} from './core/state';
import { ModuleCover } from './components/ModuleCover';
import { CoursePlayerView } from './components/CoursePlayerView';
import { SimulatorsView } from './components/SimulatorsView';
import { VerifyView } from './components/VerifyView';
import { ResearchPortalView } from './components/ResearchPortalView';
import { DashboardAuthView } from './components/DashboardAuthView';
import { AdminCmsView } from './components/AdminCmsView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

type ViewRoute = 'home' | 'course' | 'simulators' | 'research' | 'verify' | 'dashboard' | 'admin';

export default function App() {
  const state = useAppState();
  const isMm = state.language === 'mm';
  const currentUser = getCurrentUser(state);
  const { siteSettings } = state;

  const [view, setView] = useState<ViewRoute>('home');
  const [activeModuleId, setActiveModuleId] = useState<string>('mod-1');
  const [simulatorTab, setSimulatorTab] = useState<'disease-risk' | 'tank-mix'>('disease-risk');
  const [verifyCertId, setVerifyCertId] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Support direct QR scan verification URL: /?verify=CERT-XXXX
  useEffect(() => {
    initAppStore();
    const params = new URLSearchParams(window.location.search);
    const certParam = params.get('verify');
    if (certParam) {
      setVerifyCertId(certParam);
      setView('verify');
    }
  }, []);

  const visibleModules = [...state.curriculum]
    .filter((m) => m.status === 'published' || currentUser?.role === 'admin')
    .sort((a, b) => a.number - b.number);

  const activeModule = visibleModules.find((m) => m.id === activeModuleId) || visibleModules[0];

  const openModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setView('course');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSimulator = (tab: 'disease-risk' | 'tank-mix') => {
    setSimulatorTab(tab);
    setView('simulators');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVerify = (certId: string) => {
    setVerifyCertId(certId);
    setView('verify');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigate = (next: ViewRoute) => {
    setView(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ id: ViewRoute; labelEn: string; labelMm: string }> = [
    { id: 'home', labelEn: 'Curriculum', labelMm: 'သင်ရိုး' },
    { id: 'simulators', labelEn: 'Simulators', labelMm: 'စမ်းသပ်စက်' },
    { id: 'research', labelEn: 'Research', labelMm: 'သုတေသန' },
    { id: 'verify', labelEn: 'Verify', labelMm: 'အတည်ပြု' },
    { id: 'dashboard', labelEn: 'Dashboard', labelMm: 'မှတ်တမ်း' },
  ];

  const totalLessons = visibleModules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = currentUser
    ? visibleModules.reduce(
        (acc, m) => acc + getModuleProgress(currentUser.id, m.id, state).completedLessonIds.length,
        0
      )
    : 0;

  return (
    <div className={`flex min-h-screen flex-col bg-[#F8F8F5] text-[#17211C] ${isMm ? 'lang-mm' : ''}`}>
      {/* Clean 3-Zone Top Bar Header */}
      <header className="sticky top-0 z-40 border-b border-[#E4DDD4] bg-[#F8F8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="whitespace-nowrap shrink-0 font-display text-lg font-semibold tracking-tight text-[#143326]"
          >
            {isMm ? siteSettings.academyName.mm : siteSettings.academyName.en}
          </button>

          {/* Zone 2: Single-line navigation links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#5C4C3D] md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                  view === item.id || (item.id === 'home' && view === 'course')
                    ? 'border-[#143326] text-[#143326]'
                    : 'border-transparent hover:text-[#143326]'
                }`}
              >
                {isMm ? item.labelMm : item.labelEn}
              </button>
            ))}
          </nav>

          {/* Zone 3: Global EN / Myanmar toggle + compact primary action */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => storeActions.setLanguage(isMm ? 'en' : 'mm')}
              aria-label="Toggle language between English and Myanmar"
              className="whitespace-nowrap shrink-0 rounded-lg border border-[#CFC5B9] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#143326] transition-colors hover:border-[#143326]"
            >
              {isMm ? 'EN' : 'မြန်မာ'}
            </button>

            <button
              type="button"
              onClick={() => navigate(currentUser?.role === 'admin' ? 'admin' : 'dashboard')}
              className="hidden whitespace-nowrap shrink-0 rounded-lg bg-[#143326] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B4634] sm:inline-flex"
            >
              {currentUser?.role === 'admin'
                ? isMm ? 'Admin CMS' : 'Admin CMS'
                : currentUser
                ? isMm ? 'ကျောင်းသား' : 'My Profile'
                : isMm ? 'အကောင့်ဝင်ရန်' : 'Sign In'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex rounded-lg p-2 text-[#143326] hover:bg-[#F1EDE7] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E4DDD4] bg-[#FFFFFF] px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    view === item.id ? 'bg-[#E7F0EC] text-[#143326]' : 'text-[#5C4C3D]'
                  }`}
                >
                  {isMm ? item.labelMm : item.labelEn}
                </button>
              ))}
              {currentUser?.role === 'admin' && (
                <button
                  type="button"
                  onClick={() => navigate('admin')}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#87651F]"
                >
                  Admin CMS
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Sync Error Notice */}
      {state.syncError && (
        <div className="border-b border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-xs text-[#991B1B]">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{state.syncError}</span>
            </span>
            <button
              type="button"
              onClick={() => storeActions.clearSyncError()}
              className="shrink-0 font-semibold underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {!state.authReady && view !== 'verify' && (
          <div className="mx-auto max-w-[1200px] px-4 py-12 text-center text-sm text-[#5C4C3D] sm:px-6 lg:px-8">
            {isMm ? 'ဒေတာဘေ့စ်နှင့် ချိတ်ဆက်နေသည်...' : 'Connecting to Galaxy Agrinomix...'}
          </div>
        )}
        {state.authReady && view === 'home' && (
          <>
            {/* Editorial Split Hero */}
            <section className="mx-auto max-w-[1200px] px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-10">
              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                <div className="flex flex-col justify-center rounded-2xl border border-[#E4DDD4] bg-[#FFFFFF] p-7 sm:p-10 lg:col-span-6">
                  <p className="text-xs font-medium text-[#87651F]">
                    {isMm ? 'FAO · IRRI · IRAC · FRAC စံနှုန်းများ' : 'FAO · IRRI · IRAC · FRAC Aligned Curriculum'}
                  </p>
                  <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.14] tracking-tight text-[#143326] text-balance sm:text-5xl">
                    {isMm ? siteSettings.academyName.mm : 'Practical Agronomy & Post-Harvest Mastery'}
                  </h1>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#5C4C3D]">
                    {isMm ? siteSettings.summary.mm : siteSettings.tagline.en}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {visibleModules.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => openModule(visibleModules[0].id)}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#143326] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B4634]"
                      >
                        <span>{isMm ? 'သင်ခန်းစာ စတင်လေ့လာရန်' : 'Start Core Curriculum'}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => navigate(currentUser?.role === 'admin' ? 'admin' : 'dashboard')}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#143326] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B4634]"
                      >
                        <span>
                          {currentUser?.role === 'admin'
                            ? isMm ? 'သင်ရိုးများ စတင်ထည့်သွင်းရန်' : 'Initialize Curriculum in CMS'
                            : isMm ? 'Google ဖြင့် ဝင်ရောက်ရန်' : 'Sign In with Google'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openSimulator('disease-risk')}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#CFC5B9] bg-white px-5 py-3 text-sm font-semibold text-[#143326] transition-colors hover:border-[#143326]"
                    >
                      <FlaskConical className="h-4 w-4" />
                      <span>{isMm ? 'စမ်းသပ်စက်များ' : 'Open Simulators'}</span>
                    </button>
                    <PWAInstallButton language={state.language} />
                  </div>
                </div>

                {/* High-res generated field photograph */}
                <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-[#143326] lg:col-span-6">
                  <img
                    src={HERO_IMAGE}
                    alt="Terraced green rice paddies with precision solar weather station at sunrise"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C2118]/75 via-[#0C2118]/15 to-transparent" />
                  <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4 text-white">
                    <div>
                      <p className="text-xs font-medium text-[#EAD8AC]">
                        {isMm ? 'အင်္ဂလိပ် · မြန်မာ နှစ်ဘာသာ · အော့ဖ်လိုင်း ဖတ်ရှုနိုင်သည်' : 'Bilingual EN / Myanmar · Offline-Ready PWA'}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white/95">
                        {isMm
                          ? 'သင်ခန်းစာ ၆ ခုလုံး အောင်မြင်ပါက Master Diploma ရရှိမည်'
                          : 'Complete Modules 1–6 to earn the Master Technician Diploma'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full-width 4-column quantitative bar below hero split */}
              <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#E4DDD4] bg-white px-6 py-5 md:grid-cols-4">
                <div>
                  <p className="text-xs text-[#85705C]">{isMm ? 'အဓိက သင်ခန်းစာများ' : 'Core Modules'}</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">{visibleModules.length}</p>
                </div>
                <div>
                  <p className="text-xs text-[#85705C]">{isMm ? 'ပြီးဆုံးသင်ခန်းစာ' : 'Your Lesson Progress'}</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">
                    {completedCount}<span className="text-sm font-normal text-[#85705C]"> / {totalLessons}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#85705C]">{isMm ? 'အောင်မြင်မှု စံနှုန်း' : 'Pass Thresholds'}</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">70% / 80%</p>
                </div>
                <div>
                  <p className="text-xs text-[#85705C]">{isMm ? 'ထုတ်ပေးပြီး လက်မှတ်' : 'Issued Credentials'}</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">{state.certificates.length}</p>
                </div>
              </div>
            </section>

            {/* 6 Core Modules Grid */}
            <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#143326] sm:text-3xl">
                    {isMm ? 'အဓိက သင်ရိုးညွှန်းတမ်း ၆ ခန်း' : 'Six Core Competency Modules'}
                  </h2>
                  <p className="mt-1 text-sm text-[#5C4C3D]">
                    {isMm
                      ? 'နောက်တစ်ခန်း ဖွင့်လှစ်ရန် Quiz ≥၇၀% ရရှိရမည်ဖြစ်ပြီး လက်မှတ်ရရှိရန် Exam ≥၈၀% လိုအပ်ပါသည်။'
                      : 'Score ≥70% on each module quiz to unlock the next module; score ≥80% on the timed final exam for a QR-verified certificate.'}
                  </p>
                </div>
              </div>

              {visibleModules.length === 0 ? (
                <div className="rounded-xl border border-[#E4DDD4] bg-white p-8 text-center">
                  <Database className="mx-auto h-9 w-9 text-[#CFC5B9]" />
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#143326]">
                    {isMm ? 'သင်ရိုးညွှန်းတမ်းများကို ပြင်ဆင်နေပါသည်' : 'Curriculum Ready to Initialize'}
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-lg text-sm text-[#5C4C3D]">
                    {currentUser?.role === 'admin'
                      ? isMm
                        ? 'Founder အဖြစ် ဝင်ရောက်ပြီးဖြစ်ပါသည်။ Admin CMS မှ အဓိကသင်ခန်းစာ ၆ ခုကို တစ်ချက်နှိပ်ရုံဖြင့် Firestore ထဲသို့ ထည့်သွင်းနိုင်ပါသည်။'
                        : 'You are signed in as Admin. Open Admin CMS and click "Initialize Core Curriculum (6 Modules)" to publish the courses.'
                      : isMm
                      ? 'Founder / Admin မှ သင်ခန်းစာ ၆ ခုကို မကြာမီ ထည့်သွင်းဖွင့်လှစ်ပေးပါမည်။ စမ်းသပ်စက်များကို ယခုတိုက်ရိုက် အသုံးပြုနိုင်ပါသည်။'
                      : 'Core modules will appear here as soon as the Founder initializes the catalog. You can already explore the interactive simulators.'}
                  </p>
                  {currentUser?.role === 'admin' && (
                    <button
                      type="button"
                      onClick={() => navigate('admin')}
                      className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#143326] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4634]"
                    >
                      <Database className="h-4 w-4" />
                      <span>{isMm ? 'Admin CMS ဖွင့်ရန်' : 'Open Admin CMS'}</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleModules.map((mod) => {
                  const unlocked = isModuleUnlocked(currentUser?.id ?? null, mod, state);
                  const prog = getModuleProgress(currentUser?.id ?? null, mod.id, state);
                  const pct = mod.lessons.length
                    ? Math.round((prog.completedLessonIds.length / mod.lessons.length) * 100)
                    : 0;

                  return (
                    <article
                      key={mod.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#E4DDD4] bg-white transition-shadow duration-200 hover:shadow-md"
                    >
                      <ModuleCover mod={mod} className="aspect-[4/3]" />
                      <div className="flex flex-1 flex-col p-5">
                        {/* Quiet unboxed metadata line */}
                        <div className="flex items-center justify-between gap-2 text-xs text-[#85705C]">
                          <span className="font-mono font-medium text-[#143326]">{mod.code}</span>
                          <span className="tabular-nums">
                            {mod.lessons.length} {isMm ? 'သင်ခန်းစာ' : 'lessons'} · {mod.estimatedHours}h
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#143326]">
                          {isMm ? mod.title.mm : mod.title.en}
                        </h3>
                        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#5C4C3D]">
                          {isMm ? mod.description.mm : mod.description.en}
                        </p>

                        {/* Progress bar */}
                        <div className="mt-4">
                          <div className="flex items-center justify-between text-[11px] text-[#85705C]">
                            <span>
                              {prog.examPassed
                                ? isMm ? 'လက်မှတ်ရရှိပြီး' : 'Certified'
                                : prog.quizPassed
                                ? isMm ? 'Quiz အောင်မြင်ပြီး' : 'Quiz passed'
                                : unlocked
                                ? isMm ? 'ဖွင့်လှစ်ထားသည်' : 'Available'
                                : isMm ? 'ယခင်ခန်း Quiz ဖြေဆိုရန်' : 'Complete previous quiz'}
                            </span>
                            <span className="font-mono tabular-nums">{pct}%</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F1EDE7]">
                            <div
                              className="h-full rounded-full bg-[#143326] transition-all duration-300"
                              style={{ width: `${prog.examPassed ? 100 : pct}%` }}
                            />
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#F1EDE7] pt-3.5">
                          {unlocked ? (
                            <button
                              type="button"
                              onClick={() => openModule(mod.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143326] hover:underline"
                            >
                              {prog.examPassed && <CheckCircle2 className="h-3.5 w-3.5 text-[#2F7558]" />}
                              <span>{prog.examPassed ? (isMm ? 'ပြန်လည်ကြည့်ရှုရန်' : 'Review Module') : isMm ? 'သင်ခန်းစာ ဖွင့်ရန်' : 'Open Module'}</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs text-[#85705C]">
                              <Lock className="h-3.5 w-3.5" />
                              <span>{isMm ? 'ပိတ်ထားသည်' : 'Locked'}</span>
                            </span>
                          )}

                          {mod.simulatorTag && (
                            <button
                              type="button"
                              onClick={() => openSimulator(mod.simulatorTag!)}
                              className="text-xs font-medium text-[#87651F] hover:underline"
                            >
                              {isMm ? 'စမ်းသပ်စက်' : 'Simulator'}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
                </div>
              )}
            </section>

            {/* Quick Spotlight Strip: Simulators & Research */}
            <section className="mx-auto max-w-[1200px] px-4 pt-4 pb-16 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="flex flex-col justify-between rounded-2xl border border-[#E4DDD4] bg-[#143326] p-7 text-white">
                  <div>
                    <p className="font-mono text-xs text-[#EAD8AC]">Modules 3, 4 & 5</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">
                      {isMm ? 'ရာသီဥတု ရောဂါအန္တရာယ်နှင့် ဆေးရောစပ်မှု စစ်ဆေးစက်' : 'Interactive Agronomy Simulators'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E7F0EC]/90">
                      {isMm
                        ? 'အပူချိန်၊ စိုထိုင်းဆနှင့် IRAC/FRAC အုပ်စုနံပါတ်များကို လက်တွေ့ချိန်ညှိ၍ ဆုံးဖြတ်ချက်ချမှတ်နည်း လေ့ကျင့်ပါ။'
                        : 'Simulate rice blast and powdery mildew outbreak curves, and check pesticide MoA group overlap before tank-mixing.'}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => openSimulator('disease-risk')}
                      className="rounded-lg bg-[#C29638] px-4 py-2 text-xs font-semibold text-[#0C2118] hover:bg-[#EAD8AC]"
                    >
                      {isMm ? 'Disease Risk Calculator' : 'Disease Risk Calculator'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openSimulator('tank-mix')}
                      className="rounded-lg border border-white/30 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      {isMm ? 'Tank-Mix Checker' : 'Tank-Mix Checker'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#EAD8AC] bg-[#FCF8EE] p-7">
                  <div>
                    <p className="font-mono text-xs text-[#87651F]">Applied Research Honors</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#143326]">
                      {isMm ? 'သုတေသနနှင့် စာတမ်း အတည်ပြုရေး ပေါ်တယ်' : 'Research & Thesis Showcase Portal'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C4C3D]">
                      {isMm
                        ? 'စိုက်ခင်းစမ်းသပ်ချက် စာတမ်းများ တင်သွင်းပြီး Peer Review အောင်မြင်ပါက အထူးဂုဏ်ထူးဆောင် သုတေသနလက်မှတ် ရယူပါ။'
                        : 'Browse peer-reviewed field trials from regional technicians or submit your own thesis to earn Special Honors certification.'}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('research')}
                      className="rounded-lg bg-[#143326] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B4634]"
                    >
                      {isMm ? 'စာကြည့်တိုက် ဖွင့်ရန်' : 'Explore Research Portal'}
                    </button>
                    <button
                      type="button"
                      onClick={() => openVerify(state.certificates[0]?.id || '')}
                      className="rounded-lg border border-[#CFC5B9] bg-white px-4 py-2 text-xs font-semibold text-[#143326] hover:border-[#143326]"
                    >
                      {isMm ? 'လက်မှတ် စစ်ဆေးရန်' : 'Verify a Certificate'}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {view === 'course' && activeModule && (
          <CoursePlayerView
            state={state}
            moduleItem={activeModule}
            onBack={() => navigate('home')}
            onOpenSimulator={openSimulator}
            onVerifyCertificate={openVerify}
          />
        )}

        {view === 'simulators' && (
          <SimulatorsView language={state.language} initialTab={simulatorTab} />
        )}

        {view === 'research' && (
          <ResearchPortalView state={state} onVerifyCertificate={openVerify} />
        )}

        {view === 'verify' && (
          <VerifyView state={state} initialCertId={verifyCertId} />
        )}

        {view === 'dashboard' && (
          <DashboardAuthView
            state={state}
            onOpenModule={openModule}
            onVerifyCertificate={openVerify}
            onOpenAdmin={() => navigate('admin')}
          />
        )}

        {view === 'admin' && (
          <AdminCmsView state={state} />
        )}
      </main>

      {/* Quiet Editorial Footer driven by live editable siteSettings */}
      <footer className="border-t border-[#E4DDD4] bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              {siteSettings.logoUrl && (
                <img src={siteSettings.logoUrl} alt={siteSettings.academyName.en} className="h-9 w-9 rounded-md object-contain" />
              )}
              <span className="font-display text-base font-semibold text-[#143326]">
                {isMm ? siteSettings.academyName.mm : siteSettings.academyName.en}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#5C4C3D]">
              {isMm ? siteSettings.tagline.mm : siteSettings.tagline.en}
            </p>
          </div>

          <div className="space-y-2 text-xs text-[#5C4C3D]">
            <p className="font-semibold text-[#143326]">{isMm ? 'ဆက်သွယ်ရန်' : 'Contact'}</p>
            <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> {siteSettings.phone}</p>
            <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> {siteSettings.email}</p>
            <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> {isMm ? siteSettings.address.mm : siteSettings.address.en}</p>
          </div>

          <div className="space-y-2 text-xs text-[#5C4C3D]">
            <p className="font-semibold text-[#143326]">{isMm ? 'အမြန်လင့်ခ်များ' : 'Directory'}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              <button type="button" onClick={() => navigate('home')} className="hover:text-[#143326] hover:underline">Curriculum</button>
              <button type="button" onClick={() => navigate('simulators')} className="hover:text-[#143326] hover:underline">Simulators</button>
              <button type="button" onClick={() => navigate('research')} className="hover:text-[#143326] hover:underline">Research</button>
              <button type="button" onClick={() => navigate('verify')} className="hover:text-[#143326] hover:underline">Verify</button>
              <button type="button" onClick={() => navigate('admin')} className="hover:text-[#143326] hover:underline">Admin CMS</button>
            </div>
            <p className="pt-2 text-[11px] text-[#85705C]">© {new Date().getFullYear()} {siteSettings.academyName.en}</p>
          </div>
        </div>
      </footer>

      <OfflineIndicator language={state.language} />
    </div>
  );
}
