import type { Language } from './types';

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source: 'live' | 'offline-reference';
  notice?: string;
  timestamp: string;
}

export interface AskTutorParams {
  question: string;
  language: Language;
  moduleCode: string;
  moduleTitle: string;
  lessonTitle: string;
  lessonContent: string;
  history: Array<{ role: 'user' | 'assistant'; text: string }>;
}

export interface TutorResult {
  text: string;
  source: 'live' | 'offline-reference';
  notice?: string;
}

function buildOfflineReferenceReply(params: AskTutorParams): string {
  const { question, language, moduleCode, lessonTitle, lessonContent } = params;
  const q = question.toLowerCase();

  if (language === 'mm') {
    if (q.includes('moisture') || q.includes('အစိုဓာတ်') || q.includes('drying') || moduleCode === 'MOD-01') {
      return `သင်ခန်းစာ "${lessonTitle}" အတွက် အော့ဖ်လိုင်း လေ့လာရေး အနှစ်ချုပ်:\n\n• ဆန်စပါး ဘေးကင်းစွာ သိုလှောင်နိုင်ရန် အစိုဓာတ် ၁၃–၁၄% အောက်သို့ အခြောက်ခံရန် လိုအပ်ပါသည်။ မျိုးစေ့အတွက် ၁၂% အောက် ထားရှိပါ။\n• မှိုဆိပ် (Mycotoxin / Aflatoxin) အန္တရာယ် လျှော့ချရန် အစိုဓာတ်မြင့်သော အချိန်တွင် လေလုံသော အိတ် (Hermetic Bag) များ မသုံးမီ ကောင်းစွာ အခြောက်ခံပါ။\n• အပူချိန်နှင့် အစိုဓာတ်ကို တစ်ပတ်လျှင် တစ်ကြိမ် တိုင်းတာမှတ်တမ်းတင်ပါ (FAO/IRRI စံနှုန်း)။`;
    }
    if (q.includes('gdd') || q.includes('weather') || q.includes('ရာသီ') || moduleCode === 'MOD-03') {
      return `သင်ခန်းစာ "${lessonTitle}" အတွက် အော့ဖ်လိုင်း လေ့လာရေး အနှစ်ချုပ်:\n\n• Growing Degree Days (GDD) = [(Tmax + Tmin) / 2] − Tbase ဖြင့် တွက်ချက်နိုင်ပြီး ဆန်စပါးအတွက် အခြေခံအပူချိန် (Tbase) မှာ ၁၀°C ဖြစ်ပါသည်။\n• စိုထိုင်းဆ ၈၅% အထက်နှင့် အရွက်ပေါ်ရေစက်ကျန်ချိန် (Leaf Wetness) ၈ နာရီအထက် ရှိပါက မှိုရောဂါ ဖြစ်ပွားနိုင်ခြေ မြင့်မားပါသည်။\n• စိုက်ခင်းအတွင်းရှိ Microclimate သည် ဒေသဆိုင်ရာ မိုးလေဝသစခန်းထက် အပူချိန် ၁–၃°C နှင့် စိုထိုင်းဆ ၅–၁၂% ကွာခြားနိုင်ပါသည်။`;
    }
    if (q.includes('irac') || q.includes('frac') || q.includes('mix') || q.includes('ဆေး') || moduleCode === 'MOD-05') {
      return `သင်ခန်းစာ "${lessonTitle}" အတွက် အော့ဖ်လိုင်း လေ့လာရေး အနှစ်ချုပ်:\n\n• ပိုးသတ်ဆေးနှင့် မှိုသတ်ဆေးများကို အသုံးပြုရာတွင် IRAC/FRAC Group နံပါတ်တူသော ဆေးများကို ဆက်တိုက် မဖျန်းဘဲ လှည့်လည်အသုံးပြုပါ (MoA Rotation)။\n• ရေတွင်ဖျော်စပ်ရာတွင် WALES အစီအစဉ်အတိုင်း (WP → WG → SC → SL → EC) ထည့်သွင်းရောစပ်ပါ။\n• အမြဲတမ်း PPE အကာအကွယ်ဝတ်စုံ ဝတ်ဆင်ပြီး ရိတ်သိမ်းမီ စောင့်ဆိုင်းရမည့်ကာလ (PHI) ကို တိကျစွာ လိုက်နာပါ။`;
    }
    return `သင်ခန်းစာ "${lessonTitle}" အတွက် အော့ဖ်လိုင်း လေ့လာရေး အနှစ်ချုပ်:\n\n${lessonContent.slice(0, 420)}...\n\n• မှတ်ချက် — အင်တာနက် ပြန်လည်ရရှိချိန် သို့မဟုတ် ဆာဗာ AI Tutor ချိတ်ဆက်ထားချိန်တွင် မေးခွန်းအသေးစိတ်ကို တိုက်ရိုက် မေးမြန်းနိုင်ပါသည်။`;
  }

  if (q.includes('moisture') || q.includes('drying') || q.includes('storage') || moduleCode === 'MOD-01') {
    return `Offline Reference Guidance for "${lessonTitle}":\n\n• Safe Grain Moisture: Dry paddy to ≤14% moisture for commercial storage (3–6 months) and ≤12% for seed stock to prevent fungal heating and viability loss.\n• Mold & Aflatoxin Control: Avoid sealing grain above 14.5% MC inside hermetic storage bags; condensation pockets trigger Aspergillus growth.\n• Inspection Rhythm: Sample core and perimeter grain temperatures weekly—any rise ≥2°C above ambient signals insect respiration or moisture migration (IRRI/FAO standard).`;
  }
  if (q.includes('gdd') || q.includes('weather') || q.includes('humidity') || moduleCode === 'MOD-03') {
    return `Offline Reference Guidance for "${lessonTitle}":\n\n• Growing Degree Days (GDD): Calculated as [(Tmax + Tmin) / 2] − Tbase. Typical base temperatures are 10°C for rice and maize and 8°C for many cool-season pulses.\n• Outbreak Trigger: Sustained RH ≥85% combined with leaf wetness duration ≥8 hours sharply elevates rice blast, brown spot, and downy mildew spore germination.\n• Canopy Microclimate: Dense planting traps moisture, raising in-canopy RH by 5–12% over regional station forecasts.`;
  }
  if (q.includes('irac') || q.includes('frac') || q.includes('resistance') || q.includes('tank') || moduleCode === 'MOD-05') {
    return `Offline Reference Guidance for "${lessonTitle}":\n\n• Mode of Action (MoA) Rotation: Never apply consecutive sprays or tank-mix two products sharing the same IRAC, FRAC, or HRAC group code—rotate across distinct groups per pest generation.\n• Formulation Mixing Order: Follow the standard jar-test and mixing sequence: Wettable Powders (WP) → Water-Dispersible Granules (WG) → Suspension Concentrates (SC) → Soluble Liquids (SL) → Emulsifiable Concentrates (EC).\n• Safety & Stewardship: Always verify label rates, wear calibrated PPE, avoid spraying in wind >10 km/h, and respect Pre-Harvest Intervals (PHI).`;
  }
  if (q.includes('ipm') || q.includes('pest') || q.includes('disease') || moduleCode === 'MOD-04') {
    return `Offline Reference Guidance for "${lessonTitle}":\n\n• IPM Hierarchy: Cultural control → Biological conservation → Mechanical monitoring → Economic Threshold (ET)-triggered targeted chemical intervention.\n• Action Timing: Spray decisions should rely on scouting counts combined with 5-day humidity/rain forecasts rather than fixed calendar schedules.\n• Use the Module 3 & 4 Disease Risk Calculator to simulate temperature and humidity thresholds for your crop.`;
  }
  if (q.includes('margin') || q.includes('cost') || q.includes('market') || moduleCode === 'MOD-02') {
    return `Offline Reference Guidance for "${lessonTitle}":\n\n• Break-Even Yield = Total Variable + Fixed Costs per Hectare ÷ Farmgate Price per Ton.\n• Post-harvest grading and moisture certification reduce middleman deductions by separating premium lots from off-spec grain.\n• Record daily input costs and labor hours at the plot level to calculate true gross margin before scaling acreage.`;
  }
  return `Offline Reference Guidance for "${lessonTitle}":\n\n${lessonContent.slice(0, 460)}${lessonContent.length > 460 ? '...' : ''}\n\nNote: Live Gemini responses require network access and server API configuration. Use this curated lesson summary or open the course references below while studying offline.`;
}

