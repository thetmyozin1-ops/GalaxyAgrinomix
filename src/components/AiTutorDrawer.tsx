import { useEffect, useRef, useState } from 'react';
import { BookOpen, Send, X } from 'lucide-react';
import { askAiTutor, type TutorMessage } from '../core/geminiAdapter';
import type { Language, Lesson, ModuleItem } from '../core/types';

interface AiTutorDrawerProps {
  open: boolean;
  onClose: () => void;
  language: Language;
  moduleItem: ModuleItem;
  lesson: Lesson;
}

export function AiTutorDrawer({ open, onClose, language, moduleItem, lesson }: AiTutorDrawerProps) {
  const isMm = language === 'mm';
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([
      {
        id: `welcome-${lesson.id}`,
        role: 'assistant',
        source: 'live',
        timestamp: new Date().toISOString(),
        text: isMm
          ? `"${lesson.title.mm}" သင်ခန်းစာအတွက် မရှင်းလင်းသော အချက်များကို မေးမြန်းနိုင်ပါသည်။ ဥပမာ- စိုက်ခင်းတွင် လက်တွေ့အသုံးချပုံ သို့မဟုတ် FAO/IRRI စံနှုန်းများ။`
          : `Ask anything about "${lesson.title.en}" — including field troubleshooting, calculations, or FAO/IRRI/IRAC best practices.`,
      },
    ]);
  }, [lesson.id, lesson.title.en, lesson.title.mm, isMm]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  if (!open) return null;

  const quickPrompts = isMm
    ? [
        'ဤသင်ခန်းစာ၏ အဓိကအချက် ၃ ချက်ကို အကျဉ်းချုပ်ပေးပါ',
        'စိုက်ခင်းတွင် လက်တွေ့အမှားများ မဖြစ်အောင် မည်သို့သတိထားရမည်နည်း',
      ]
    : [
        'Summarize the 3 key field takeaways from this lesson',
        'What common technician mistake should I avoid in the field?',
      ];

  const handleSend = async (textOverride?: string) => {
    const question = (textOverride ?? input).trim();
    if (!question || loading) return;
    setInput('');

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: question,
      source: 'live',
      timestamp: new Date().toISOString(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setLoading(true);

    const res = await askAiTutor({
      question,
      language,
      moduleCode: moduleItem.code,
      moduleTitle: isMm ? moduleItem.title.mm : moduleItem.title.en,
      lessonTitle: isMm ? lesson.title.mm : lesson.title.en,
      lessonContent: isMm ? lesson.body.mm : lesson.body.en,
      history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: res.text,
        source: res.source,
        notice: res.notice,
        timestamp: new Date().toISOString(),
      },
    ]);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]" role="dialog" aria-modal="true" aria-label="AI Agronomy Tutor">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FFFFFF] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DDD4] px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#85705C]">{moduleItem.code} · {isMm ? 'သင်ခန်းစာ လမ်းညွှန်' : 'Lesson Tutor'}</p>
            <h2 className="mt-0.5 truncate font-display text-lg font-semibold text-[#143326]">
              {isMm ? 'AI စိုက်ပျိုးရေး နည်းပြ' : 'Ask AI Tutor'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tutor drawer"
            className="rounded-lg p-2 text-[#5C4C3D] hover:bg-[#F1EDE7] hover:text-[#143326]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              {m.notice && (
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#87651F]">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{m.notice}</span>
                </div>
              )}
              <div
                className={`max-w-[90%] whitespace-pre-line rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#143326] text-white'
                    : m.source === 'offline-reference'
                    ? 'border border-[#EAD8AC] bg-[#FCF8EE] text-[#2B241D]'
                    : 'border border-[#E4DDD4] bg-[#F8F8F5] text-[#17211C]'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="text-xs text-[#85705C]">
              {isMm ? 'အဖြေ ပြင်ဆင်နေပါသည်...' : 'Thinking through agronomy guidance...'}
            </div>
          )}
        </div>

        {/* Suggested prompts */}
        <div className="border-t border-[#F1EDE7] px-5 pt-3 pb-2">
          <div className="flex flex-col gap-1.5">
            {quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSend(p)}
                className="w-full rounded-lg border border-[#E4DDD4] bg-[#F8F8F5] px-3 py-2 text-left text-xs text-[#5C4C3D] transition-colors hover:border-[#143326] hover:text-[#143326]"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2 border-t border-[#E4DDD4] p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isMm ? 'မေးခွန်း ရိုက်ထည့်ပါ...' : 'Ask a question in EN or Myanmar...'}
            className="flex-1 rounded-lg border border-[#CFC5B9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#17211C] focus:border-[#143326] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#143326] text-white transition-colors hover:bg-[#1B4634] disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
