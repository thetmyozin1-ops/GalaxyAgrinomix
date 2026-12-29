import { useEffect, useState } from 'react';
import { Award, CheckCircle2, LogIn, LogOut, Save, Settings2 } from 'lucide-react';
import { getCurrentUser, getModuleProgress, storeActions } from '../core/state';
import type { AppState } from '../core/types';
import { CertificateCard } from './CertificateCard';

interface DashboardAuthViewProps {
  state: AppState;
  onOpenModule: (moduleId: string) => void;
  onVerifyCertificate: (certId: string) => void;
  onOpenAdmin: () => void;
}

export function DashboardAuthView({
  state,
  onOpenModule,
  onVerifyCertificate,
  onOpenAdmin,
}: DashboardAuthViewProps) {
  const isMm = state.language === 'mm';
  const currentUser = getCurrentUser(state);

  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [profileRegion, setProfileRegion] = useState('');
  const [profileOrg, setProfileOrg] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name);
      setProfileRegion(currentUser.region);
      setProfileOrg(currentUser.organization);
    }
  }, [currentUser?.id, currentUser?.name, currentUser?.region, currentUser?.organization]);

  if (!currentUser) {
    const handleGoogleSignIn = async () => {
      setAuthError('');
      setSigningIn(true);
      const res = await storeActions.signInWithGoogle();
      setSigningIn(false);
      if (!res.ok) setAuthError(res.error || 'Google sign-in failed.');
    };

    return (
      <section className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-[#E4DDD4] bg-white p-6 text-center sm:p-8">
          {state.siteSettings.logoUrl && (
            <img
              src={state.siteSettings.logoUrl}
              alt={state.siteSettings.academyName.en}
              className="mx-auto h-14 w-14 rounded-xl object-contain"
            />
          )}
          <h1 className="mt-4 font-display text-2xl font-semibold text-[#143326]">
            {isMm ? `${state.siteSettings.academyName.mm} သို့ ဝင်ရောက်ရန်` : `Sign In to ${state.siteSettings.academyName.en}`}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5C4C3D]">
            {isMm
              ? 'သင်ခန်းစာတိုးတက်မှု၊ စာမေးပွဲရမှတ်၊ သုတေသနစာတမ်းနှင့် QR အတည်ပြုလက်မှတ်များကို သိမ်းဆည်းရန် Google အကောင့်ဖြင့် ဝင်ရောက်ပါ။'
              : 'Continue with your verified Google account to track lesson progress, take timed exams, submit field research, and earn verifiable credentials.'}
          </p>

          {authError && (
            <p className="mt-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
              {authError}
            </p>
          )}

          <button
            type="button"
            disabled={signingIn}
            onClick={handleGoogleSignIn}
            className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#143326] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B4634] disabled:opacity-50"
          >
            <LogIn className="h-4 w-4" />
            <span>
              {signingIn
                ? isMm ? 'ချိတ်ဆက်နေသည်...' : 'Connecting to Google...'
                : isMm ? 'Google အကောင့်ဖြင့် ဝင်ရောက်ရန်' : 'Continue with Google'}
            </span>
          </button>

          <p className="mt-4 text-xs text-[#85705C]">
            {isMm
              ? 'Founder / Admin အီးမေးလ်ဖြင့် ဝင်ရောက်ပါက Admin CMS ကို အလိုအလျောက် ဖွင့်လှစ်ပေးပါမည်။'
              : 'New technicians are registered automatically on first sign-in. Founder account receives Admin access.'}
          </p>
        </div>
      </section>
    );
  }

  const coreMods = [...state.curriculum]
    .filter((m) => m.status === 'published')
    .sort((a, b) => a.number - b.number);
  const passedExams = coreMods.filter((m) => getModuleProgress(currentUser.id, m.id, state).examPassed).length;
  const totalLessons = coreMods.reduce((s, m) => s + m.lessons.length, 0);
  const completedLessons = coreMods.reduce(
    (s, m) => s + getModuleProgress(currentUser.id, m.id, state).completedLessonIds.length,
    0
  );
  const myCerts = state.certificates.filter((c) => c.userId === currentUser.id);
  const masterPct = coreMods.length ? Math.round((Math.min(passedExams, 6) / Math.min(coreMods.length, 6)) * 100) : 0;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await storeActions.updateProfile({
      name: profileName.trim() || currentUser.name,
      region: profileRegion.trim() || 'Myanmar',
      organization: profileOrg.trim() || 'Field Technician',
    });
    if (res.ok) {
      setEditingProfile(false);
      setProfileSaved(true);
      window.setTimeout(() => setProfileSaved(false), 2500);
    }
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-[#E4DDD4] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#85705C]">
            {currentUser.organization} · {currentUser.region} · {currentUser.role.toUpperCase()}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#143326]">
            {currentUser.name}
          </h1>
          <p className="mt-0.5 text-xs text-[#85705C]">{currentUser.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setEditingProfile((v) => !v)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CFC5B9] bg-white px-3.5 py-2 text-xs font-medium text-[#143326] hover:border-[#143326]"
          >
            <span>{editingProfile ? (isMm ? 'ပိတ်ရန်' : 'Close Profile') : (isMm ? 'ကိုယ်ရေးအချက်အလက် ပြင်ရန်' : 'Edit Profile')}</span>
          </button>

          {currentUser.role === 'admin' && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#143326] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B4634]"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span>{isMm ? 'Admin CMS ဖွင့်ရန်' : 'Open Admin CMS'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => void storeActions.logout()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CFC5B9] bg-white px-3.5 py-2 text-xs font-medium text-[#5C4C3D] hover:text-[#143326]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{isMm ? 'ထွက်ရန်' : 'Sign Out'}</span>
          </button>
        </div>
      </div>

      {profileSaved && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#C7DDD2] bg-[#F2F6F4] px-4 py-2.5 text-xs text-[#143326]">
          <CheckCircle2 className="h-4 w-4 text-[#2F7558]" />
          <span>{isMm ? 'ကိုယ်ရေးအချက်အလက် သိမ်းဆည်းပြီးပါပြီ။' : 'Profile updated in Firestore.'}</span>
        </div>
      )}

      {editingProfile && (
        <form onSubmit={handleSaveProfile} className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#E4DDD4] bg-white p-5 sm:grid-cols-4">
          <div>
            <label className="block text-xs font-medium text-[#5C4C3D]">{isMm ? 'လက်မှတ်ပါ အမည်' : 'Certificate Name'}</label>
            <input
              required
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5C4C3D]">{isMm ? 'ဒေသ' : 'Region'}</label>
            <input
              value={profileRegion}
              onChange={(e) => setProfileRegion(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5C4C3D]">{isMm ? 'အဖွဲ့အစည်း' : 'Organization'}</label>
            <input
              value={profileOrg}
              onChange={(e) => setProfileOrg(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#143326] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1B4634]"
            >
              <Save className="h-4 w-4" />
              <span>{isMm ? 'သိမ်းဆည်းရန်' : 'Save'}</span>
            </button>
          </div>
        </form>
      )}

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-[#E4DDD4] bg-white p-5">
          <p className="text-xs text-[#85705C]">{isMm ? 'ပြီးဆုံးသင်ခန်းစာ' : 'Lessons Completed'}</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">
            {completedLessons}<span className="text-sm font-normal text-[#85705C]"> / {totalLessons}</span>
          </p>
        </div>
        <div className="rounded-xl border border-[#E4DDD4] bg-white p-5">
          <p className="text-xs text-[#85705C]">{isMm ? 'အောင်မြင်သော စာမေးပွဲ' : 'Exams Passed'}</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">
            {passedExams}<span className="text-sm font-normal text-[#85705C]"> / {coreMods.length}</span>
          </p>
        </div>
        <div className="rounded-xl border border-[#E4DDD4] bg-white p-5">
          <p className="text-xs text-[#85705C]">{isMm ? 'ရရှိပြီး လက်မှတ်များ' : 'Certificates Earned'}</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">{myCerts.length}</p>
        </div>
        <div className="rounded-xl border border-[#EAD8AC] bg-[#FCF8EE] p-5">
          <p className="text-xs text-[#87651F]">{isMm ? 'Master Diploma အရည်အချင်း' : 'Master Diploma'}</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#143326]">{masterPct}%</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EAD8AC]/60">
            <div className="h-full rounded-full bg-[#C29638]" style={{ width: `${masterPct}%` }} />
          </div>
        </div>
      </div>

      {/* Progress Table */}
      <div className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-[#143326]">
          {isMm ? 'သင်ခန်းစာအလိုက် တိုးတက်မှု' : 'Module Progress & Scores'}
        </h2>
        {coreMods.length === 0 ? (
          <p className="mt-4 rounded-xl border border-[#E4DDD4] bg-white p-6 text-sm text-[#5C4C3D]">
            {currentUser.role === 'admin'
              ? isMm
                ? 'သင်ရိုးမထည့်သွင်းရသေးပါ။ Admin CMS → Curriculum Builder မှ အဓိကသင်ခန်းစာ ၆ ခုကို စတင်ထည့်သွင်းပါ။'
                : 'No modules published yet. Open Admin CMS to initialize the 6 core agronomy modules.'
              : isMm
              ? 'သင်ရိုးများကို မကြာမီ ဖွင့်လှစ်ပေးပါမည်။'
              : 'Courses are being prepared by the administrator. Please check back soon.'}
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E4DDD4] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#E4DDD4] bg-[#F8F8F5] text-xs font-semibold text-[#5C4C3D]">
                <tr>
                  <th className="px-5 py-3">{isMm ? 'သင်ခန်းစာ' : 'Module'}</th>
                  <th className="px-4 py-3">{isMm ? 'ပြီးဆုံးမှု' : 'Lessons'}</th>
                  <th className="px-4 py-3">{isMm ? 'Quiz အမြင့်ဆုံး' : 'Best Quiz'}</th>
                  <th className="px-4 py-3">{isMm ? 'Exam အမြင့်ဆုံး' : 'Best Exam'}</th>
                  <th className="px-5 py-3 text-right">{isMm ? 'လုပ်ဆောင်ချက်' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1EDE7]">
                {coreMods.map((mod) => {
                  const p = getModuleProgress(currentUser.id, mod.id, state);
                  return (
                    <tr key={mod.id} className="hover:bg-[#FCFBF9]">
                      <td className="px-5 py-4">
                        <span className="font-mono text-xs text-[#85705C]">{mod.code}</span>
                        <p className="font-medium text-[#143326]">{isMm ? mod.title.mm : mod.title.en}</p>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs tabular-nums text-[#5C4C3D]">
                        {p.completedLessonIds.length} / {mod.lessons.length}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs tabular-nums">
                        {p.bestQuizScore !== null ? (
                          <span className={p.quizPassed ? 'font-semibold text-[#1B4634]' : 'text-[#991B1B]'}>
                            {p.bestQuizScore}% {p.quizPassed ? '· Pass' : ''}
                          </span>
                        ) : (
                          <span className="text-[#85705C]">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs tabular-nums">
                        {p.bestExamScore !== null ? (
                          <span className={p.examPassed ? 'inline-flex items-center gap-1 font-semibold text-[#1B4634]' : 'text-[#991B1B]'}>
                            {p.examPassed && <CheckCircle2 className="h-3.5 w-3.5" />}
                            {p.bestExamScore}%
                          </span>
                        ) : (
                          <span className="text-[#85705C]">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenModule(mod.id)}
                          className="text-xs font-semibold text-[#143326] underline decoration-[#C29638] underline-offset-4 hover:opacity-80"
                        >
                          {isMm ? 'ဖွင့်လေ့လာရန်' : 'Open'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Earned Certificates */}
      <div className="mt-12">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-[#C29638]" />
          <h2 className="font-display text-2xl font-semibold text-[#143326]">
            {isMm ? 'ရရှိပြီးသော လက်မှတ်များ' : 'Earned Credentials'}
          </h2>
        </div>

        {myCerts.length === 0 ? (
          <p className="mt-4 rounded-xl border border-[#E4DDD4] bg-white p-6 text-sm text-[#5C4C3D]">
            {isMm
              ? 'မည်သည့် လက်မှတ်မျှ မရရှိသေးပါ။ နောက်ဆုံးစာမေးပွဲတွင် ၈၀% အထက် ရရှိအောင် ဖြေဆိုပါ။'
              : 'No certificates earned yet. Pass any module final exam (≥80%) to earn your first verifiable credential.'}
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {myCerts.map((cert) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                language={state.language}
                compact
                onVerifyClick={onVerifyCertificate}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