export async function askAiTutor(params: AskTutorParams): Promise<TutorResult> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      text: buildOfflineReferenceReply(params),
      source: 'offline-reference',
      notice:
        params.language === 'mm'
          ? 'အော့ဖ်လိုင်း မုဒ် — သိမ်းဆည်းထားသော သင်ခန်းစာ မှတ်စုများကို ပြသနေပါသည်။'
          : 'Offline Mode — showing curated lesson reference notes.',
    };
  }

  try {
    const res = await fetch('/api/tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });

    const data = (await res.json().catch(() => ({}))) as {
      reply?: string;
      error?: string;
      code?: string;
    };

    if (!res.ok || !data.reply) {
      const reason = data.error || `Tutor service returned status ${res.status}.`;
      return {
        text: buildOfflineReferenceReply(params),
        source: 'offline-reference',
        notice:
          params.language === 'mm'
            ? `တိုက်ရိုက် AI ဝန်ဆောင်မှု ယာယီမရရှိပါ (${data.code || res.status}) — စစ်ဆေးပြီးသား သင်ခန်းစာ အနှစ်ချုပ်ကို ပြသနေပါသည်။`
            : `Live AI Tutor unavailable (${reason}) — showing curated lesson reference notes.`,
      };
    }

    return {
      text: data.reply,
      source: 'live',
    };
  } catch {
    return {
      text: buildOfflineReferenceReply(params),
      source: 'offline-reference',
      notice:
        params.language === 'mm'
          ? 'ကွန်ရက် ချိတ်ဆက်မှု မရရှိပါ — သိမ်းဆည်းထားသော သင်ခန်းစာ အနှစ်ချုပ်ကို ပြသနေပါသည်။'
          : 'Network unreachable — showing curated lesson reference notes.',
    };
  }
}
