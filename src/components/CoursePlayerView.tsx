import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FlaskConical,
  MessageSquareText,
  Timer,
} from 'lucide-react';
import { getModuleProgress, storeActions } from '../core/state';
import type { AppState, Certificate, ModuleItem } from '../core/types';
import { AiTutorDrawer } from './AiTutorDrawer';
import { CertificateCard } from './CertificateCard';

interface CoursePlayerViewProps {
  state: AppState;
  moduleItem: ModuleItem;
  onBack: () => void;
  onOpenSimulator: (tab: 'disease-risk' | 'tank-mix') => void;
  onVerifyCertificate: (certId: string) => void;
}

type PlayerTab = 'lessons' | 'quiz' | 'exam' | 'references';

export function CoursePlayerView({
  state,
  moduleItem,
  onBack,
  onOpenSimulator,
  onVerifyCertificate,
}: CoursePlayerViewProps) {
  const isMm = state.language === 'mm';
  const userId = state.currentUserId;
  const prog = getModuleProgress(userId, moduleItem.id, state);
  const publishedLessons = moduleItem.lessons.filter((l) => l.status === 'published' || state.users.find((u) => u.id === userId)?.role === 'admin');

  const [activeTab, setActiveTab] = useState<PlayerTab>('lessons');
  const [selectedLessonId, setSelectedLessonId] = useState(publishedLessons[0]?.id ?? '');
  const [tutorOpen, setTutorOpen] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{ score: number; passed: boolean } | null>(null);

  // Timed Exam state
  const [examStarted, setExamStarted] = useState(false);
  const [examSecondsLeft, setExamSecondsLeft] = useState(moduleItem.examDurationMin * 60);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examResult, setExamResult] = useState<{
    score: number;
    passed: boolean;
    issuedCert?: Certificate;
    masterCert?: Certificate | null;
  } | null>(null);

  useEffect(() => {
    setSelectedLessonId(publishedLessons[0]?.id ?? '');
    setActiveTab('lessons');
    setQuizAnswers({});
    setQuizResult(null);
    setExamStarted(false);
    setExamSecondsLeft(moduleItem.examDurationMin * 60);
    setExamAnswers({});
    setExamResult(null);
  }, [moduleItem.id]);

  useEffect(() => {
    if (!examStarted || examResult) return;
    const timer = window.setInterval(() => {
      setExamSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examStarted, examResult, examAnswers]);

  const activeLesson = publishedLessons.find((l) => l.id === selectedLessonId) || publishedLessons[0];
  const existingModuleCert = state.certificates.find(
    (c) => c.userId === userId && c.type === 'module' && c.moduleId === moduleItem.id
  );

  const handleSubmitQuiz = async () => {
    const questions = moduleItem.quizQuestions;
    if (!questions.length) return;
    const correct = questions.filter((q) => quizAnswers[q.id] === q.correctIndex).length;
    const score = Math.round((correct / questions.length) * 100);
    const { passed } = await storeActions.recordQuizAttempt(moduleItem.id, score);
    setQuizResult({ score, passed });
  };

  const handleSubmitExam = async () => {
    const questions = moduleItem.examQuestions;
    if (!questions.length) return;
    const correct = questions.filter((q) => examAnswers[q.id] === q.correctIndex).length;
    const score = Math.round((correct / questions.length) * 100);
    const res = await storeActions.recordExamAttempt(moduleItem.id, score);
    setExamResult({ score, passed: res.passed, issuedCert: res.issuedCert, masterCert: res.masterCert });
    setExamStarted(false);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#5C4C3D] transition-colors hover:text-[#143326]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{isMm ? 'သင်ရိုးညွှန်းတမ်းသို့ ပြန်သွားရန်' : 'Back to Curriculum'}</span>
      </button>

      {/* Module Header */}
      <div className="flex flex-col gap-4 border-b border-[#E4DDD4] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#85705C]">
            <span className="font-mono font-medium text-[#143326]">{moduleItem.code}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{moduleItem.estimatedHours} {isMm ? 'နာရီ' : 'hours'}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{publishedLessons.length} {isMm ? 'သင်ခန်းစာ' : 'lessons'}</span>
            <span aria-hidden="true">·</span>
            <span>{isMm ? `Quiz ≥${moduleItem.quizPassThreshold}% · Exam ≥${moduleItem.examPassThreshold}%` : `Quiz ≥${moduleItem.quizPassThreshold}% · Exam ≥${moduleItem.examPassThreshold}%`}</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
            {isMm ? moduleItem.title.mm : moduleItem.title.en}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5C4C3D]">
            {isMm ? moduleItem.description.mm : moduleItem.description.en}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {moduleItem.simulatorTag && (
            <button
              type="button"
              onClick={() => onOpenSimulator(moduleItem.simulatorTag!)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#CFC5B9] bg-white px-4 py-2 text-xs font-semibold text-[#143326] hover:border-[#143326]"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>{isMm ? 'စမ်းသပ်စက် ဖွင့်ရန်' : 'Launch Simulator'}</span>
            </button>
          )}
          {activeLesson && (
            <button
              type="button"
              onClick={() => setTutorOpen(true)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#143326] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B4634]"
            >
              <MessageSquareText className="h-3.5 w-3.5" />
              <span>{isMm ? 'AI နည်းပြ မေးရန်' : 'Ask AI Tutor'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mt-6 flex items-center gap-1 overflow-x-auto border-b border-[#E4DDD4]">
        {[
          { id: 'lessons', label: isMm ? 'သင်ခန်းစာများ' : 'Lessons' },
          {
            id: 'quiz',
            label: `${isMm ? 'အခန်းတွင်း Quiz' : 'Module Quiz'}${prog.quizPassed ? ' ✓' : ''}`,
          },
          {
            id: 'exam',
            label: `${isMm ? 'နောက်ဆုံးစာမေးပွဲ' : 'Final Exam'}${prog.examPassed ? ' ✓' : ''}`,
          },
          { id: 'references', label: isMm ? 'သိပ္ပံနည်းကျ အကိုးအကား' : 'Scientific References' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id as PlayerTab)}
            className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === t.id
                ? 'border-[#143326] text-[#143326]'
                : 'border-transparent text-[#5C4C3D] hover:text-[#143326]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'lessons' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Lesson Sidebar */}
            <aside className="space-y-1.5 lg:col-span-4">
              {publishedLessons.map((lesson) => {
                const done = prog.completedLessonIds.includes(lesson.id);
                const selected = activeLesson?.id === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                      selected
                        ? 'border-[#143326] bg-[#FFFFFF]'
                        : 'border-transparent bg-transparent hover:bg-[#F1EDE7]/70'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7558]" />
                    ) : (
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#CFC5B9]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-medium ${selected ? 'text-[#143326]' : 'text-[#2B241D]'}`}>
                        {isMm ? lesson.title.mm : lesson.title.en}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#85705C]">
                        <Clock className="h-3 w-3" />
                        <span>{lesson.durationMin} min</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </aside>

            {/* Lesson Reader */}
            <article className="rounded-xl border border-[#E4DDD4] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-8">
              {activeLesson ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#85705C]">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <BookOpen className="h-3.5 w-3.5" />
                      {activeLesson.durationMin} min read
                    </span>
                    <button
                      type="button"
                      onClick={() => setTutorOpen(true)}
                      className="inline-flex items-center gap-1.5 font-medium text-[#143326] underline decoration-[#C29638] underline-offset-4 hover:opacity-80"
                    >
                      <MessageSquareText className="h-3.5 w-3.5" />
                      <span>{isMm ? 'ဤသင်ခန်းစာအကြောင်း AI မေးရန်' : 'Ask AI Tutor about this lesson'}</span>
                    </button>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold text-[#143326]">
                    {isMm ? activeLesson.title.mm : activeLesson.title.en}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-[#5C4C3D]">
                    {isMm ? activeLesson.summary.mm : activeLesson.summary.en}
                  </p>

                  <div className="mt-6 space-y-4 whitespace-pre-line text-[15px] leading-relaxed text-[#2B241D]">
                    {isMm ? activeLesson.body.mm : activeLesson.body.en}
                  </div>

                  {activeLesson.keyTakeaways.length > 0 && (
                    <div className="mt-8 rounded-lg border border-[#E4DDD4] bg-[#F8F8F5] p-5">
                      <h3 className="text-xs font-semibold text-[#143326]">
                        {isMm ? 'လက်တွေ့ အဓိကမှတ်သားရန်' : 'Key Field Takeaways'}
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm text-[#2B241D]">
                        {activeLesson.keyTakeaways.map((kt, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7558]" />
                            <span>{isMm ? kt.mm : kt.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1EDE7] pt-5">
                    {userId ? (
                      <button
                        type="button"
                        onClick={() => void storeActions.toggleLessonComplete(moduleItem.id, activeLesson.id)}
                        className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                          prog.completedLessonIds.includes(activeLesson.id)
                            ? 'border border-[#2F7558] bg-[#F2F6F4] text-[#143326]'
                            : 'bg-[#143326] text-white hover:bg-[#1B4634]'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>
                          {prog.completedLessonIds.includes(activeLesson.id)
                            ? isMm ? 'ပြီးဆုံးပြီး (ပြန်ပြောင်းရန်)' : 'Completed'
                            : isMm ? 'ပြီးဆုံးကြောင်း မှတ်သားရန်' : 'Mark Lesson Complete'}
                        </span>
                      </button>
                    ) : (
                      <span className="text-xs text-[#85705C]">
                        {isMm ? 'တိုးတက်မှု မှတ်တမ်းတင်ရန် အကောင့်ဝင်ပါ။' : 'Sign in to save lesson progress.'}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveTab('quiz')}
                      className="text-sm font-semibold text-[#143326] underline decoration-[#C29638] underline-offset-4 hover:opacity-80"
                    >
                      {isMm ? 'အခန်းတွင်း Quiz ဖြေဆိုရန် →' : 'Proceed to Module Quiz →'}
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-[#85705C]">
                  {isMm ? 'သင်ခန်းစာ မရှိသေးပါ။' : 'No published lessons yet in this module.'}
                </p>
              )}
            </article>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="mx-auto max-w-3xl space-y-6 rounded-xl border border-[#E4DDD4] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EDE7] pb-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#143326]">
                  {isMm ? 'အခန်းတွင်း အရည်အချင်းစစ် Quiz' : 'Module Assessment Quiz'}
                </h2>
                <p className="mt-1 text-xs text-[#5C4C3D]">
                  {isMm
                    ? `နောက်တစ်ခန်း ဖွင့်လှစ်ရန် အနည်းဆုံး ${moduleItem.quizPassThreshold}% ရရှိရန် လိုအပ်ပါသည်။`
                    : `Score ≥${moduleItem.quizPassThreshold}% to unlock the next module.`}
                </p>
              </div>
              {prog.bestQuizScore !== null && (
                <span className="font-mono text-sm font-semibold tabular-nums text-[#143326]">
                  Best: {prog.bestQuizScore}% {prog.quizPassed ? '· Passed' : ''}
                </span>
              )}
            </div>

            {moduleItem.quizQuestions.map((q, idx) => (
              <fieldset key={q.id} className="space-y-3 border-b border-[#F1EDE7] pb-5 last:border-b-0">
                <legend className="text-sm font-semibold text-[#17211C]">
                  <span className="mr-2 font-mono text-xs text-[#85705C]">
                    Q{idx + 1} · {q.type === 'scenario' ? 'Scenario' : 'MCQ'}
                  </span>
                  {isMm ? q.prompt.mm : q.prompt.en}
                </legend>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const selected = quizAnswers[q.id] === oi;
                    return (
                      <label
                        key={oi}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-sm transition-colors ${
                          selected
                            ? 'border-[#143326] bg-[#F2F6F4] text-[#143326]'
                            : 'border-[#E4DDD4] hover:border-[#CFC5B9]'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`quiz-${q.id}`}
                          checked={selected}
                          onChange={() => setQuizAnswers((p) => ({ ...p, [q.id]: oi }))}
                          className="accent-[#143326]"
                        />
                        <span>{isMm ? opt.mm : opt.en}</span>
                      </label>
                    );
                  })}
                </div>
                {quizResult && (
                  <p className={`text-xs ${quizAnswers[q.id] === q.correctIndex ? 'text-[#1B4634]' : 'text-[#B91C1C]'}`}>
                    {quizAnswers[q.id] === q.correctIndex ? '✓ ' : '✗ '}
                    {isMm ? q.explanation.mm : q.explanation.en}
                  </p>
                )}
              </fieldset>
            ))}

            {quizResult && (
              <div
                className={`rounded-lg border p-4 text-sm ${
                  quizResult.passed
                    ? 'border-[#C7DDD2] bg-[#F2F6F4] text-[#143326]'
                    : 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                }`}
              >
                <strong className="font-mono tabular-nums">{quizResult.score}%</strong> —{' '}
                {quizResult.passed
                  ? isMm
                    ? 'ဂုဏ်ယူပါသည်! နောက်တစ်ခန်း ပွင့်သွားပါပြီ။'
                    : 'Passed! The next module is now unlocked.'
                  : isMm
                  ? `မအောင်မြင်သေးပါ။ ${moduleItem.quizPassThreshold}% ရရှိရန် ပြန်လည်ဖြေဆိုပါ။`
                  : `Below ${moduleItem.quizPassThreshold}% pass mark. Review the explanations and retry.`}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleSubmitQuiz()}
                disabled={Object.keys(quizAnswers).length < moduleItem.quizQuestions.length || !userId}
                className="rounded-lg bg-[#143326] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4634] disabled:opacity-40"
              >
                {isMm ? 'အဖြေစစ်ဆေးရန်' : 'Submit Quiz'}
              </button>
              {quizResult?.passed && (
                <button
                  type="button"
                  onClick={() => setActiveTab('exam')}
                  className="rounded-lg border border-[#143326] px-5 py-2.5 text-sm font-semibold text-[#143326] hover:bg-[#F2F6F4]"
                >
                  {isMm ? 'နောက်ဆုံးစာမေးပွဲသို့' : 'Go to Final Exam'}
                </button>
              )}
            </div>
          </div>
        )}

        {activeTab === 'exam' && (
          <div className="mx-auto max-w-3xl space-y-6 rounded-xl border border-[#E4DDD4] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F1EDE7] pb-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#143326]">
                  {isMm ? 'အချိန်သတ်မှတ် နောက်ဆုံးစာမေးပွဲ' : 'Timed Final Certification Exam'}
                </h2>
                <p className="mt-1 text-xs text-[#5C4C3D]">
                  {isMm
                    ? `ကြာချိန် ${moduleItem.examDurationMin} မိနစ် · လက်မှတ်ရရှိရန် အနည်းဆုံး ${moduleItem.examPassThreshold}% လိုအပ်ပါသည်။`
                    : `${moduleItem.examDurationMin} minutes · Score ≥${moduleItem.examPassThreshold}% to earn your verifiable certificate.`}
                </p>
              </div>
              {examStarted && !examResult && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-[#EAD8AC] bg-[#FCF8EE] px-4 py-2 font-mono text-base font-semibold tabular-nums text-[#87651F]">
                  <Timer className="h-4 w-4" />
                  <span>{formatTimer(examSecondsLeft)}</span>
                </div>
              )}
            </div>

            {existingModuleCert && !examStarted && !examResult && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1B4634]">
                  <Award className="h-5 w-5 text-[#C29638]" />
                  <span>{isMm ? 'သင်သည် ဤသင်ခန်းစာ လက်မှတ်ကို ရရှိထားပြီးဖြစ်ပါသည်။' : 'You have earned the verified certificate for this module.'}</span>
                </div>
                <CertificateCard
                  cert={existingModuleCert}
                  language={state.language}
                  onVerifyClick={onVerifyCertificate}
                />
                <button
                  type="button"
                  onClick={() => {
                    setExamAnswers({});
                    setExamSecondsLeft(moduleItem.examDurationMin * 60);
                    setExamStarted(true);
                  }}
                  className="text-xs font-medium text-[#5C4C3D] underline underline-offset-4 hover:text-[#143326]"
                >
                  {isMm ? 'ရမှတ်မြှင့်တင်ရန် ပြန်လည်ဖြေဆိုမည်' : 'Retake exam to improve score'}
                </button>
              </div>
            )}

            {!examStarted && !examResult && !existingModuleCert && (
              <div className="py-6 text-center">
                <p className="mx-auto max-w-md text-sm text-[#5C4C3D]">
                  {isMm
                    ? `မေးခွန်း ${moduleItem.examQuestions.length} ခုကို ${moduleItem.examDurationMin} မိနစ်အတွင်း ဖြေဆိုရပါမည်။ အောင်မြင်ပါက QR ပါဝင်သော လက်မှတ်ကို အလိုအလျောက် ထုတ်ပေးပါမည်။`
                    : `Answer ${moduleItem.examQuestions.length} comprehensive questions within ${moduleItem.examDurationMin} minutes. Passing issues a tamper-evident certificate with QR verification.`}
                </p>
                <button
                  type="button"
                  disabled={!userId}
                  onClick={() => {
                    setExamSecondsLeft(moduleItem.examDurationMin * 60);
                    setExamStarted(true);
                  }}
                  className="mt-5 rounded-lg bg-[#143326] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1B4634] disabled:opacity-40"
                >
                  {isMm ? 'စာမေးပွဲ စတင်ရန်' : 'Start Timed Exam'}
                </button>
              </div>
            )}

            {examStarted && !examResult && (
              <div className="space-y-6">
                {moduleItem.examQuestions.map((q, idx) => (
                  <fieldset key={q.id} className="space-y-3 border-b border-[#F1EDE7] pb-5 last:border-b-0">
                    <legend className="text-sm font-semibold text-[#17211C]">
                      <span className="mr-2 font-mono text-xs text-[#85705C]">Q{idx + 1}</span>
                      {isMm ? q.prompt.mm : q.prompt.en}
                    </legend>
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => (
                        <label
                          key={oi}
                          className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-sm ${
                            examAnswers[q.id] === oi
                              ? 'border-[#143326] bg-[#F2F6F4] text-[#143326]'
                              : 'border-[#E4DDD4] hover:border-[#CFC5B9]'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`exam-${q.id}`}
                            checked={examAnswers[q.id] === oi}
                            onChange={() => setExamAnswers((p) => ({ ...p, [q.id]: oi }))}
                            className="accent-[#143326]"
                          />
                          <span>{isMm ? opt.mm : opt.en}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
                <button
                  type="button"
                  onClick={() => void handleSubmitExam()}
                  className="rounded-lg bg-[#143326] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4634]"
                >
                  {isMm ? 'စာမေးပွဲ အပ်နှံရန်' : 'Submit Final Exam'}
                </button>
              </div>
            )}

            {examResult && (
              <div className="space-y-5">
                <div
                  className={`rounded-lg border p-5 text-sm ${
                    examResult.passed
                      ? 'border-[#C7DDD2] bg-[#F2F6F4] text-[#143326]'
                      : 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                  }`}
                >
                  <p className="font-mono text-xl font-semibold tabular-nums">{examResult.score}%</p>
                  <p className="mt-1">
                    {examResult.passed
                      ? isMm
                        ? 'ဂုဏ်ယူပါသည်! အောင်လက်မှတ်ကို ထုတ်ပေးပြီးပါပြီ။'
                        : 'Congratulations! You passed the final exam and unlocked your verified certificate.'
                      : isMm
                      ? `${moduleItem.examPassThreshold}% မပြည့်သေးပါ။ ထပ်မံကြိုးစားဖြေဆိုနိုင်ပါသည်။`
                      : `Score did not meet the ${moduleItem.examPassThreshold}% threshold. Review the lessons and try again.`}
                  </p>
                </div>

                {examResult.issuedCert && (
                  <CertificateCard
                    cert={examResult.issuedCert}
                    language={state.language}
                    onVerifyClick={onVerifyCertificate}
                  />
                )}

                {examResult.masterCert && (
                  <div className="space-y-3 pt-4">
                    <h3 className="font-display text-xl font-semibold text-[#87651F]">
                      {isMm ? 'မဟာအသိအမှတ်ပြု ဒီပလိုမာ ရရှိပါပြီ!' : 'Master Certified Agricultural Technician Unlocked!'}
                    </h3>
                    <CertificateCard
                      cert={examResult.masterCert}
                      language={state.language}
                      onVerifyClick={onVerifyCertificate}
                    />
                  </div>
                )}

                {!examResult.passed && (
                  <button
                    type="button"
                    onClick={() => {
                      setExamResult(null);
                      setExamAnswers({});
                      setExamSecondsLeft(moduleItem.examDurationMin * 60);
                      setExamStarted(true);
                    }}
                    className="rounded-lg bg-[#143326] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B4634]"
                  >
                    {isMm ? 'ပြန်လည်ဖြေဆိုရန်' : 'Retake Exam'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'references' && (
          <div className="mx-auto max-w-3xl divide-y divide-[#E4DDD4] rounded-xl border border-[#E4DDD4] bg-[#FFFFFF]">
            {moduleItem.references.map((ref) => (
              <div key={ref.id} className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium text-[#85705C]">
                    <span className="font-mono font-semibold text-[#143326]">{ref.source}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="tabular-nums">{ref.year}</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#17211C]">{ref.title}</p>
                </div>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#143326] hover:underline"
                >
                  <span>{isMm ? 'ဖတ်ရှုရန်' : 'Source'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {activeLesson && (
        <AiTutorDrawer
          open={tutorOpen}
          onClose={() => setTutorOpen(false)}
          language={state.language}
          moduleItem={moduleItem}
          lesson={activeLesson}
        />
      )}
    </section>
  );
}
