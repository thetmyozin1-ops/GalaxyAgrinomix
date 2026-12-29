import { useState } from 'react';
import { Award, CheckCircle2, FileText, Loader2, LogIn, UploadCloud } from 'lucide-react';
import { getCurrentUser, storeActions } from '../core/state';
import type { AppState, ThesisStatus } from '../core/types';
import { CertificateCard } from './CertificateCard';

interface ResearchPortalViewProps {
  state: AppState;
  onVerifyCertificate: (certId: string) => void;
}

const STATUS_STEPS: ThesisStatus[] = ['Submitted', 'Under Peer Review', 'Approved'];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ResearchPortalView({ state, onVerifyCertificate }: ResearchPortalViewProps) {
  const isMm = state.language === 'mm';
  const currentUser = getCurrentUser(state);
  const canReview = currentUser?.role === 'admin' || currentUser?.role === 'reviewer';

  const [tab, setTab] = useState<'library' | 'submit'>('library');
  const [titleEn, setTitleEn] = useState('');
  const [titleMm, setTitleMm] = useState('');
  const [cropFocus, setCropFocus] = useState('');
  const [region, setRegion] = useState(currentUser?.region || 'Myanmar');
  const [abstractEn, setAbstractEn] = useState('');
  const [fieldTrialNotes, setFieldTrialNotes] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileSizeLabel, setFileSizeLabel] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name.slice(0, 180));
    setFileSizeLabel(formatBytes(file.size));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn.trim() || !abstractEn.trim()) return;
    setSubmitting(true);
    setSubmitError('');
    const res = await storeActions.submitThesis({
      title: { en: titleEn.trim(), mm: titleMm.trim() || titleEn.trim() },
      cropFocus: cropFocus.trim() || 'Rice / Pulses',
      region: region.trim() || 'Myanmar',
      abstract: { en: abstractEn.trim(), mm: abstractEn.trim() },
      fieldTrialNotes: fieldTrialNotes.trim(),
      fileName: fileName || 'field-trial-report.pdf',
      fileSizeLabel: fileSizeLabel || 'Metadata only',
    });
    setSubmitting(false);
    if (!res.thesis) {
      setSubmitError(res.error || 'Could not submit thesis.');
      return;
    }
    setTitleEn('');
    setTitleMm('');
    setCropFocus('');
    setAbstractEn('');
    setFieldTrialNotes('');
    setFileName('');
    setFileSizeLabel('');
    setSubmittedNotice(true);
    setTab('library');
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#5C4C3D]">
            {isMm ? 'သုတေသနနှင့် စာတမ်း အတည်ပြုရေး ပေါ်တယ်' : 'Peer-Review & Honors Certification'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
            {isMm ? 'လက်တွေ့စိုက်ပျိုးရေး သုတေသန စာကြည့်တိုက်' : 'Research & Thesis Portal'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5C4C3D]">
            {isMm
              ? 'စိုက်ခင်းလက်တွေ့စမ်းသပ်ချက် စာတမ်းများ တင်သွင်း၍ Peer Review အောင်မြင်ပါက "Special Honors Certificate in Applied Agricultural Research" လက်မှတ်ကို ရရှိမည်ဖြစ်ပါသည်။'
              : 'Submit field-trial documentation for peer review to earn the Special Honors Certificate in Applied Agricultural Research.'}
          </p>
        </div>

        <div className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#F1EDE7] p-1">
          <button
            type="button"
            onClick={() => setTab('library')}
            className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              tab === 'library' ? 'bg-white text-[#143326] shadow-xs' : 'text-[#5C4C3D] hover:text-[#143326]'
            }`}
          >
            {isMm ? 'စာတမ်း စာကြည့်တိုက်' : 'Showcase Library'} ({state.theses.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('submit')}
            className={`whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              tab === 'submit' ? 'bg-white text-[#143326] shadow-xs' : 'text-[#5C4C3D] hover:text-[#143326]'
            }`}
          >
            {isMm ? 'စာတမ်းအသစ် တင်ရန်' : 'Submit Thesis'}
          </button>
        </div>
      </div>

      {submittedNotice && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-[#C7DDD2] bg-[#F2F6F4] px-4 py-3 text-sm text-[#143326]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2F7558]" />
          <span>
            {isMm
              ? 'သုတေသနစာတမ်းကို Firestore တွင် သိမ်းဆည်းပြီးပါပြီ။ Submitted အဆင့်တွင် မှတ်တမ်းတင်ထားပါသည်။'
              : 'Research submission saved to the live registry and queued for peer review.'}
          </span>
        </div>
      )}

      {tab === 'submit' ? (
        <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-5 rounded-xl border border-[#E4DDD4] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#143326]">
            {isMm ? 'သုတေသနစာတမ်း တင်သွင်းလွှာ' : 'Submit Applied Research Thesis'}
          </h2>
          {!currentUser && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs text-[#92400E]">
              <span>{isMm ? 'စာတမ်းတင်သွင်းရန် Google အကောင့်ဖြင့် ဝင်ရောက်ပါ။' : 'Sign in with Google to submit your research thesis.'}</span>
              <button
                type="button"
                onClick={() => void storeActions.signInWithGoogle()}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#143326] px-3 py-1.5 font-semibold text-white"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign In</span>
              </button>
            </div>
          )}

          {submitError && (
            <p className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
              {submitError}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Title (English) *</label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
                placeholder="Drip fertigation impact on mungbean yield"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">Title (Myanmar)</label>
              <input
                type="text"
                value={titleMm}
                onChange={(e) => setTitleMm(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
                placeholder="မြန်မာဘာသာ ခေါင်းစဉ်"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">{isMm ? 'သီးနှံ အမျိုးအစား' : 'Crop Focus'}</label>
              <input
                type="text"
                value={cropFocus}
                onChange={(e) => setCropFocus(e.target.value)}
                placeholder="Paddy Rice / Pulses / Tomato"
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C4C3D]">{isMm ? 'ဒေသ' : 'Field Region'}</label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C4C3D]">{isMm ? 'အကျဉ်းချုပ် (Abstract) *' : 'Abstract *'}</label>
            <textarea
              required
              rows={4}
              value={abstractEn}
              onChange={(e) => setAbstractEn(e.target.value)}
              placeholder="Summarize trial design, sample size, baseline conditions, and measured yield/quality results..."
              className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C4C3D]">{isMm ? 'စိုက်ခင်းမှတ်စုများ' : 'Field Trial Notes'}</label>
            <textarea
              rows={2}
              value={fieldTrialNotes}
              onChange={(e) => setFieldTrialNotes(e.target.value)}
              placeholder="Replication count, moisture readings, weather log notes..."
              className="mt-1.5 w-full rounded-lg border border-[#CFC5B9] px-3 py-2 text-sm focus:border-[#143326] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C4C3D]">
              {isMm ? 'PDF စာတမ်း အချက်အလက် (Metadata)' : 'Attach Research Document Metadata (PDF/DOC)'}
            </label>
            <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#CFC5B9] bg-[#F8F8F5] px-4 py-4 text-sm text-[#5C4C3D] hover:border-[#143326]">
              <UploadCloud className="h-4 w-4" />
              <span>{fileName ? `${fileName} (${fileSizeLabel})` : isMm ? 'PDF ဖိုင် ရွေးချယ်ရန်' : 'Select PDF or research document'}</span>
              <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
            </label>
          </div>

          <button
            type="submit"
            disabled={!currentUser || submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#143326] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4634] disabled:opacity-40"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{isMm ? 'သုတေသနစာတမ်း တင်သွင်းရန်' : 'Submit for Peer Review'}</span>
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          {state.theses.length === 0 ? (
            <div className="rounded-xl border border-[#E4DDD4] bg-white p-10 text-center">
              <FileText className="mx-auto h-9 w-9 text-[#CFC5B9]" />
              <p className="mt-3 font-display text-xl font-semibold text-[#143326]">
                {isMm ? 'အတည်ပြုပြီး သုတေသနစာတမ်း မရှိသေးပါ' : 'No published theses yet'}
              </p>
              <p className="mt-1 text-sm text-[#5C4C3D]">
                {isMm
                  ? 'သင်၏ ပထမဆုံး စိုက်ခင်းစမ်းသပ်ချက် သုတေသနစာတမ်းကို တင်သွင်းနိုင်ပါသည်။'
                  : 'Be the first technician to submit an applied field trial for peer review.'}
              </p>
            </div>
          ) : (
            state.theses.map((thesis) => {
              const stepIndex = STATUS_STEPS.indexOf(thesis.status);
              const linkedCert = thesis.honorsCertId
                ? state.certificates.find((c) => c.id === thesis.honorsCertId)
                : null;

              return (
                <article key={thesis.id} className="rounded-xl border border-[#E4DDD4] bg-white p-6">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#85705C]">
                        <span className="font-medium text-[#143326]">{thesis.authorName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{thesis.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span>{thesis.cropFocus}</span>
                        <span aria-hidden="true">·</span>
                        <span>{thesis.region}</span>
                      </div>
                      <h2 className="mt-2 font-display text-xl font-semibold text-[#143326]">
                        {isMm ? thesis.title.mm : thesis.title.en}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#2B241D]">
                        {isMm ? thesis.abstract.mm : thesis.abstract.en}
                      </p>
                      {thesis.fieldTrialNotes && (
                        <p className="mt-2 text-xs text-[#5C4C3D]">
                          <strong>{isMm ? 'စိုက်ခင်းမှတ်စု:' : 'Trial notes:'}</strong> {thesis.fieldTrialNotes}
                        </p>
                      )}
                      <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#85705C]">
                        <FileText className="h-3.5 w-3.5" />
                        <span>{thesis.fileName} · {thesis.fileSizeLabel}</span>
                      </p>
                    </div>

                    {/* Status tracker stepper */}
                    <div className="shrink-0 rounded-lg border border-[#E4DDD4] bg-[#F8F8F5] p-4 lg:w-72">
                      <p className="text-[11px] font-semibold text-[#5C4C3D]">
                        {isMm ? 'စစ်ဆေးမှု အဆင့်' : 'Review Workflow'}
                      </p>
                      <ol className="mt-3 space-y-2.5">
                        {STATUS_STEPS.map((st, idx) => {
                          const active = idx <= stepIndex;
                          return (
                            <li key={st} className={`flex items-center gap-2.5 text-xs ${active ? 'font-semibold text-[#143326]' : 'text-[#85705C]'}`}>
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
                                  active ? 'bg-[#143326] text-white' : 'bg-[#E4DDD4] text-[#5C4C3D]'
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <span>{st}</span>
                            </li>
                          );
                        })}
                      </ol>

                      {canReview && thesis.status !== 'Approved' && (
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E4DDD4] pt-3">
                          {thesis.status === 'Submitted' && (
                            <button
                              type="button"
                              onClick={() => void storeActions.updateThesisStatus(thesis.id, 'Under Peer Review', 'Assigned to agronomy review panel.')}
                              className="rounded-md border border-[#143326] px-2.5 py-1 text-xs font-medium text-[#143326] hover:bg-[#E7F0EC]"
                            >
                              Start Review
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => void storeActions.updateThesisStatus(thesis.id, 'Approved', 'Peer-review approved. Honors research certificate issued.')}
                            className="rounded-md bg-[#143326] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#1B4634]"
                          >
                            Approve & Issue Honors
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {thesis.reviewerNotes && (
                    <p className="mt-4 border-t border-[#F1EDE7] pt-3 text-xs text-[#5C4C3D]">
                      <span className="font-semibold text-[#143326]">{isMm ? 'သုံးသပ်ချက်:' : 'Reviewer notes:'}</span> {thesis.reviewerNotes}
                    </p>
                  )}

                  {thesis.honorsCertId && !linkedCert && (
                    <p className="mt-4 border-t border-[#F1EDE7] pt-3 text-xs text-[#5C4C3D]">
                      <button
                        type="button"
                        onClick={() => onVerifyCertificate(thesis.honorsCertId!)}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#87651F] hover:underline"
                      >
                        <Award className="h-4 w-4 text-[#C29638]" />
                        <span>Verify Honors Certificate {thesis.honorsCertId}</span>
                      </button>
                    </p>
                  )}

                  {linkedCert && (
                    <div className="mt-5 space-y-2 border-t border-[#F1EDE7] pt-5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#87651F]">
                        <Award className="h-4 w-4 text-[#C29638]" />
                        <span>{isMm ? 'ချီးမြှင့်ပြီးသော အထူးဂုဏ်ထူးဆောင် သုတေသန လက်မှတ်' : 'Awarded Honors Research Certificate'}</span>
                      </div>
                      <CertificateCard
                        cert={linkedCert}
                        language={state.language}
                        compact
                        onVerifyClick={onVerifyCertificate}
                      />
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}
    </section>
  );
}
