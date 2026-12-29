import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Database,
  Loader2,
  LogIn,
  PenTool,
  Plus,
  ShieldAlert,
  Trash2,
  UploadCloud,
  Users,
} from 'lucide-react';
import { getCurrentUser, storeActions } from '../core/state';
import type { AppState, ModuleItem, User, UserRole } from '../core/types';
import { SignaturePad } from './SignaturePad';

interface AdminCmsViewProps {
  state: AppState;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export function AdminCmsView({ state }: AdminCmsViewProps) {
  const isMm = state.language === 'mm';
  const currentUser = getCurrentUser(state);
  const canEditSettings = currentUser?.role === 'admin';

  const [section, setSection] = useState<'branding' | 'curriculum' | 'roles'>('branding');
  const [savedToast, setSavedToast] = useState('');
  const [errorToast, setErrorToast] = useState('');
  const [saving, setSaving] = useState(false);
  const [initializing, setInitializing] = useState(false);

  // Site settings draft synced with Firestore updates
  const [settings, setSettings] = useState(state.siteSettings);
  const [showSigPad, setShowSigPad] = useState(false);

  useEffect(() => {
    setSettings(state.siteSettings);
  }, [state.siteSettings]);

  // Selected module for deep CRUD
  const sortedMods = [...state.curriculum].sort((a, b) => a.number - b.number);
  const [selectedModId, setSelectedModId] = useState<string>(sortedMods[0]?.id ?? '');
  const selectedMod = sortedMods.find((m) => m.id === selectedModId) || sortedMods[0];

  // Team & roles state
  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Add Track / Module forms
  const [newTrackEn, setNewTrackEn] = useState('');
  const [newModEn, setNewModEn] = useState('');
  const [newModMm, setNewModMm] = useState('');

  // Add Lesson form
  const [newLessonEn, setNewLessonEn] = useState('');
  const [newLessonMm, setNewLessonMm] = useState('');
  const [newLessonBodyEn, setNewLessonBodyEn] = useState('');

  // Add Reference form
  const [newRefSource, setNewRefSource] = useState('FAO');
  const [newRefTitle, setNewRefTitle] = useState('');
  const [newRefUrl, setNewRefUrl] = useState('https://www.fao.org');

  // Add Question form
  const [qTarget, setQTarget] = useState<'quiz' | 'exam'>('quiz');
  const [qPromptEn, setQPromptEn] = useState('');
  const [qOpt0, setQOpt0] = useState('');
  const [qOpt1, setQOpt1] = useState('');
  const [qCorrect, setQCorrect] = useState(0);

  const flashSaved = (msg: string) => {
    setErrorToast('');
    setSavedToast(msg);
    window.setTimeout(() => setSavedToast(''), 3200);
  };

  const flashError = (msg: string) => {
    setSavedToast('');
    setErrorToast(msg);
  };

  useEffect(() => {
    if (canEditSettings && section === 'roles') {
      setLoadingUsers(true);
      void storeActions
        .loadUsersForAdmin()
        .then((list) => setAdminUsers(list))
        .catch((err) => flashError(err instanceof Error ? err.message : 'Failed to load users.'))
        .finally(() => setLoadingUsers(false));
    }
  }, [canEditSettings, section]);

  if (!canEditSettings) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-8 text-center">
          <ShieldAlert className="mx-auto h-10 w-10 text-[#B45309]" />
          <h1 className="mt-3 font-display text-2xl font-semibold text-[#17211C]">
            {isMm ? 'Admin ခွင့်ပြုချက် လိုအပ်ပါသည်' : 'Admin Access Required'}
          </h1>
          <p className="mt-2 text-sm text-[#5C4C3D]">
            {isMm
              ? 'Firestore Security Rules အရ Site Settings၊ သင်ရိုးညွှန်းတမ်းနှင့် အသင်းဝင်အခန်းကဏ္ဍများကို Founder / Admin အကောင့်ဖြင့်သာ ပြင်ဆင်နိုင်ပါသည်။'
              : 'Only verified Founder/Admin accounts can modify site branding, curriculum modules, and team roles.'}
          </p>
          {!currentUser && (
            <button
              type="button"
              onClick={() => void storeActions.signInWithGoogle()}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#143326] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4634]"
            >
              <LogIn className="h-4 w-4" />
              <span>{isMm ? 'Google ဖြင့် ဝင်ရောက်ရန်' : 'Sign In with Google'}</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  const handleInitializeCore = async () => {
    setInitializing(true);
    const res = await storeActions.initializeCoreCurriculum();
    setInitializing(false);
    if (res.ok) {
      flashSaved(
        isMm
          ? 'Galaxy Agrinomix branding နှင့် အဓိကသင်ခန်းစာ ၆ ခုကို Firestore ထဲသို့ ထည့်သွင်းပြီးပါပြီ။'
          : 'Core curriculum (6 modules) and Galaxy Agrinomix branding initialized in Firestore.'
      );
    } else {
      flashError(res.error || 'Initialization failed.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (settings.logoUrl.length > 195000) {
      flashError('Logo image is too large for Firestore (max ~150KB). Use a smaller image or external HTTPS URL.');
      return;
    }
    if (settings.signatureUrl.length > 245000) {
      flashError('Signature image is too large for Firestore (max ~180KB). Please draw it or use a smaller PNG/SVG.');
      return;
    }
    setSaving(true);
    const res = await storeActions.updateSiteSettings(settings);
    setSaving(false);
    if (res.ok) {
      flashSaved(
        isMm
          ? 'Branding အချက်အလက်ကို Firestore တွင် သိမ်းဆည်းပြီးပါပြီ (ယခင်လက်မှတ်များ မပြောင်းလဲပါ)။'
          : 'Site settings saved to Firestore. Previously issued certificates retain their frozen snapshots.'
      );
    } else {
      flashError(res.error || 'Failed to save settings.');
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>, field: 'logoUrl' | 'signatureUrl') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const limitBytes = field === 'logoUrl' ? 140 * 1024 : 180 * 1024;
    if (file.size > limitBytes) {
      flashError(
        `Please select a compact image under ${Math.round(limitBytes / 1024)}KB (or paste an HTTPS URL).`
      );
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setSettings((prev) => ({ ...prev, [field]: dataUrl }));
    } catch {
      flashError('Could not read the selected image file.');
    }
  };

  const handleRoleChange = async (uid: string, role: UserRole) => {
    const res = await storeActions.setUserRole(uid, role);
    if (res.ok) {
      setAdminUsers((prev) => prev.map((u) => (u.id === uid ? { ...u, role } : u)));
      flashSaved(`Updated role to ${role}.`);
    } else {
      flashError(res.error || 'Failed to update role.');
    }
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#5C4C3D]">
            {isMm ? 'ကုဒ်မလိုဘဲ စီမံခန့်ခွဲခြင်း · Live Firestore CMS' : 'Code-Free Academy Management · Live Firestore CMS'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#143326]">
            {isMm ? 'Branding နှင့် သင်ရိုး စီမံခန့်ခွဲမှု' : 'Admin Dashboard & CMS'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#F1EDE7] p-1">
            <button
              type="button"
              onClick={() => setSection('branding')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                section === 'branding' ? 'bg-white text-[#143326] shadow-xs' : 'text-[#5C4C3D] hover:text-[#143326]'
              }`}
            >
              {isMm ? 'Site Branding' : 'Site Settings'}
            </button>
            <button
              type="button"
              onClick={() => setSection('curriculum')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                section === 'curriculum' ? 'bg-white text-[#143326] shadow-xs' : 'text-[#5C4C3D] hover:text-[#143326]'
              }`}
            >
              {isMm ? 'သင်ရိုးတည်ဆောက်ရန်' : 'Curriculum'}
            </button>
            <button
              type="button"
              onClick={() => setSection('roles')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                section === 'roles' ? 'bg-white text-[#143326] shadow-xs' : 'text-[#5C4C3D] hover:text-[#143326]'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>{isMm ? 'အဖွဲ့နှင့် ရာထူး' : 'Team & Roles'}</span>
            </button>
          </div>
          <button
            type="button"
            disabled={initializing}
            onClick={() => void handleInitializeCore()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#143326] bg-[#F2F6F4] px-3 py-2 text-xs font-semibold text-[#143326] hover:bg-[#E7F0EC] disabled:opacity-50"
          >
            {initializing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Database className="h-3.5 w-3.5" />}
            <span>{isMm ? 'သင်ခန်းစာ ၆ ခု စတင်ထည့်ရန်' : 'Initialize Core Curriculum (6 Modules)'}</span>
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-[#C7DDD2] bg-[#F2F6F4] px-4 py-3 text-sm text-[#143326]">
          <CheckCircle2 className="h-4 w-4 text-[#2F7558]" />
          <span>{savedToast}</span>
        </div>
      )}

      {errorToast && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>{errorToast}</span>
        </div>
      )}

      {section === 'branding' && (
        <form onSubmit={handleSaveSettings} className="space-y-6 rounded-xl border border-[#E4DDD4] bg-white p-6 sm:p-8">
          <div className="rounded-lg border border-[#EAD8AC] bg-[#FCF8EE] p-4 text-xs leading-relaxed text-[#5C4C3D]">
            <strong className="text-[#87651F]">Snapshot Preservation Rule:</strong> Updating Academy Name, Logo, or E-Signature here applies immediately to the live portal and all <em>future</em> certificates. Previously issued certificates retain their immutable frozen snapshots.
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Academy Name (English)</label>
              <input
                value={settings.academyName.en}
                onChange={(e) => setSettings({ ...settings, academyName: { ...settings.academyName, en: e.target.value } })}
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Academy Name (Myanmar)</label>
              <input
                value={settings.academyName.mm}
                onChange={(e) => setSettings({ ...settings, academyName: { ...settings.academyName, mm: e.target.value } })}
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Tagline (English)</label>
              <textarea
                rows={2}
                value={settings.tagline.en}
                onChange={(e) => setSettings({ ...settings, tagline: { ...settings.tagline, en: e.target.value } })}
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Tagline (Myanmar)</label>
              <textarea
                rows={2}
                value={settings.tagline.mm}
                onChange={(e) => setSettings({ ...settings, tagline: { ...settings.tagline, mm: e.target.value } })}
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
              />
            </div>
          </div>

          {/* Logo & E-Signature uploads */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#F1EDE7] pt-6 md:grid-cols-2">
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-[#143326]">Academy Logo (URL or Upload &lt;140KB)</label>
              <div className="flex items-center gap-4">
                {settings.logoUrl && (
                  <img src={settings.logoUrl} alt="Logo preview" className="h-14 w-14 rounded-lg border border-[#E4DDD4] bg-[#F8F8F5] object-contain p-1" />
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#CFC5B9] px-3 py-2 text-xs font-medium text-[#143326] hover:bg-[#F8F8F5]">
                  <UploadCloud className="h-4 w-4" />
                  <span>Upload Logo</span>
                  <input type="file" accept="image/*" onChange={(e) => void handleUploadImage(e, 'logoUrl')} className="hidden" />
                </label>
              </div>
              <input
                value={settings.logoUrl}
                onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                placeholder="https://... or data:image/..."
                className="w-full rounded-lg border border-[#CFC5B9] px-3 py-2 font-mono text-xs focus:border-[#143326] focus:outline-none"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-[#143326]">
                {isMm ? 'တည်ထောင်သူ လက်မှတ် (ပုံတင်ရန် <180KB၊ ရေးထိုးရန် သို့မဟုတ် URL)' : 'Founder E-Signature (Upload <180KB, Draw, or URL)'}
              </label>
              <div className="flex flex-wrap items-center gap-3">
                {settings.signatureUrl && (
                  <img src={settings.signatureUrl} alt="Signature preview" className="h-14 w-40 rounded-lg border border-[#E4DDD4] bg-[#FCFBF7] object-contain p-1" />
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#CFC5B9] px-3 py-2 text-xs font-medium text-[#143326] hover:bg-[#F8F8F5]">
                  <UploadCloud className="h-4 w-4" />
                  <span>{isMm ? 'လက်မှတ်ပုံ တင်ရန်' : 'Upload Signature'}</span>
                  <input type="file" accept="image/*" onChange={(e) => void handleUploadImage(e, 'signatureUrl')} className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={() => setShowSigPad((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#143326] bg-[#F2F6F4] px-3 py-2 text-xs font-medium text-[#143326] hover:bg-[#E7F0EC]"
                >
                  <PenTool className="h-4 w-4" />
                  <span>{isMm ? 'လက်မှတ် ရေးထိုးရန်' : 'Draw Signature'}</span>
                </button>
              </div>
              {showSigPad && (
                <SignaturePad
                  isMm={isMm}
                  onCancel={() => setShowSigPad(false)}
                  onSave={(dataUrl) => {
                    setSettings((prev) => ({ ...prev, signatureUrl: dataUrl }));
                    setShowSigPad(false);
                  }}
                />
              )}
              <input
                value={settings.signatureUrl}
                onChange={(e) => setSettings({ ...settings, signatureUrl: e.target.value })}
                placeholder="https://... or data:image/..."
                className="w-full rounded-lg border border-[#CFC5B9] px-3 py-2 font-mono text-xs focus:border-[#143326] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[#F1EDE7] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Signatory Name (EN)</label>
              <input
                value={settings.signatoryName.en}
                onChange={(e) => setSettings({ ...settings, signatoryName: { ...settings.signatoryName, en: e.target.value } })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Signatory Name (MM)</label>
              <input
                value={settings.signatoryName.mm}
                onChange={(e) => setSettings({ ...settings, signatoryName: { ...settings.signatoryName, mm: e.target.value } })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Signatory Title (EN)</label>
              <input
                value={settings.signatoryTitle.en}
                onChange={(e) => setSettings({ ...settings, signatoryTitle: { ...settings.signatoryTitle, en: e.target.value } })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Signatory Title (MM)</label>
              <input
                value={settings.signatoryTitle.mm}
                onChange={(e) => setSettings({ ...settings, signatoryTitle: { ...settings.signatoryTitle, mm: e.target.value } })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[#F1EDE7] pt-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Phone</label>
              <input
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Contact Email</label>
              <input
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Website</label>
              <input
                value={settings.website}
                onChange={(e) => setSettings({ ...settings, website: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#5C4C3D]">Address (English)</label>
              <input
                value={settings.address.en}
                onChange={(e) => setSettings({ ...settings, address: { ...settings.address, en: e.target.value } })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">LinkedIn URL</label>
              <input
                value={settings.linkedinOrgUrl}
                onChange={(e) => setSettings({ ...settings, linkedinOrgUrl: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#143326] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4634] disabled:opacity-50"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{isMm ? 'Branding အပြောင်းအလဲ သိမ်းရန်' : 'Save Site Settings'}</span>
          </button>
        </form>
      )}

      {section === 'roles' && (
        <div className="rounded-xl border border-[#E4DDD4] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#143326]">
            {isMm ? 'အသုံးပြုသူများနှင့် အခန်းကဏ္ဍ စီမံခန့်ခွဲမှု' : 'Team & Role Management'}
          </h2>
          <p className="mt-1 text-xs text-[#5C4C3D]">
            {isMm
              ? 'ကျောင်းသားများ Google ဖြင့် တစ်ကြိမ်ဝင်ရောက်ပြီးပါက ဤနေရာတွင် Reviewer (စာတမ်းစစ်ဆေးသူ) သို့မဟုတ် Admin အဖြစ် ခန့်အပ်နိုင်ပါသည်။'
              : 'Once a colleague signs in with Google once, assign them Student, Reviewer (peer-review & thesis approval), or Admin privileges below.'}
          </p>

          {loadingUsers ? (
            <p className="mt-6 text-sm text-[#5C4C3D]">Loading accounts...</p>
          ) : (
            <div className="mt-5 overflow-x-auto rounded-lg border border-[#E4DDD4]">
              <table className="w-full min-w-[580px] text-left text-sm">
                <thead className="border-b border-[#E4DDD4] bg-[#F8F8F5] text-xs font-semibold text-[#5C4C3D]">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Organization</th>
                    <th className="px-4 py-3 text-right">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EDE7]">
                  {adminUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="px-4 py-3 font-medium text-[#143326]">{u.name}</td>
                      <td className="px-4 py-3 font-mono text-xs text-[#5C4C3D]">{u.email}</td>
                      <td className="px-4 py-3 text-xs text-[#5C4C3D]">{u.organization}</td>
                      <td className="px-4 py-3 text-right">
                        <select
                          value={u.role}
                          onChange={(e) => void handleRoleChange(u.id, e.target.value as UserRole)}
                          className="rounded-md border border-[#CFC5B9] bg-white px-2.5 py-1 text-xs font-medium text-[#143326]"
                        >
                          <option value="student">student</option>
                          <option value="reviewer">reviewer</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {adminUsers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-4 py-6 text-center text-xs text-[#85705C]">
                        No registered user profiles loaded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {section === 'curriculum' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Track & Module List */}
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-xl border border-[#E4DDD4] bg-white p-5">
              <h2 className="text-sm font-semibold text-[#143326]">Tracks ({state.tracks.length})</h2>
              <div className="mt-2 space-y-1 text-xs text-[#5C4C3D]">
                {state.tracks.map((tr) => (
                  <p key={tr.id}>· {isMm ? tr.title.mm : tr.title.en}</p>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  value={newTrackEn}
                  onChange={(e) => setNewTrackEn(e.target.value)}
                  placeholder="New track title..."
                  className="flex-1 rounded-lg border border-[#CFC5B9] px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newTrackEn.trim()) return;
                    void storeActions.addTrack({
                      title: { en: newTrackEn.trim(), mm: newTrackEn.trim() },
                      description: { en: 'Custom training track.', mm: 'စိတ်ကြိုက် သင်ရိုးလမ်းကြောင်း။' },
                    });
                    setNewTrackEn('');
                    flashSaved('New track added to Firestore.');
                  }}
                  className="rounded-lg bg-[#143326] px-3 py-1.5 text-xs font-medium text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-[#E4DDD4] bg-white p-5">
              <h2 className="text-sm font-semibold text-[#143326]">Modules ({sortedMods.length})</h2>
              {sortedMods.length === 0 && (
                <p className="mt-2 text-xs text-[#85705C]">
                  Click "Initialize Core Curriculum (6 Modules)" above to load the 6 core courses into Firestore.
                </p>
              )}
              <div className="mt-3 space-y-1.5">
                {sortedMods.map((mod) => (
                  <div
                    key={mod.id}
                    className={`flex items-center justify-between gap-2 rounded-lg border p-2.5 text-xs ${
                      selectedMod?.id === mod.id
                        ? 'border-[#143326] bg-[#F2F6F4]'
                        : 'border-[#E4DDD4] hover:bg-[#F8F8F5]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedModId(mod.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <span className="font-mono text-[10px] text-[#85705C]">
                        {mod.code} · {mod.status}
                      </span>
                      <p className="truncate font-medium text-[#143326]">{mod.title.en}</p>
                    </button>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        aria-label="Move module up"
                        onClick={() => void storeActions.reorderModule(mod.id, 'up')}
                        className="p-1 text-[#5C4C3D] hover:text-[#143326]"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Move module down"
                        onClick={() => void storeActions.reorderModule(mod.id, 'down')}
                        className="p-1 text-[#5C4C3D] hover:text-[#143326]"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-[#F1EDE7] pt-4">
                <input
                  value={newModEn}
                  onChange={(e) => setNewModEn(e.target.value)}
                  placeholder="New module title (EN)"
                  className="w-full rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs"
                />
                <input
                  value={newModMm}
                  onChange={(e) => setNewModMm(e.target.value)}
                  placeholder="New module title (MM)"
                  className="w-full rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newModEn.trim()) return;
                    void storeActions.addModule({
                      title: { en: newModEn.trim(), mm: newModMm.trim() || newModEn.trim() },
                      status: 'draft',
                    });
                    setNewModEn('');
                    setNewModMm('');
                    flashSaved('New module created as Draft.');
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#143326] py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Module</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Module Editor */}
          {selectedMod && (
            <div className="space-y-6 rounded-xl border border-[#E4DDD4] bg-white p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EDE7] pb-4">
                <div>
                  <p className="font-mono text-xs text-[#85705C]">{selectedMod.code}</p>
                  <h2 className="font-display text-xl font-semibold text-[#143326]">{selectedMod.title.en}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next = selectedMod.status === 'published' ? 'draft' : 'published';
                      void storeActions.updateModule(selectedMod.id, { status: next });
                      flashSaved(`Module marked as ${next}.`);
                    }}
                    className="rounded-lg border border-[#143326] px-3 py-1.5 text-xs font-semibold text-[#143326]"
                  >
                    {selectedMod.status === 'published' ? 'Set Draft' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      void storeActions.deleteModule(selectedMod.id);
                      flashSaved('Module deleted.');
                    }}
                    className="rounded-lg border border-[#FECACA] p-1.5 text-[#B91C1C] hover:bg-[#FEF2F2]"
                    aria-label="Delete module"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Core metadata */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#5C4C3D]">Title (EN)</label>
                  <input
                    value={selectedMod.title.en}
                    onChange={(e) => void storeActions.updateModule(selectedMod.id, { title: { ...selectedMod.title, en: e.target.value } })}
                    className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C4C3D]">Title (MM)</label>
                  <input
                    value={selectedMod.title.mm}
                    onChange={(e) => void storeActions.updateModule(selectedMod.id, { title: { ...selectedMod.title, mm: e.target.value } })}
                    className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C4C3D]">Quiz Pass %</label>
                  <input
                    type="number"
                    min={50}
                    max={100}
                    value={selectedMod.quizPassThreshold}
                    onChange={(e) => void storeActions.updateModule(selectedMod.id, { quizPassThreshold: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C4C3D]">Final Exam Pass % / Simulator Tag</label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="number"
                      min={50}
                      max={100}
                      value={selectedMod.examPassThreshold}
                      onChange={(e) => void storeActions.updateModule(selectedMod.id, { examPassThreshold: Number(e.target.value) })}
                      className="w-24 rounded-lg border border-[#CFC5B9] px-3 py-2 font-mono text-sm"
                    />
                    <select
                      value={selectedMod.simulatorTag ?? ''}
                      onChange={(e) =>
                        void storeActions.updateModule(selectedMod.id, {
                          simulatorTag: (e.target.value || null) as ModuleItem['simulatorTag'],
                        })
                      }
                      className="flex-1 rounded-lg border border-[#CFC5B9] px-2 py-2 text-xs"
                    >
                      <option value="">No simulator tag</option>
                      <option value="disease-risk">disease-risk</option>
                      <option value="tank-mix">tank-mix</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Lessons CRUD */}
              <div className="border-t border-[#F1EDE7] pt-5">
                <h3 className="text-sm font-semibold text-[#143326]">Lessons ({selectedMod.lessons.length})</h3>
                <ul className="mt-2 divide-y divide-[#F1EDE7]">
                  {selectedMod.lessons.map((l) => (
                    <li key={l.id} className="flex items-center justify-between gap-2 py-2 text-xs">
                      <span className="font-medium text-[#17211C]">{l.title.en} · {l.durationMin}m</span>
                      <button
                        type="button"
                        onClick={() => void storeActions.deleteLesson(selectedMod.id, l.id)}
                        className="text-[#B91C1C] hover:underline"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    value={newLessonEn}
                    onChange={(e) => setNewLessonEn(e.target.value)}
                    placeholder="Lesson title (EN)"
                    className="rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs"
                  />
                  <input
                    value={newLessonMm}
                    onChange={(e) => setNewLessonMm(e.target.value)}
                    placeholder="Lesson title (MM)"
                    className="rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={newLessonBodyEn}
                    onChange={(e) => setNewLessonBodyEn(e.target.value)}
                    placeholder="Lesson body text..."
                    className="rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs sm:col-span-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!newLessonEn.trim()) return;
                    void storeActions.addLesson(selectedMod.id, {
                      title: { en: newLessonEn.trim(), mm: newLessonMm.trim() || newLessonEn.trim() },
                      durationMin: 20,
                      summary: { en: 'Field agronomy lesson.', mm: 'လက်တွေ့ စိုက်ပျိုးရေး သင်ခန်းစာ။' },
                      body: { en: newLessonBodyEn.trim() || 'Add full lesson notes here.', mm: newLessonBodyEn.trim() || 'သင်ခန်းစာ အချက်အလက်။' },
                      keyTakeaways: [],
                      status: 'published',
                    });
                    setNewLessonEn('');
                    setNewLessonMm('');
                    setNewLessonBodyEn('');
                    flashSaved('Lesson added.');
                  }}
                  className="mt-2 rounded-lg bg-[#143326] px-4 py-1.5 text-xs font-medium text-white"
                >
                  + Add Lesson
                </button>
              </div>

              {/* References CRUD */}
              <div className="border-t border-[#F1EDE7] pt-5">
                <h3 className="text-sm font-semibold text-[#143326]">Scientific References ({selectedMod.references.length})</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  <input
                    value={newRefSource}
                    onChange={(e) => setNewRefSource(e.target.value)}
                    placeholder="FAO / IRRI"
                    className="w-24 rounded-lg border border-[#CFC5B9] px-2.5 py-1.5 text-xs"
                  />
                  <input
                    value={newRefTitle}
                    onChange={(e) => setNewRefTitle(e.target.value)}
                    placeholder="Reference title"
                    className="flex-1 rounded-lg border border-[#CFC5B9] px-2.5 py-1.5 text-xs"
                  />
                  <input
                    value={newRefUrl}
                    onChange={(e) => setNewRefUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-44 rounded-lg border border-[#CFC5B9] px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newRefTitle.trim()) return;
                      void storeActions.addReference(selectedMod.id, {
                        source: newRefSource.trim() || 'FAO',
                        title: newRefTitle.trim(),
                        year: String(new Date().getFullYear()),
                        url: newRefUrl.trim() || 'https://www.fao.org',
                      });
                      setNewRefTitle('');
                      flashSaved('Scientific reference added.');
                    }}
                    className="rounded-lg bg-[#143326] px-3 py-1.5 text-xs font-medium text-white"
                  >
                    + Add Ref
                  </button>
                </div>
              </div>

              {/* Assessment Question Builder */}
              <div className="border-t border-[#F1EDE7] pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#143326]">
                    Quiz ({selectedMod.quizQuestions.length}) / Exam ({selectedMod.examQuestions.length}) Questions
                  </h3>
                  <select
                    value={qTarget}
                    onChange={(e) => setQTarget(e.target.value as 'quiz' | 'exam')}
                    className="rounded-md border border-[#CFC5B9] px-2 py-1 text-xs"
                  >
                    <option value="quiz">Add to Quiz</option>
                    <option value="exam">Add to Final Exam</option>
                  </select>
                </div>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    value={qPromptEn}
                    onChange={(e) => setQPromptEn(e.target.value)}
                    placeholder="Question prompt (EN)"
                    className="rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs sm:col-span-2"
                  />
                  <input
                    value={qOpt0}
                    onChange={(e) => setQOpt0(e.target.value)}
                    placeholder="Option A"
                    className="rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs"
                  />
                  <input
                    value={qOpt1}
                    onChange={(e) => setQOpt1(e.target.value)}
                    placeholder="Option B"
                    className="rounded-lg border border-[#CFC5B9] px-3 py-1.5 text-xs"
                  />
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <label className="text-xs text-[#5C4C3D]">
                    Correct answer:{' '}
                    <select
                      value={qCorrect}
                      onChange={(e) => setQCorrect(Number(e.target.value))}
                      className="rounded border border-[#CFC5B9] px-1.5 py-0.5 text-xs"
                    >
                      <option value={0}>Option A</option>
                      <option value={1}>Option B</option>
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      if (!qPromptEn.trim() || !qOpt0.trim() || !qOpt1.trim()) return;
                      void storeActions.addQuestion(selectedMod.id, qTarget, {
                        type: 'mcq',
                        prompt: { en: qPromptEn.trim(), mm: qPromptEn.trim() },
                        options: [
                          { en: qOpt0.trim(), mm: qOpt0.trim() },
                          { en: qOpt1.trim(), mm: qOpt1.trim() },
                        ],
                        correctIndex: qCorrect,
                        explanation: { en: 'Verified by Admin CMS.', mm: 'Admin မှ ထည့်သွင်းထားပါသည်။' },
                      });
                      setQPromptEn('');
                      setQOpt0('');
                      setQOpt1('');
                      flashSaved(`Added question to ${qTarget}.`);
                    }}
                    className="rounded-lg bg-[#143326] px-4 py-1.5 text-xs font-medium text-white"
                  >
                    + Add Question
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
