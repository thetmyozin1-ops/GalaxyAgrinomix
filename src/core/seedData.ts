import type {
  ActiveIngredient,
  AppState,
  Certificate,
  ModuleItem,
  SiteSettings,
  Thesis,
  Track,
  User,
} from './types';

export const HERO_IMAGE = '/src/assets/images/hero_agritech_field_1798533772006.jpg';

const DEFAULT_LOGO_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" rx="22" fill="#143326"/>
  <rect x="8" y="8" width="104" height="104" rx="16" fill="none" stroke="#C29638" stroke-width="2.5" stroke-opacity="0.8"/>
  <path d="M60 90V44" stroke="#F8F8F5" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M60 66C46 66 34 56 32 40C47 38 60 48 60 66Z" fill="#2F7558" stroke="#F8F8F5" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M60 54C74 54 86 44 88 28C73 26 60 36 60 54Z" fill="#C29638" stroke="#F8F8F5" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M40 90H80" stroke="#EAD8AC" stroke-width="4" stroke-linecap="round"/>
</svg>`);

const DEFAULT_SIGNATURE_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 96">
  <path d="M18 28 C44 20, 74 18, 98 22 M54 22 C49 42, 43 60, 39 74 M68 56 C74 44, 83 34, 88 30 C84 44, 78 58, 76 66 C82 54, 92 48, 98 54 C96 62, 104 64, 114 54 C122 46, 128 46, 126 52 C122 58, 114 58, 114 54 C118 66, 132 62, 140 50 M148 26 C144 42, 140 56, 139 66 M132 40 L156 36" fill="none" stroke="#143326" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M168 64 C174 42, 180 28, 184 26 C183 40, 182 54, 186 58 C192 52, 200 34, 206 28 C202 44, 198 60, 200 68 C206 60, 214 50, 220 52 C222 60, 218 68, 224 68 C230 66, 238 56, 240 50 C240 62, 230 82, 216 84 C208 84, 212 72, 234 62 M248 52 C242 56, 242 66, 250 66 C258 66, 260 54, 250 52" fill="none" stroke="#143326" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M270 34 C284 30, 298 28, 304 32 C292 46, 276 60, 268 70 C282 68, 296 64, 308 58 M312 46 L310 62 M314 34 L314 36 M318 62 C322 50, 326 48, 328 58 C330 64, 334 58, 336 52" fill="none" stroke="#143326" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M36 78 C118 72, 222 70, 326 74" fill="none" stroke="#87651F" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.72"/>
</svg>`);

export const INITIAL_SITE_SETTINGS: SiteSettings = {
  academyName: {
    en: 'Galaxy Agrinomix',
    mm: 'Galaxy Agrinomix',
  },
  tagline: {
    en: 'Science-grounded vocational training for field agricultural technicians across Southeast Asia.',
    mm: 'အရှေ့တောင်အာရှ စိုက်ပျိုးရေးနည်းပညာရှင်များအတွက် သိပ္ပံနည်းကျ အသက်မွေးဝမ်းကျောင်း လေ့ကျင့်ရေး',
  },
  summary: {
    en: 'Galaxy Agrinomix delivers bilingual (English & Myanmar) field curricula built on FAO, IRRI, IRAC, and FRAC standards—pairing practical lessons with interactive disease modeling, pesticide rotation verification, and tamper-evident credentials.',
    mm: 'Galaxy Agrinomix သည် FAO၊ IRRI၊ IRAC နှင့် FRAC စံနှုန်းများအပေါ် အခြေခံထားသော အင်္ဂလိပ်-မြန်မာ နှစ်ဘာသာ သင်ရိုးညွှန်းတမ်းများဖြင့် ရောဂါအန္တရာယ်တွက်ချက်စက်၊ ဆေးလှည့်လည်အသုံးပြုမှု စစ်ဆေးစက်နှင့် စစ်ဆေးအတည်ပြုနိုင်သော လက်မှတ်များကို ပံ့ပိုးပေးပါသည်။',
  },
  logoUrl: DEFAULT_LOGO_SVG,
  signatureUrl: DEFAULT_SIGNATURE_SVG,
  signatoryName: {
    en: 'Thet Myo Zin',
    mm: 'သက်မျိုးဇင်',
  },
  signatoryTitle: {
    en: 'Founder',
    mm: 'တည်ထောင်သူ (Founder)',
  },
  phone: '+95 9 441 208 310',
  email: 'thetmyozin1@gmail.com',
  address: {
    en: 'Naypyidaw, Myanmar',
    mm: 'နေပြည်တော်၊ မြန်မာ',
  },
  website: 'https://galaxyagrinomix.com',
  linkedinOrgUrl: 'https://www.linkedin.com/company/galaxy-agrinomix',
  updatedAt: '2026-12-29T00:00:00Z',
};

export const INITIAL_TRACKS: Track[] = [
  {
    id: 'track-core',
    order: 1,
    title: {
      en: 'Core Agronomy & Value Chain Certification',
      mm: 'အခြေခံ စိုက်ပျိုးရေးနှင့် တန်ဖိုးကွင်းဆက် လက်မှတ်သင်တန်း',
    },
    description: {
      en: 'Complete Modules 1–6 (quiz ≥70%, final exam ≥80%) to earn the Master Certified Agricultural Technician diploma.',
      mm: 'သင်ခန်းစာအခန်း ၁ မှ ၆ အထိ အောင်မြင်ပါက Master Certified Agricultural Technician ဒီပလိုမာကို ရရှိမည်ဖြစ်ပါသည်။',
    },
  },
];

export const INITIAL_CURRICULUM: ModuleItem[] = [
  {
    id: 'mod-1',
    trackId: 'track-core',
    number: 1,
    code: 'MOD-01',
    title: {
      en: 'Post-Harvest Technology',
      mm: 'ရိတ်သိမ်းချိန်လွန် နည်းပညာ',
    },
    description: {
      en: 'Moisture equilibration, solar and mechanical drying, hermetic storage systems, mycotoxin prevention, and milling loss reduction.',
      mm: 'အစိုဓာတ်ထိန်းညှိခြင်း၊ နေရောင်ခြည်နှင့် စက်ဖြင့်အခြောက်ခံခြင်း၊ လေလုံသိုလှောင်မှုစနစ်များ၊ မှိုဆိပ်ကာကွယ်ခြင်းနှင့် ကြိတ်ခွဲဆုံးရှုံးမှု လျှော့ချခြင်း။',
    },
    coverImage: '/src/assets/images/module_postharvest_1798533771775.jpg',
    estimatedHours: 4.5,
    quizPassThreshold: 70,
    examPassThreshold: 80,
    examDurationMin: 12,
    status: 'published',
    lessons: [
      {
        id: 'mod-1-l1',
        title: {
          en: '1.1 Safe Grain Moisture & Drying Curves',
          mm: '၁.၁ ဘေးကင်းသော အစေ့အဆန် အစိုဓာတ်နှင့် အခြောက်ခံမျဉ်းကွေးများ',
        },
        durationMin: 25,
        status: 'published',
        summary: {
          en: 'Why moisture content below 14% prevents fungal spoilage, respiration heating, and head-rice breakage.',
          mm: 'အစိုဓာတ် ၁၄% အောက် ထားရှိခြင်းက မှိုတက်ခြင်း၊ အပူတက်ခြင်းနှင့် ဆန်ကျိုးခြင်းတို့ကို မည်သို့ကာကွယ်ပေးကြောင်း။',
        },
        body: {
          en: 'Harvested paddy commonly enters the threshing yard at 20–24% moisture content (MC). Within 24 hours, wet grain must begin controlled drying down to 14% MC for commercial storage (3–6 months) or ≤12% MC for certified seed stocks.\n\nExcessive drying air temperature (>45°C for seed, >55°C for milling paddy) creates thermal moisture gradients inside the endosperm. As the outer kernel shrinks faster than the core, micro-fissures develop, sharply reducing head-rice recovery during milling.\n\nAlways measure moisture with a calibrated capacitance or resistance meter across at least five depth points per lot—surface grain dries fastest and masks damp interior pockets.',
          mm: 'ရိတ်သိမ်းပြီးစ စပါးသည် အစိုဓာတ် ၂၀–၂၄% ခန့် ရှိတတ်ပါသည်။ ၂၄ နာရီအတွင်း စနစ်တကျ အခြောက်ခံ၍ စားသုံးရန် သိုလှောင်ပါက ၁၄% အောက်၊ မျိုးစေ့အဖြစ် သိမ်းဆည်းပါက ၁၂% အောက်သို့ လျှော့ချရပါမည်။\n\nအခြောက်ခံ အပူချိန် အလွန်မြင့်မားခြင်း (မျိုးစေ့အတွက် ၄၅°C အထက်) သည် အစေ့အတွင်းပိုင်း အက်ကွဲကြောင်းများ ဖြစ်ပေါ်စေပြီး ဆန်ကြိတ်ခွဲရာတွင် ဆန်ကျိုးနှုန်း မြင့်တက်စေပါသည်။\n\nစပါးပုံ၏ အပေါ်ယံသာမက အနက်အနည်းဆုံး ၅ နေရာမှ စံကိုက်အစိုဓာတ်တိုင်းစက်ဖြင့် တိုင်းတာမှတ်တမ်းတင်ပါ။',
        },
        keyTakeaways: [
          { en: 'Dry paddy to ≤14% MC for storage and ≤12% MC for seed longevity.', mm: 'သိုလှောင်ရန် ၁၄% အောက်၊ မျိုးစေ့အတွက် ၁၂% အောက် အခြောက်ခံပါ။' },
          { en: 'Keep drying air ≤45°C for seed to protect germination vigor.', mm: 'မျိုးစေ့ အပင်ပေါက်နှုန်း မထိခိုက်စေရန် အပူချိန် ၄၅°C အောက် ထားပါ။' },
          { en: 'Sample multi-depth points before sealing lots in bags.', mm: 'အိတ်ပိတ်မီ အနက်နေရာအမျိုးမျိုးမှ အစိုဓာတ်စစ်ဆေးပါ။' },
        ],
      },
      {
        id: 'mod-1-l2',
        title: {
          en: '1.2 Hermetic Storage & Mycotoxin Control',
          mm: '၁.၂ လေလုံသိုလှောင်မှုနှင့် မှိုဆိပ် (Mycotoxin) ကာကွယ်ရေး',
        },
        durationMin: 30,
        status: 'published',
        summary: {
          en: 'Oxygen-depleting triple-layer bags eliminate insect reproduction and suppress Aspergillus flavus aflatoxin.',
          mm: 'အောက်ဆီဂျင် လျော့နည်းစေသော သုံးထပ်လေလုံအိတ်များဖြင့် ပိုးမွှားပေါက်ပွားမှုနှင့် အက်ဖလာတောက်ဆင် မှိုဆိပ်ကို ကာကွယ်နည်း။',
        },
        body: {
          en: 'Hermetic storage (such as SuperGrain or PICS triple-layer bags) relies on natural respiration: trapped insects and residual fungi consume oxygen (O₂) from 21% down to <3% while raising carbon dioxide (CO₂) above 15% within 7–14 days. Once oxygen drops below critical thresholds, weevil larvae and adult beetles suffocate without synthetic fumigants.\n\nCritical prerequisite: grain placed inside hermetic liners must already be dry (≤14% MC for rice, ≤12% MC for maize and groundnuts). Sealing damp grain creates localized condensation and triggers severe Aspergillus flavus contamination and aflatoxin accumulation.',
          mm: 'လေလုံသိုလှောင်အိတ်များ (ဥပမာ- SuperGrain, PICS အိတ်များ) သည် အိတ်အတွင်းရှိ အောက်ဆီဂျင် (O₂) ကို ၃% အောက်သို့ လျှော့ချပေးပြီး ကာဗွန်ဒိုင်အောက်ဆိုဒ် (CO₂) ကို မြင့်တက်စေသဖြင့် ဓာတုဆေးမလိုဘဲ ဆန်ပိုးနှင့် အင်းဆက်များကို သဘာဝနည်းဖြင့် နှိမ်နင်းနိုင်ပါသည်။\n\nသတိပြုရန်မှာ အိတ်အတွင်းမထည့်မီ အစေ့အဆန်များ ကောင်းစွာ ခြောက်သွေ့ရန် (ဆန် ၁၄% အောက်၊ ပြောင်း/မြေပဲ ၁၂% အောက်) လိုအပ်ပါသည်။ စိုထိုင်းသော အစေ့များကို လေလုံအောင်ပိတ်ပါက မှိုဆိပ် (Aflatoxin) အန္တရာယ် ဖြစ်ပေါ်နိုင်ပါသည်။',
        },
        keyTakeaways: [
          { en: 'Low O₂ (<3%) controls storage beetles without phosphine residues.', mm: 'O₂ ၃% အောက်တွင် ဓာတုဆေးမလိုဘဲ သိုလှောင်ပိုးများကို ထိန်းချုပ်နိုင်သည်။' },
          { en: 'Inspect liners for pinhole punctures prior to every reuse.', mm: 'အိတ်ပြန်သုံးတိုင်း အပေါက်အပြဲ ရှိမရှိ စစ်ဆေးပါ။' },
          { en: 'Place bags on wooden pallets 15 cm off concrete floors.', mm: 'အိတ်များကို အောက်ခြေစိုထိုင်းမှုမှ ကာကွယ်ရန် သစ်သားခုံပေါ် တင်ထားပါ။' },
        ],
      },
      {
        id: 'mod-1-l3',
        title: {
          en: '1.3 Cold Chain & Perishable Grading Standards',
          mm: '၁.၃ အအေးကွင်းဆက်နှင့် လတ်ဆတ်သီးနှံ အဆင့်အတန်းခွဲခြားခြင်း',
        },
        durationMin: 20,
        status: 'published',
        summary: {
          en: 'Field heat removal, ethylene management, and reducing post-harvest losses in horticultural produce.',
          mm: 'စိုက်ခင်းအပူလျှော့ချခြင်း၊ အီသိုင်လင်းထိန်းချုပ်ခြင်းနှင့် ဟင်းသီးဟင်းရွက် ဆုံးရှုံးမှု လျှော့ချနည်း။',
        },
        body: {
          en: 'For fresh vegetables and fruits, respiration rate roughly doubles for every 10°C rise in temperature (Q₁₀ rule). Moving harvested crates into shade within 30 minutes and pre-cooling via forced air or hydro-cooling dramatically extends shelf life.\n\nSeparate ethylene-producing crops (bananas, tomatoes, mangoes) from ethylene-sensitive leafy greens and legumes during transport to prevent yellowing and premature softening.',
          mm: 'လတ်ဆတ်သော ဟင်းသီးဟင်းရွက်နှင့် သစ်သီးဝလံများတွင် အပူချိန် ၁၀°C မြင့်တက်တိုင်း အသက်ရှူနှုန်း နှစ်ဆခန့် မြင့်တက်ပါသည်။ ရိတ်သိမ်းပြီး မိနစ် ၃၀ အတွင်း အရိပ်ထဲရွှေ့ပြောင်းပြီး အပူလျှော့ချခြင်းဖြင့် သိုလှောင်သက်တမ်း တိုးစေပါသည်။\n\nအီသိုင်လင်းဓာတ်ငွေ့ ထုတ်လွှတ်သော သီးနှံများ (ငှက်ပျော၊ ခရမ်းချဉ်၊ သရက်) ကို အရွက်စိမ်းများနှင့် သီးခြားခွဲ၍ သယ်ယူပို့ဆောင်ပါ။',
        },
        keyTakeaways: [
          { en: 'Remove field heat within 30–60 minutes of harvest.', mm: 'ရိတ်သိမ်းပြီး မိနစ် ၃၀–၆၀ အတွင်း အပူလျှော့ချပါ။' },
          { en: 'Avoid stacking produce crates higher than structural vents allow.', mm: 'လေဝင်လေထွက် မပိတ်စေရန် ခြင်းတောင်းများကို စနစ်တကျစီထားပါ။' },
        ],
      },
    ],
    references: [
      { id: 'r1-1', source: 'IRRI', title: 'Rice Knowledge Bank — Drying & Storage Best Practices', year: '2024', url: 'https://www.knowledgebank.irri.org' },
      { id: 'r1-2', source: 'FAO', title: 'Prevention of Post-Harvest Food Losses: A Training Manual', year: '2023', url: 'https://www.fao.org' },
      { id: 'r1-3', source: 'FAO', title: 'Code of Practice for Prevention of Aflatoxin Contamination', year: '2022', url: 'https://www.fao.org' },
    ],
    quizQuestions: [
      {
        id: 'm1-q1',
        type: 'mcq',
        prompt: {
          en: 'What is the maximum recommended moisture content (MC) for storing paddy rice safely for 3–6 months?',
          mm: 'ဆန်စပါးကို ၃–၆ လကြာ ဘေးကင်းစွာ သိုလှောင်နိုင်ရန် အမြင့်ဆုံး အကြံပြုထားသော အစိုဓာတ်ရာခိုင်နှုန်းမှာ မည်မျှနည်း။',
        },
        options: [
          { en: '18–20% MC', mm: '၁၈–၂၀%' },
          { en: '13–14% MC', mm: '၁၃–၁၄%' },
          { en: '22–24% MC', mm: '၂၂–၂၄%' },
          { en: '16–17% MC', mm: '၁၆–၁၇%' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'IRRI recommends ≤14% MC for commercial paddy storage and ≤12% MC for long-term seed preservation.',
          mm: 'IRRI စံနှုန်းအရ သိုလှောင်စပါးအတွက် ၁၄% အောက်၊ မျိုးစေ့အတွက် ၁၂% အောက် ထားရှိရပါမည်။',
        },
      },
      {
        id: 'm1-q2',
        type: 'scenario',
        prompt: {
          en: 'A cooperative seals freshly harvested groundnuts at 17% MC inside hermetic bags. What is the primary risk after 10 days?',
          mm: 'အသင်းအဖွဲ့တစ်ခုက အစိုဓာတ် ၁၇% ရှိသော မြေပဲကို လေလုံအိတ်ထဲသို့ ပိတ်သိမ်းလိုက်ပါက ၁၀ ရက်အကြာတွင် အဓိက ဖြစ်ပေါ်နိုင်သည့် အန္တရာယ်မှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Improved oil yield and flavor', mm: 'ဆီထွက်နှုန်းနှင့် အရသာ ပိုကောင်းလာမည်' },
          { en: 'Condensation, mold proliferation, and aflatoxin contamination', mm: 'ရေငွေ့စုပုံကာ မှိုပေါက်ပွားပြီး အက်ဖလာတောက်ဆင် မှိုဆိပ်ဖြစ်ပေါ်မည်' },
          { en: 'Immediate dehydration to 9% MC', mm: 'အစိုဓာတ် ၉% သို့ ချက်ချင်းကျဆင်းသွားမည်' },
          { en: 'Zero risk because bags are airtight', mm: 'လေလုံအိတ်ဖြစ်၍ အန္တရာယ် လုံးဝမရှိပါ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Hermetic liners never replace drying; damp grain develops severe fungal spoilage and mycotoxins.',
          mm: 'လေလုံအိတ်သည် အခြောက်ခံခြင်းကို အစားမထိုးနိုင်ပါ။ စိုထိုင်းသော အစေ့များတွင် မှိုဆိပ်ဖြစ်ပေါ်စေပါသည်။',
        },
      },
      {
        id: 'm1-q3',
        type: 'mcq',
        prompt: {
          en: 'Which drying air temperature threshold protects rice seed germination during mechanical drying?',
          mm: 'စက်ဖြင့် အခြောက်ခံရာတွင် စပါးမျိုးစေ့ အပင်ပေါက်နှုန်းကို ထိန်းသိမ်းရန် အပူချိန် မည်မျှအောက် ထားသင့်သနည်း။',
        },
        options: [
          { en: '≤45°C', mm: '၄၅°C အောက်' },
          { en: '65–70°C', mm: '၆၅–၇၀°C' },
          { en: '80°C', mm: '၈၀°C' },
          { en: '95°C', mm: '၉၅°C' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Air temperatures above 45°C damage the embryo and lower seed germination vigor.',
          mm: '၄၅°C အထက် အပူချိန်သည် မျိုးစေ့အညှောင့်ကို ထိခိုက်ပျက်စီးစေပါသည်။',
        },
      },
      {
        id: 'm1-q4',
        type: 'mcq',
        prompt: {
          en: 'How does oxygen depletion inside a sealed hermetic bag stop storage insects?',
          mm: 'လေလုံအိတ်အတွင်း အောက်ဆီဂျင် လျော့နည်းခြင်းက သိုလှောင်ပိုးများကို မည်သို့ နှိမ်နင်းသနည်း။',
        },
        options: [
          { en: 'By releasing chemical phosphine gas', mm: 'ဖော့စဖင်းဓာတ်ငွေ့ ထုတ်လွှတ်ခြင်းဖြင့်' },
          { en: 'By dropping O₂ below 3% and raising CO₂ so insects suffocate naturally', mm: 'O₂ ၃% အောက် ကျဆင်းပြီး CO₂ မြင့်တက်စေ၍ သဘာဝအတိုင်း အသက်ရှူကျပ်စေခြင်းဖြင့်' },
          { en: 'By freezing the grain at 0°C', mm: 'အစေ့များကို ၀°C တွင် အေးခဲစေခြင်းဖြင့်' },
          { en: 'By coating kernels with salt crystals', mm: 'အစေ့များကို ဆားမှုန့်ဖြင့် ဖုံးအုပ်ခြင်းဖြင့်' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Natural biological respiration lowers O₂ and raises CO₂, achieving pesticide-free insect control.',
          mm: 'သဘာဝအသက်ရှူဖြစ်စဉ်ကြောင့် O₂ ကျဆင်းပြီး ပိုးသတ်ဆေးမလိုဘဲ ပိုးမွှားများ သေဆုံးစေပါသည်။',
        },
      },
    ],
    examQuestions: [
      {
        id: 'm1-e1',
        type: 'scenario',
        prompt: {
          en: 'Milling recovery drops sharply with many broken kernels despite clean harvesting. What is the most probable post-harvest cause?',
          mm: 'သန့်ရှင်းစွာ ရိတ်သိမ်းထားသော်လည်း ကြိတ်ခွဲရာတွင် ဆန်ကျိုးနှုန်း များပြားနေပါသည်။ အဖြစ်နိုင်ဆုံး အကြောင်းရင်းမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Rapid high-temperature drying causing internal kernel fissures', mm: 'အပူချိန်ပြင်းစွာ အမြန်အခြောက်ခံမှုကြောင့် အစေ့တွင်း အက်ကွဲကြောင်းဖြစ်ပေါ်ခြင်း' },
          { en: 'Storing bags on wooden pallets', mm: 'သစ်သားခုံပေါ် အိတ်တင်ထားခြင်း' },
          { en: 'Using a calibrated moisture meter', mm: 'စံကိုက်အစိုဓာတ်တိုင်းစက် အသုံးပြုခြင်း' },
          { en: 'Cleaning grain sieves before milling', mm: 'ကြိတ်ခွဲမီ ဇကာသန့်ရှင်းခြင်း' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Steep moisture gradients from overly hot or uneven drying create stress cracks that shatter during milling.',
          mm: 'အပူလွန်ကဲစွာ အခြောက်ခံခြင်းကြောင့် အစေ့အတွင်းပိုင်း အက်ကြောင်းများ ဖြစ်ပေါ်ပြီး ဆန်ကျိုးစေပါသည်။',
        },
      },
      {
        id: 'm1-e2',
        type: 'mcq',
        prompt: {
          en: 'For certified seed storage lasting over 6 months in tropical climates, target paddy moisture should be:',
          mm: 'အပူပိုင်းဒေသတွင် ၆ လအထက် သိမ်းဆည်းမည့် မျိုးစေ့စပါး၏ အစိုဓာတ်မှာ မည်မျှ ဖြစ်သင့်သနည်း။',
        },
        options: [
          { en: '≤12% MC', mm: '၁၂% အောက်' },
          { en: '15.5% MC', mm: '၁၅.၅%' },
          { en: '17.0% MC', mm: '၁၇.၀%' },
          { en: '19.0% MC', mm: '၁၉.၀%' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Keeping seed at or below 12% MC preserves germination percentage and suppresses mold.',
          mm: 'မျိုးစေ့အစိုဓာတ်ကို ၁၂% အောက်ထားခြင်းက အပင်ပေါက်နှုန်းကို ရေရှည်ထိန်းပေးပါသည်။',
        },
      },
      {
        id: 'm1-e3',
        type: 'mcq',
        prompt: {
          en: 'Which practice minimizes ethylene-induced yellowing of leafy greens in transit?',
          mm: 'သယ်ယူပို့ဆောင်စဉ် အရွက်စိမ်းများ အီသိုင်လင်းကြောင့် အဝါရောင်ပြောင်းခြင်းကို မည်သို့ လျှော့ချနိုင်သနည်း။',
        },
        options: [
          { en: 'Pack mangoes and bananas in the same sealed crate as spinach', mm: 'သရက်နှင့် ငှက်ပျောကို ဟင်းနုနယ်နှင့် တစ်ခြင်းတည်း ရောထည့်ခြင်း' },
          { en: 'Separate ethylene-producing fruits from leafy vegetables and maintain cooling', mm: 'အီသိုင်လင်းထွက် သီးနှံများကို အရွက်စိမ်းများနှင့် သီးခြားခွဲထားပြီး အအေးထိန်းခြင်း' },
          { en: 'Expose crates directly to midday sun', mm: 'ခြင်းတောင်းများကို နေပူထဲ တိုက်ရိုက်ထားခြင်း' },
          { en: 'Spray warm water on packed boxes', mm: 'ရေနွေးဖြင့် ပက်ဖျန်းခြင်း' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Segregating climacteric fruit from sensitive greens delays senescence and yellowing.',
          mm: 'အီသိုင်လင်းထွက်သော သစ်သီးများနှင့် ခွဲထားခြင်းဖြင့် အရွက်စိမ်းများ လတ်ဆတ်မှုကို ထိန်းသိမ်းနိုင်ပါသည်။',
        },
      },
      {
        id: 'm1-e4',
        type: 'scenario',
        prompt: {
          en: 'During weekly warehouse inspection, a thermometer probe inside a grain stack reads 5°C warmer than ambient air. What action is required?',
          mm: 'အပတ်စဉ် ဂိုဒေါင်စစ်ဆေးရာတွင် စပါးပုံအတွင်း အပူချိန်က ပတ်ဝန်းကျင်ထက် ၅°C ပိုမြင့်နေပါက မည်သို့ လုပ်ဆောင်သင့်သနည်း။',
        },
        options: [
          { en: 'Ignore it because grain naturally heats in storage', mm: 'သဘာဝအတိုင်း အပူတက်ခြင်းဖြစ်၍ ဂရုစိုက်ရန်မလိုပါ' },
          { en: 'Immediately inspect for damp pockets, active insects, or fungal hotspots and aerate/redry the lot', mm: 'အစိုဓာတ်များသောနေရာ၊ ပိုးမွှားနှင့် မှိုဖြစ်ပွားမှု ချက်ချင်းစစ်ဆေးပြီး လေဝင်လေထွက်ပေး/ပြန်လည်အခြောက်ခံပါ' },
          { en: 'Cover the entire stack tightly with wet tarps', mm: 'ရေစိုတားပေါ်လင်ဖြင့် အုပ်ထားပါ' },
          { en: 'Stack more wet bags on top to compress air', mm: 'အပေါ်မှ အစိုအိတ်များ ထပ်တင်ပါ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'A ≥2°C rise above ambient temperature signals biological respiration from moisture or pests.',
          mm: 'ပတ်ဝန်းကျင်ထက် ၂°C အထက် မြင့်တက်ခြင်းသည် ပိုးမွှား သို့မဟုတ် အစိုဓာတ်မှိုကြောင့် ဖြစ်ပါသည်။',
        },
      },
      {
        id: 'm1-e5',
        type: 'mcq',
        prompt: {
          en: 'According to the Q₁₀ rule, a 10°C increase in fresh produce storage temperature typically causes respiration to:',
          mm: 'Q₁₀ စည်းမျဉ်းအရ လတ်ဆတ်သီးနှံ သိုလှောင်အပူချိန် ၁၀°C မြင့်တက်တိုင်း အသက်ရှူနှုန်းသည် မည်သို့ ဖြစ်သနည်း။',
        },
        options: [
          { en: 'Stop completely', mm: 'လုံးဝရပ်တန့်သွားသည်' },
          { en: 'Drop by 50%', mm: '၅၀% ကျဆင်းသွားသည်' },
          { en: 'Approximately double', mm: 'နှစ်ဆခန့် မြင့်တက်သွားသည်' },
          { en: 'Remain unchanged', mm: 'ပြောင်းလဲမှုမရှိပါ' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Higher respiration rapidly depletes stored sugars and shortens shelf life.',
          mm: 'အသက်ရှူနှုန်း မြင့်တက်ပါက သီးနှံများ အမြန်ဆွေးမြေ့ ပျက်စီးစေပါသည်။',
        },
      },
    ],
  },
  {
    id: 'mod-2',
    trackId: 'track-core',
    number: 2,
    code: 'MOD-02',
    title: {
      en: 'Agribusiness Management',
      mm: 'စိုက်ပျိုးစီးပွား စီမံခန့်ခွဲမှု',
    },
    description: {
      en: 'Farm cost accounting, break-even analysis, value-chain pricing, cooperative aggregation, and seasonal cashflow planning.',
      mm: 'စိုက်ပျိုးရေး ကုန်ကျစရိတ်စာရင်း၊ အရင်းကျေတွက်ချက်မှု၊ တန်ဖိုးကွင်းဆက် ဈေးနှုန်းသတ်မှတ်ခြင်း၊ သမဝါယမ စုပေါင်းရောင်းချမှုနှင့် ငွေကြေးစီမံခန့်ခွဲမှု။',
    },
    coverImage: '/src/assets/images/module_agribusiness_1798533772940.jpg',
    estimatedHours: 4.0,
    quizPassThreshold: 70,
    examPassThreshold: 80,
    examDurationMin: 12,
    status: 'published',
    lessons: [
      {
        id: 'mod-2-l1',
        title: {
          en: '2.1 Farm Gross Margin & Break-Even Yield',
          mm: '၂.၁ အသားတင်အမြတ်နှင့် အရင်းကျေအထွက်နှုန်း တွက်ချက်ခြင်း',
        },
        durationMin: 25,
        status: 'published',
        summary: {
          en: 'Distinguishing variable vs. fixed costs to determine exact profitability thresholds per hectare.',
          mm: 'ပြောင်းလဲကုန်ကျစရိတ်နှင့် ပုံသေကုန်ကျစရိတ် ခွဲခြား၍ တစ်ဟက်တာ အရင်းကျေအထွက်နှုန်း တွက်ချက်နည်း။',
        },
        body: {
          en: 'Profitable agribusiness begins with plot-level records. Variable costs fluctuate with cultivated area or output (seed, fertilizer, crop protection, fuel, harvest labor), whereas fixed costs remain constant regardless of yield (land lease, equipment depreciation, insurance).\n\nBreak-Even Yield (t/ha) = Total Costs per Hectare ÷ Expected Farmgate Price per Ton. Calculating this number before planting lets technicians evaluate whether switching to a higher-grade variety or drip irrigation produces a verifiable return on investment.',
          mm: 'အောင်မြင်သော စိုက်ပျိုးစီးပွားရေးသည် စိုက်ကွက်အလိုက် စာရင်းဇယားတိကျမှုမှ စတင်ပါသည်။ ပြောင်းလဲကုန်ကျစရိတ် (မျိုးစေ့၊ မြေသြဇာ၊ ဆေး၊ လုပ်အားခ) နှင့် ပုံသေကုန်ကျစရိတ် (မြေငှားခ၊ စက်ပစ္စည်းတန်ဖိုးကျဆင်းမှု) ကို ခွဲခြားမှတ်တမ်းတင်ပါ။\n\nအရင်းကျေအထွက်နှုန်း = တစ်ဟက်တာ စုစုပေါင်းကုန်ကျစရိတ် ÷ တစ်တန် လယ်ကွင်းထွက်ဈေးနှုန်း ဖြစ်ပါသည်။',
        },
        keyTakeaways: [
          { en: 'Track variable and fixed costs separately per crop cycle.', mm: 'ပြောင်းလဲနှင့် ပုံသေကုန်ကျစရိတ်ကို သီးနှံရာသီအလိုက် ခွဲခြားမှတ်တမ်းတင်ပါ။' },
          { en: 'Gross Margin = Gross Revenue − Total Variable Costs.', mm: 'စုစုပေါင်းအမြတ် = စုစုပေါင်းဝင်ငွေ − ပြောင်းလဲကုန်ကျစရိတ်။' },
        ],
      },
      {
        id: 'mod-2-l2',
        title: {
          en: '2.2 Cooperative Aggregation & Quality Grading',
          mm: '၂.၂ သမဝါယမ စုပေါင်းရောင်းချမှုနှင့် အရည်အသွေး အဆင့်ခွဲခြားခြင်း',
        },
        durationMin: 25,
        status: 'published',
        summary: {
          en: 'How standardized grading certificates and collective sales increase farmgate bargaining power.',
          mm: 'စံချိန်မီ အရည်အသွေးခွဲခြားမှုနှင့် စုပေါင်းရောင်းချမှုဖြင့် ဈေးကွက်အားသာချက် ရယူနည်း။',
        },
        body: {
          en: 'Smallholder lots sold ungraded often receive the lowest buyer price because traders apply moisture and foreign-matter discounts conservatively. Aggregating uniform lots through farmer cooperatives—paired with documented moisture readings and impurity tests—cuts transport cost per ton and unlocks direct processor contracts.',
          mm: 'အရည်အသွေးမခွဲခြားဘဲ ရောင်းချသော သီးနှံများသည် အစိုဓာတ်နှင့် အမှိုက်ပါဝင်မှု လျှော့ဈေးများ ခံရတတ်ပါသည်။ အစိုဓာတ်နှင့် အရည်အသွေးမှတ်တမ်းတင်ပြီး သမဝါယမဖြင့် စုပေါင်းရောင်းချပါက သယ်ယူစရိတ်သက်သာပြီး ပိုမိုကောင်းမွန်သော ဈေးနှုန်းရရှိပါမည်။',
        },
        keyTakeaways: [
          { en: 'Verified moisture certificates eliminate unfair trader deductions.', mm: 'အစိုဓာတ်စစ်ဆေးချက် မှတ်တမ်းက မမျှတသော ဈေးဖြတ်မှုကို ကာကွယ်ပေးသည်။' },
          { en: 'Bulk input purchasing lowers fertilizer and seed cost by 8–15%.', mm: 'စုပေါင်းဝယ်ယူခြင်းက သွင်းအားစုစရိတ် ၈–၁၅% သက်သာစေသည်။' },
        ],
      },
      {
        id: 'mod-2-l3',
        title: {
          en: '2.3 Seasonal Cashflow & Price Risk Buffering',
          mm: '၂.၃ ရာသီအလိုက် ငွေကြေးစီးဆင်းမှုနှင့် ဈေးနှုန်းအန္တရာယ် စီမံခန့်ခွဲမှု',
        },
        durationMin: 20,
        status: 'published',
        summary: {
          en: 'Managing peak harvest gluts through phased selling, warehouse receipts, and crop diversification.',
          mm: 'ရိတ်သိမ်းချိန် ဈေးကျမှုကို အဆင့်လိုက်ရောင်းချခြင်း၊ ဂိုဒေါင်အာမခံစနစ်နှင့် သီးနှံစုံစိုက်ပျိုးခြင်းဖြင့် ထိန်းညှိနည်း။',
        },
        body: {
          en: 'Selling 100% of a crop immediately at harvest exposes farms to seasonal price troughs. With safe dry storage (Module 1), technicians can advise staggered release schedules—selling 40% to meet immediate debts and storing 60% until supply tightens 2–4 months later.',
          mm: 'ရိတ်သိမ်းပြီးချက်ချင်း အားလုံးရောင်းချခြင်းက ဈေးအနိမ့်ဆုံးအချိန်နှင့် တိုက်ဆိုင်တတ်ပါသည်။ ဘေးကင်းစွာ အခြောက်ခံသိုလှောင်နိုင်ပါက ၄၀% ကို ချက်ချင်းရောင်းချပြီး ၆၀% ကို ၂–၄ လအကြာ ဈေးကောင်းချိန်မှ ရောင်းချနိုင်ပါသည်။',
        },
        keyTakeaways: [
          { en: 'Combine dry storage with staggered sales to stabilize margins.', mm: 'ခြောက်သွေ့သိုလှောင်မှုနှင့် အဆင့်လိုက်ရောင်းချမှု ပေါင်းစပ်ကျင့်သုံးပါ။' },
          { en: 'Maintain a 20% input contingency reserve before peak season.', mm: 'ရာသီမစမီ အရေးပေါ်သုံးစရိတ် ၂၀% လျာထားပါ။' },
        ],
      },
    ],
    references: [
      { id: 'r2-1', source: 'FAO', title: 'Farm Business School Handbook for Extension Workers', year: '2023', url: 'https://www.fao.org' },
      { id: 'r2-2', source: 'FAO', title: 'Agricultural Value Chain Finance & Warehouse Receipts', year: '2022', url: 'https://www.fao.org' },
    ],
    quizQuestions: [
      {
        id: 'm2-q1',
        type: 'mcq',
        prompt: {
          en: 'Which formula correctly calculates Break-Even Yield (tons/hectare)?',
          mm: 'အရင်းကျေအထွက်နှုန်း (တန်/ဟက်တာ) တွက်ချက်သည့် မှန်ကန်သော ဖော်မြူလာမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Total Costs per ha ÷ Farmgate Price per ton', mm: 'တစ်ဟက်တာ စုစုပေါင်းကုန်ကျစရိတ် ÷ တစ်တန် လယ်ကွင်းထွက်ဈေး' },
          { en: 'Total Revenue × Variable Cost', mm: 'စုစုပေါင်းဝင်ငွေ × ပြောင်းလဲကုန်ကျစရိတ်' },
          { en: 'Fixed Costs ÷ Seed Rate', mm: 'ပုံသေကုန်ကျစရိတ် ÷ မျိုးစေ့နှုန်း' },
          { en: 'Harvest Labor ÷ Storage Months', mm: 'ရိတ်သိမ်းလုပ်အားခ ÷ သိုလှောင်လအရေအတွက်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Dividing total per-hectare costs by price per ton yields the minimum tons required to recover all expenses.',
          mm: 'စုစုပေါင်းကုန်ကျစရိတ်ကို တစ်တန်ဈေးနှုန်းဖြင့် စားခြင်းဖြင့် အရင်းကျေအထွက်နှုန်း ရရှိပါသည်။',
        },
      },
      {
        id: 'm2-q2',
        type: 'mcq',
        prompt: {
          en: 'Which item is a variable cost in paddy production?',
          mm: 'စပါးစိုက်ပျိုးမှုတွင် အောက်ပါတို့အနက် မည်သည့်အရာသည် ပြောင်းလဲကုန်ကျစရိတ် (Variable Cost) ဖြစ်သနည်း။',
        },
        options: [
          { en: 'Annual land lease fee', mm: 'နှစ်စဉ် မြေငှားရမ်းခ' },
          { en: 'Tractor depreciation', mm: 'ထွန်စက် တန်ဖိုးကျဆင်းမှု' },
          { en: 'Fertilizer and seasonal harvest labor', mm: 'မြေသြဇာနှင့် ရာသီအလိုက် ရိတ်သိမ်းလုပ်အားခ' },
          { en: 'Permanent warehouse rent', mm: 'အမြဲတမ်း ဂိုဒေါင်ငှားခ' },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Variable costs change directly with planted area and crop management intensity.',
          mm: 'ပြောင်းလဲကုန်ကျစရိတ်သည် စိုက်ဧကနှင့် ထုတ်လုပ်မှုပမာဏပေါ် မူတည်၍ ပြောင်းလဲပါသည်။',
        },
      },
      {
        id: 'm2-q3',
        type: 'scenario',
        prompt: {
          en: 'If farm costs total $900/ha and farmgate paddy sells for $300/ton, what is the break-even yield?',
          mm: 'စိုက်ပျိုးစရိတ် တစ်ဟက်တာလျှင် $900 ဖြစ်ပြီး စပါးတစ်တန်ဈေး $300 ဖြစ်ပါက အရင်းကျေအထွက်နှုန်းမှာ မည်မျှနည်း။',
        },
        options: [
          { en: '2.0 t/ha', mm: '၂.၀ တန်/ဟက်တာ' },
          { en: '3.0 t/ha', mm: '၃.၀ တန်/ဟက်တာ' },
          { en: '4.5 t/ha', mm: '၄.၅ တန်/ဟက်တာ' },
          { en: '6.0 t/ha', mm: '၆.၀ တန်/ဟက်တာ' },
        ],
        correctIndex: 1,
        explanation: {
          en: '$900 ÷ $300/ton = 3.0 tons per hectare.',
          mm: '$900 ÷ $300 = ၃.၀ တန်/ဟက်တာ ဖြစ်ပါသည်။',
        },
      },
    ],
    examQuestions: [
      {
        id: 'm2-e1',
        type: 'mcq',
        prompt: {
          en: 'Gross Margin is defined as:',
          mm: 'Gross Margin (စုစုပေါင်းအမြတ်) ၏ အဓိပ္ပာယ်မှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Gross Revenue minus Total Variable Costs', mm: 'စုစုပေါင်းဝင်ငွေ − ပြောင်းလဲကုန်ကျစရိတ်' },
          { en: 'Fixed Costs minus Interest', mm: 'ပုံသေကုန်ကျစရိတ် − အတိုးနှုန်း' },
          { en: 'Gross Revenue divided by Land Area', mm: 'စုစုပေါင်းဝင်ငွေ ÷ စိုက်ဧက' },
          { en: 'Cash in bank plus debt', mm: 'ဘဏ်လက်ကျန်ငွေ + အကြွေး' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Gross Margin measures how much revenue remains after covering direct crop production expenses.',
          mm: 'တိုက်ရိုက်စိုက်ပျိုးစရိတ် နှုတ်ပြီး ကျန်ရှိသော အမြတ်ပမာဏကို တိုင်းတာပါသည်။',
        },
      },
      {
        id: 'm2-e2',
        type: 'scenario',
        prompt: {
          en: 'Why do cooperatives that issue moisture certificates earn higher average selling prices?',
          mm: 'အစိုဓာတ်စစ်ဆေးချက် မှတ်တမ်းထုတ်ပေးသော သမဝါယမများသည် အဘယ်ကြောင့် ပိုမိုမြင့်မားသော ဈေးနှုန်းရရှိကြသနည်း။',
        },
        options: [
          { en: 'Verified quality removes buyer uncertainty and prevents excessive weight/price deductions', mm: 'အရည်အသွေး စစ်ဆေးအတည်ပြုထားသဖြင့် မမျှတသော ဈေးဖြတ်မှုများ ကင်းဝေးသောကြောင့်' },
          { en: 'Buyers stop weighing grain altogether', mm: 'ဝယ်သူများ အလေးချိန် မချိန်တော့သောကြောင့်' },
          { en: 'Moisture meters automatically increase grain weight', mm: 'အစိုဓာတ်တိုင်းစက်က အလေးချိန်တိုးစေသောကြောင့်' },
          { en: 'Certificates remove all transport costs', mm: 'သယ်ယူပို့ဆောင်စရိတ် လုံးဝမရှိတော့သောကြောင့်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Transparent grading builds buyer trust and supports premium contract pricing.',
          mm: 'ပွင့်လင်းမြင်သာသော အရည်အသွေးစစ်ဆေးချက်က ပိုမိုကောင်းမွန်သော ဈေးနှုန်းရရှိစေပါသည်။',
        },
      },
      {
        id: 'm2-e3',
        type: 'mcq',
        prompt: {
          en: 'What is the main benefit of combining hermetic dry storage with staggered grain sales?',
          mm: 'ခြောက်သွေ့လေလုံသိုလှောင်မှုနှင့် အဆင့်လိုက်ရောင်းချမှု ပေါင်းစပ်ခြင်း၏ အဓိကအကျိုးကျေးဇူးမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Avoiding peak harvest price gluts while protecting grain quality', mm: 'ရိတ်သိမ်းချိန် ဈေးကျမှုကို ရှောင်ရှားနိုင်ပြီး အရည်အသွေးကိုပါ ထိန်းသိမ်းနိုင်ခြင်း' },
          { en: 'Doubling seed germination above 200%', mm: 'အပင်ပေါက်နှုန်း ၂၀၀% ကျော်လာခြင်း' },
          { en: 'Eliminating the need for crop rotation', mm: 'သီးနှံလှည့်စိုက်ရန် မလိုတော့ခြင်း' },
          { en: 'Reducing rainfall dependency', mm: 'မိုးရေလိုအပ်ချက် လျော့နည်းစေခြင်း' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Safe storage lets farmers capture post-harvest price recovery 2–4 months later.',
          mm: 'ဘေးကင်းစွာ သိုလှောင်နိုင်ပါက ၂–၄ လအကြာ ဈေးပြန်တက်ချိန်တွင် ရောင်းချနိုင်ပါသည်။',
        },
      },
      {
        id: 'm2-e4',
        type: 'mcq',
        prompt: {
          en: 'Bulk procurement of certified seed and fertilizer through a cooperative typically reduces input unit cost by:',
          mm: 'သမဝါယမဖြင့် မျိုးစေ့နှင့် မြေသြဇာ စုပေါင်းဝယ်ယူခြင်းက ကုန်ကျစရိတ်ကို ပုံမှန်အားဖြင့် မည်မျှ သက်သာစေသနည်း။',
        },
        options: [
          { en: '0%', mm: '၀%' },
          { en: '8–15%', mm: '၈–၁၅%' },
          { en: '75–90%', mm: '၇၅–၉၀%' },
          { en: '100%', mm: '၁၀၀%' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Volume discounts and shared haulage typically yield 8–15% savings.',
          mm: 'လက်ကားဈေးနှုန်းနှင့် သယ်ယူစရိတ်မျှဝေမှုကြောင့် ၈–၁၅% သက်သာစေပါသည်။',
        },
      },
    ],
  },
  {
    id: 'mod-3',
    trackId: 'track-core',
    number: 3,
    code: 'MOD-03',
    title: {
      en: 'Weather Forecasting & Agricultural Meteorology',
      mm: 'ရာသီဥတုခန့်မှန်းခြင်းနှင့် စိုက်ပျိုးမိုးလေဝသပညာ',
    },
    description: {
      en: 'Growing Degree Days (GDD), canopy microclimates, leaf wetness duration, dew point analysis, and rainfall forecasting for field decisions.',
      mm: 'ကြီးထွားအပူချိန်ယူနစ် (GDD)၊ စိုက်ခင်းတွင်း Microclimate၊ အရွက်ပေါ်ရေစက်ကျန်ချိန်၊ နှင်းရည်မှတ်နှင့် မိုးရွာသွန်းမှု ခန့်မှန်းချက်။',
    },
    coverImage: '/src/assets/images/module_meteorology_1798533773275.jpg',
    estimatedHours: 5.0,
    quizPassThreshold: 70,
    examPassThreshold: 80,
    examDurationMin: 12,
    status: 'published',
    simulatorTag: 'disease-risk',
    lessons: [
      {
        id: 'mod-3-l1',
        title: {
          en: '3.1 Growing Degree Days (GDD) & Crop Phenology',
          mm: '၃.၁ Growing Degree Days (GDD) နှင့် သီးနှံကြီးထွားမှုအဆင့်များ',
        },
        durationMin: 25,
        status: 'published',
        simulatorTag: 'disease-risk',
        summary: {
          en: 'Using accumulated thermal time instead of calendar days to predict flowering, maturity, and insect emergence.',
          mm: 'ပြက္ခဒိန်ရက်အစား စုစုပေါင်းအပူချိန် (GDD) ဖြင့် ပန်းပွင့်ချိန်၊ ရင့်မှည့်ချိန်နှင့် ပိုးမွှားပေါက်ပွားချိန် ခန့်မှန်းနည်း။',
        },
        body: {
          en: 'Plants and cold-blooded insects develop according to heat accumulation rather than calendar date. Daily GDD = [(Tmax + Tmin) ÷ 2] − Tbase (never less than 0).\n\nBase temperatures (Tbase) vary by crop: 10°C for rice, maize, and sorghum; 8°C for many temperate legumes. Tracking cumulative GDD allows technicians to anticipate stem-borer flight peaks, time nitrogen split applications at panicle initiation, and schedule harvest logistics precisely.',
          mm: 'အပင်များနှင့် ပိုးမွှားများသည် ပြက္ခဒိန်ရက်ထက် အပူချိန်စုဆောင်းမှုပေါ် မူတည်၍ ကြီးထွားကြပါသည်။ နေ့စဉ် GDD = [(Tmax + Tmin) ÷ 2] − Tbase ဖြင့် တွက်ချက်ပါသည်။\n\nဆန်စပါးနှင့် ပြောင်းဖူးအတွက် Tbase မှာ ၁၀°C ဖြစ်ပြီး ပဲမျိုးစုံအချို့အတွက် ၈°C ဖြစ်ပါသည်။ GDD မှတ်တမ်းဖြင့် ပန်းပွင့်ချိန်၊ ဆေးဖျန်းချိန်နှင့် ရိတ်သိမ်းချိန်ကို တိကျစွာ ကြိုတင်စီမံနိုင်ပါသည်။',
        },
        keyTakeaways: [
          { en: 'GDD = [(Tmax + Tmin) / 2] − Tbase (clamped at ≥0).', mm: 'GDD = [(Tmax + Tmin) / 2] − Tbase (၀ ထက်မနည်းရ)။' },
          { en: 'Use Tbase = 10°C for rice and maize phenology tracking.', mm: 'စပါးနှင့် ပြောင်းအတွက် Tbase = ၁၀°C အသုံးပြုပါ။' },
        ],
      },
      {
        id: 'mod-3-l2',
        title: {
          en: '3.2 Canopy Microclimates & Relative Humidity',
          mm: '၃.၂ စိုက်ခင်းတွင်း Microclimate နှင့် ဆက်စပ်စိုထိုင်းဆ',
        },
        durationMin: 25,
        status: 'published',
        simulatorTag: 'disease-risk',
        summary: {
          en: 'Why dense crop canopies trap humidity 5–12% above regional weather station readings.',
          mm: 'ထူထပ်သော အပင်အုံသည် ဒေသဆိုင်ရာ မိုးလေဝသစခန်းထက် စိုထိုင်းဆ ၅–၁၂% ပိုမိုမြင့်တက်စေသည့် အကြောင်းရင်း။',
        },
        body: {
          en: 'Regional weather forecasts reflect open terrain at 2 m height. Inside a dense rice or legume canopy, transpiration and low airflow trap moisture, raising Relative Humidity (RH) by 5–12% and lowering peak temperature by 1–3°C. When air temperature approaches the dew point overnight, condensation forms persistent leaf wetness films required by fungal spores to germinate.',
          mm: 'ဒေသဆိုင်ရာ မိုးလေဝသစခန်းများသည် ကွင်းပြင်အမြင့် ၂ မီတာမှ တိုင်းတာခြင်းဖြစ်ပါသည်။ ထူထပ်သော စိုက်ခင်းအတွင်း၌ စိုထိုင်းဆသည် စခန်းထက် ၅–၁၂% ပိုမိုမြင့်တက်နေတတ်ပါသည်။ ညအပူချိန်သည် နှင်းရည်မှတ် (Dew Point) သို့ ချဉ်းကပ်ချိန်တွင် အရွက်ပေါ် ရေစက်များ ကျန်ရှိကာ မှိုပိုးများ ပေါက်ပွားရန် အခြေအနေကောင်း ဖြစ်ပေါ်စေပါသည်။',
        },
        keyTakeaways: [
          { en: 'Canopy RH often exceeds regional weather station RH by 5–12%.', mm: 'စိုက်ခင်းတွင်း စိုထိုင်းဆသည် စခန်းထက် ၅–၁၂% ပိုများတတ်သည်။' },
          { en: 'Overnight leaf wetness ≥8 hours sharply elevates fungal outbreak risk.', mm: 'အရွက်ပေါ်ရေစက်ကျန်ချိန် ၈ နာရီအထက် ရှိပါက မှိုရောဂါ အန္တရာယ် မြင့်တက်သည်။' },
        ],
      },
      {
        id: 'mod-3-l3',
        title: {
          en: '3.3 Spray Window Forecasting & Rainfall Timing',
          mm: '၃.၃ ဆေးဖျန်းရန် သင့်လျော်သောအချိန်နှင့် မိုးရွာသွန်းမှု ခန့်မှန်းချက်',
        },
        durationMin: 20,
        status: 'published',
        summary: {
          en: 'Preventing spray wash-off and drift using wind speed, rain probability, and delta-T windows.',
          mm: 'လေတိုက်နှုန်း၊ မိုးရွာနိုင်ခြေနှင့် Delta-T အချက်အလက်များဖြင့် ဆေးလွင့်မှုနှင့် မိုးမျောမှု ကာကွယ်နည်း။',
        },
        body: {
          en: 'Avoid foliar applications when sustained winds exceed 10 km/h (off-target drift) or drop below 2 km/h during thermal inversions. Ensure at least 4–6 rain-free hours after contact fungicide sprays so active ingredients dry and adhere uniformly to foliage.',
          mm: 'လေတိုက်နှုန်း ၁၀ km/h အထက် ရှိချိန်တွင် ဆေးလွင့်စင်နိုင်သဖြင့် ဆေးမဖျန်းပါနှင့်။ ထိသေမှိုသတ်ဆေးများ ဖျန်းပြီးနောက် အနည်းဆုံး ၄–၆ နာရီ မိုးမရွာသည့် အချိန်ကို ရွေးချယ်အသုံးပြုပါ။',
        },
        keyTakeaways: [
          { en: 'Ideal spraying wind: 3–10 km/h in cool morning hours.', mm: 'အကောင်းဆုံး ဆေးဖျန်းလေတိုက်နှုန်း: ၃–၁၀ km/h (နံနက်ခင်းအေးချိန်)။' },
          { en: 'Verify 4–6 rain-free hours post-application for protectant adherence.', mm: 'ဆေးဖျန်းပြီး ၄–၆ နာရီ မိုးကင်းချိန် ရှိရန် စစ်ဆေးပါ။' },
        ],
      },
    ],
    references: [
      { id: 'r3-1', source: 'FAO', title: 'Crop Evapotranspiration & Agro-Meteorological Guidelines (Paper 56)', year: '2021', url: 'https://www.fao.org' },
      { id: 'r3-2', source: 'IRRI', title: 'Weather-Informed Crop Calendars for Rice Systems', year: '2024', url: 'https://www.knowledgebank.irri.org' },
    ],
    quizQuestions: [
      {
        id: 'm3-q1',
        type: 'mcq',
        prompt: {
          en: 'If Tmax = 32°C, Tmin = 20°C, and Tbase = 10°C (rice), what is the daily GDD?',
          mm: 'Tmax = 32°C၊ Tmin = 20°C နှင့် Tbase = 10°C ဖြစ်ပါက နေ့စဉ် GDD မည်မျှနည်း။',
        },
        options: [
          { en: '12 GDD', mm: '၁၂ GDD' },
          { en: '16 GDD', mm: '၁၆ GDD' },
          { en: '22 GDD', mm: '၂၂ GDD' },
          { en: '26 GDD', mm: '၂၆ GDD' },
        ],
        correctIndex: 1,
        explanation: {
          en: '[(32 + 20) ÷ 2] − 10 = 26 − 10 = 16 GDD.',
          mm: '[(32 + 20) ÷ 2] − 10 = 26 − 10 = 16 GDD ဖြစ်ပါသည်။',
        },
      },
      {
        id: 'm3-q2',
        type: 'mcq',
        prompt: {
          en: 'By how much does Relative Humidity inside a dense crop canopy commonly exceed an open weather station?',
          mm: 'ထူထပ်သော စိုက်ခင်းအတွင်းရှိ ဆက်စပ်စိုထိုင်းဆသည် မိုးလေဝသစခန်းထက် ပုံမှန်အားဖြင့် မည်မျှ ပိုများတတ်သနည်း။',
        },
        options: [
          { en: '5–12% higher', mm: '၅–၁၂% ပိုများသည်' },
          { en: '20% lower', mm: '၂၀% လျော့နည်းသည်' },
          { en: 'Always identical', mm: 'အမြဲတမ်း တူညီသည်' },
          { en: '40% higher', mm: '၄၀% ပိုများသည်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Transpiration and reduced airflow create a humid microclimate favorable to fungal spores.',
          mm: 'အပင်မှ ရေငွေ့ထုတ်လွှတ်မှုနှင့် လေဝင်လေထွက်နည်းခြင်းကြောင့် ၅–၁၂% ပိုမိုစိုထိုင်းပါသည်။',
        },
      },
      {
        id: 'm3-q3',
        type: 'scenario',
        prompt: {
          en: 'Wind speed is forecasted at 18 km/h with light rain arriving in 45 minutes. Should you proceed with a contact fungicide spray?',
          mm: 'လေတိုက်နှုန်း ၁၈ km/h ရှိပြီး ၄၅ မိနစ်အတွင်း မိုးဖွဲရွာနိုင်ခြေရှိပါက ထိသေမှိုသတ်ဆေး ဖျန်းသင့်ပါသလား။',
        },
        options: [
          { en: 'Yes, double the dose to compensate', mm: 'ဖျန်းသင့်သည်၊ ဆေးနှုန်း နှစ်ဆတိုးပါ' },
          { en: 'No, postpone until wind drops below 10 km/h and 4–6 rain-free hours are available', mm: 'မဖျန်းသင့်ပါ၊ လေတိုက်နှုန်း ၁၀ km/h အောက်နှင့် မိုးကင်းချိန် ၄–၆ နာရီရသည်အထိ ရွှေ့ဆိုင်းပါ' },
          { en: 'Yes, spray only upwind boundaries', mm: 'လေညာဘက်အစပ်ကိုသာ ဖျန်းပါ' },
          { en: 'Yes, rain helps distribute contact fungicides evenly', mm: 'မိုးရေက ဆေးကို ညီညာစွာ ဖြန့်ဝေပေးသဖြင့် ဖျန်းပါ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'High winds cause drift hazards and rain within an hour washes off unabsorbed protectants.',
          mm: 'လေပြင်းချိန်နှင့် မိုးရွာခါနီးအချိန်တွင် ဆေးဖျန်းပါက ဆေးလွင့်စင်ပြီး မိုးမျောဆုံးရှုံးစေပါသည်။',
        },
      },
    ],
    examQuestions: [
      {
        id: 'm3-e1',
        type: 'mcq',
        prompt: {
          en: 'What is the standard base temperature (Tbase) used to calculate GDD for rice?',
          mm: 'ဆန်စပါး GDD တွက်ချက်ရာတွင် အသုံးပြုလေ့ရှိသော အခြေခံအပူချိန် (Tbase) မှာ မည်မျှနည်း။',
        },
        options: [
          { en: '0°C', mm: '၀°C' },
          { en: '10°C', mm: '၁၀°C' },
          { en: '22°C', mm: '၂၂°C' },
          { en: '30°C', mm: '၃၀°C' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Rice development effectively halts below 10°C, making 10°C the standard GDD base.',
          mm: 'ဆန်စပါး ကြီးထွားမှုအတွက် အခြေခံအပူချိန် ၁၀°C ကို စံနှုန်းထားရှိပါသည်။',
        },
      },
      {
        id: 'm3-e2',
        type: 'mcq',
        prompt: {
          en: 'Which microclimate condition directly triggers condensation and persistent leaf wetness overnight?',
          mm: 'ညဘက်တွင် အရွက်ပေါ်ရေစက်ကျန်ရှိမှုကို တိုက်ရိုက်ဖြစ်ပေါ်စေသော အခြေအနေမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Air temperature cooling down to the dew point', mm: 'လေထုအပူချိန်သည် နှင်းရည်မှတ် (Dew Point) သို့ ကျဆင်းလာခြင်း' },
          { en: 'High afternoon wind above 25 km/h', mm: 'နေ့လယ်ပိုင်း လေပြင်း ၂၅ km/h တိုက်ခြင်း' },
          { en: 'Relative humidity dropping below 30%', mm: 'စိုထိုင်းဆ ၃၀% အောက် ကျဆင်းခြင်း' },
          { en: 'Clear low-density canopy spacing', mm: 'စိုက်ပင်အကွာအဝေး ကျယ်ဝန်းခြင်း' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'When temperature reaches dew point, atmospheric water vapor condenses directly onto leaf surfaces.',
          mm: 'အပူချိန် နှင်းရည်မှတ်သို့ ရောက်ရှိပါက ရေငွေ့များ အရွက်ပေါ်တွင် ရေစက်အဖြစ် ဖွဲ့စည်းပါသည်။',
        },
      },
      {
        id: 'm3-e3',
        type: 'scenario',
        prompt: {
          en: 'Calculate daily GDD if Tmax = 30°C, Tmin = 18°C, and Tbase = 8°C (cool-season legume).',
          mm: 'Tmax = 30°C၊ Tmin = 18°C၊ Tbase = 8°C ဖြစ်ပါက နေ့စဉ် GDD မည်မျှနည်း။',
        },
        options: [
          { en: '10 GDD', mm: '၁၀ GDD' },
          { en: '14 GDD', mm: '၁၄ GDD' },
          { en: '16 GDD', mm: '၁၆ GDD' },
          { en: '20 GDD', mm: '၂၀ GDD' },
        ],
        correctIndex: 2,
        explanation: {
          en: '[(30 + 18) ÷ 2] − 8 = 24 − 8 = 16 GDD.',
          mm: '[(30 + 18) ÷ 2] − 8 = 24 − 8 = 16 GDD ဖြစ်ပါသည်။',
        },
      },
      {
        id: 'm3-e4',
        type: 'mcq',
        prompt: {
          en: 'What is the ideal wind speed window for ground foliar spraying?',
          mm: 'မြေပြင်မှ အရွက်ဖျန်းဆေး ပက်ဖျန်းရန် အသင့်လျော်ဆုံး လေတိုက်နှုန်းမှာ မည်မျှနည်း။',
        },
        options: [
          { en: '3–10 km/h', mm: '၃–၁၀ km/h' },
          { en: '18–25 km/h', mm: '၁၈–၂၅ km/h' },
          { en: '30–40 km/h', mm: '၃၀–၄၀ km/h' },
          { en: 'Over 45 km/h', mm: '၄၅ km/h အထက်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Gentle breeze (3–10 km/h) promotes uniform deposition without dangerous drift or thermal inversion lift.',
          mm: '၃–၁၀ km/h လေတိုက်နှုန်းသည် ဆေးလွင့်စင်မှု နည်းပါးပြီး အရွက်ပေါ် ညီညာစွာ ကျရောက်စေပါသည်။',
        },
      },
    ],
  },
  {
    id: 'mod-4',
    trackId: 'track-core',
    number: 4,
    code: 'MOD-04',
    title: {
      en: 'Weather-Oriented Pest & Disease Management',
      mm: 'ရာသီဥတုအခြေပြု ပိုးမွှားနှင့် ရောဂါကာကွယ်နှိမ်နင်းရေး',
    },
    description: {
      en: 'Integrated Pest Management (IPM), disease triangle modeling, weather-triggered fungal outbreaks (blast, brown spot, mildew), and Economic Thresholds.',
      mm: 'ဘက်စုံပိုးမွှားရောဂါ ကာကွယ်နှိမ်နင်းရေး (IPM)၊ ရောဂါတြိဂံမော်ဒယ်၊ ရာသီဥတုဆိုင်ရာ မှိုရောဂါများနှင့် စီးပွားရေးအဆင့်သတ်မှတ်ချက် (ET)။',
    },
    coverImage: '/src/assets/images/module_ipm_pest_1798533773371.jpg',
    estimatedHours: 5.0,
    quizPassThreshold: 70,
    examPassThreshold: 80,
    examDurationMin: 12,
    status: 'published',
    simulatorTag: 'disease-risk',
    lessons: [
      {
        id: 'mod-4-l1',
        title: {
          en: '4.1 The Disease Triangle & Weather-Linked Outbreaks',
          mm: '၄.၁ ရောဂါတြိဂံနှင့် ရာသီဥတုဆိုင်ရာ ရောဂါဖြစ်ပွားမှု',
        },
        durationMin: 25,
        status: 'published',
        simulatorTag: 'disease-risk',
        summary: {
          en: 'How susceptible host, virulent pathogen, and humid environment intersect to spark outbreaks.',
          mm: 'ရောဂါဖြစ်လွယ်သော အပင်၊ ရောဂါပိုးနှင့် စိုထိုင်းသော ပတ်ဝန်းကျင် သုံးချက်ဆုံတွေ့မှုကြောင့် ရောဂါဖြစ်ပွားပုံ။',
        },
        body: {
          en: 'Fungal epidemics require three simultaneous factors: a susceptible host, viable pathogen inoculum, and a conducive environment. For Rice Blast (Magnaporthe oryzae), cool nights (20–24°C), RH ≥88%, excess nitrogen, and ≥8 hours of leaf wetness accelerate lesion sporulation exponentially.\n\nIn contrast, Legume Powdery Mildew (Erysiphe polygoni) thrives in warm, moderately humid dry-season canopies (55–80% RH) where heavy washing rain actually suppresses spore spread.',
          mm: 'မှိုရောဂါကပ်ဆိုး ဖြစ်ပွားရန် ရောဂါဖြစ်လွယ်သော အပင်၊ ရောဂါပိုးနှင့် သင့်လျော်သော ရာသီဥတု သုံးခု တစ်ပြိုင်နက် လိုအပ်ပါသည်။ စပါးဂုတ်ကျိုးရောဂါ (Blast) သည် အေးမြသောည (၂၀–၂၄°C)၊ စိုထိုင်းဆ ၈၈% အထက်နှင့် အရွက်ပေါ်ရေစက်ကျန်ချိန် ၈ နာရီအထက်တွင် အလျင်အမြန် ပြန့်ပွားပါသည်။\n\nဆန့်ကျင်ဘက်အနေဖြင့် ပဲမျိုးစုံ ဖားဥမှိုရောဂါ (Powdery Mildew) သည် ခြောက်သွေ့အလယ်အလတ် စိုထိုင်းဆ (၅၅–၈၀%) တွင် ပိုမိုဖြစ်ပွားတတ်ပါသည်။',
        },
        keyTakeaways: [
          { en: 'Break any side of the disease triangle to stop epidemics.', mm: 'ရောဂါတြိဂံ၏ အနားတစ်ဖက်ကို ဖြတ်တောက်နိုင်ပါက ရောဂါရပ်တန့်စေသည်။' },
          { en: 'Test outbreak thresholds in the interactive Disease Risk Calculator.', mm: 'Disease Risk Calculator တွင် အပူချိန်/စိုထိုင်းဆ စမ်းသပ်တွက်ချက်ပါ။' },
        ],
      },
      {
        id: 'mod-4-l2',
        title: {
          en: '4.2 IPM Hierarchy & Economic Threshold (ET)',
          mm: '၄.၂ IPM အဆင့်ဆင့်နှင့် စီးပွားရေးထိခိုက်မှု အဆင့် (ET)',
        },
        durationMin: 25,
        status: 'published',
        summary: {
          en: 'Replacing fixed calendar spraying with field scouting and threshold-based intervention.',
          mm: 'ရက်သတ်မှတ်ဆေးဖျန်းခြင်းအစား စိုက်ခင်းစစ်ဆေးမှုနှင့် ET အဆင့်အခြေပြု ထိန်းချုပ်နည်း။',
        },
        body: {
          en: 'Integrated Pest Management prioritizes preventive cultural practices (resistant varieties, balanced N-P-K, sanitation) and conservation of natural enemies (ladybird beetles, spiders, Trichoderma). Chemical control is triggered strictly when scouting counts cross the Economic Threshold (ET)—before pest density reaches the Economic Injury Level (EIL).',
          mm: 'ဘက်စုံပိုးမွှားရောဂါ ကာကွယ်နှိမ်နင်းရေး (IPM) သည် ခံနိုင်ရည်ရှိမျိုးရွေးချယ်ခြင်း၊ အာဟာရမျှတအောင်ကျွေးခြင်းနှင့် မိတ်ဆွေပိုးများ ထိန်းသိမ်းခြင်းကို ဦးစားပေးပါသည်။ ပိုးမွှားအရေအတွက်သည် စီးပွားရေးအဆင့်သတ်မှတ်ချက် (ET) ကျော်လွန်မှသာ ဓာတုဆေးကို စနစ်တကျ သုံးစွဲပါသည်။',
        },
        keyTakeaways: [
          { en: 'Act at Economic Threshold (ET), before losses hit EIL.', mm: 'ဆုံးရှုံးမှု အဆင့် (EIL) မရောက်မီ ET အဆင့်တွင် ထိန်းချုပ်ပါ။' },
          { en: 'Conserve beneficial predators by avoiding unnecessary broad-spectrum sprays.', mm: 'မလိုအပ်သော ဆေးဖျန်းမှုများကို ရှောင်၍ မိတ်ဆွေပိုးများကို ထိန်းသိမ်းပါ။' },
        ],
      },
    ],
    references: [
      { id: 'r4-1', source: 'IRRI', title: 'Ecological Engineering & Rice IPM Field Guide', year: '2023', url: 'https://www.knowledgebank.irri.org' },
      { id: 'r4-2', source: 'FAO', title: 'Integrated Pest Management Guidelines for Smallholders', year: '2024', url: 'https://www.fao.org' },
    ],
    quizQuestions: [
      {
        id: 'm4-q1',
        type: 'mcq',
        prompt: {
          en: 'Unlike rice blast, which environmental factor suppresses legume powdery mildew spore spread?',
          mm: 'စပါးဂုတ်ကျိုးရောဂါနှင့် မတူဘဲ ပဲမျိုးစုံ ဖားဥမှိုရောဂါ ပြန့်ပွားမှုကို ဟန့်တားပေးသော ရာသီဥတုအခြေအနေမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Moderate dry warmth (55–70% RH)', mm: 'ခြောက်သွေ့နွေးထွေးသော စိုထိုင်းဆ (၅၅–၇၀%)' },
          { en: 'Heavy rain washing spores off leaf surfaces', mm: 'မိုးသည်းထန်စွာရွာ၍ အရွက်ပေါ်မှ မှိုမျိုးစေ့များ ဆေးကြောသွားခြင်း' },
          { en: 'Overcrowded shaded plants', mm: 'ထူထပ်သော အရိပ်အောက်ရှိ အပင်များ' },
          { en: 'Excess nitrogen fertilizer', mm: 'နိုက်ထရိုဂျင်မြေသြဇာ အလွန်အကျွံကျွေးခြင်း' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Powdery mildew favors moderate dry humidity and is physically disrupted by heavy rainfall.',
          mm: 'ဖားဥမှိုရောဂါသည် မိုးသည်းထန်စွာ ရွာသွန်းပါက မှိုစပိုးများ ပျက်စီးဆေးကြောသွားတတ်ပါသည်။',
        },
      },
      {
        id: 'm4-q2',
        type: 'mcq',
        prompt: {
          en: 'In IPM, when should a targeted chemical intervention be triggered?',
          mm: 'IPM စနစ်တွင် ပစ်မှတ်ထား ဓာတုဆေး အသုံးပြုခြင်းကို မည်သည့်အချိန်တွင် ဆောင်ရွက်သင့်သနည်း။',
        },
        options: [
          { en: 'Every 7 days on a fixed calendar', mm: '၇ ရက်ခြားတစ်ကြိမ် ပုံမှန်ဖျန်းခြင်း' },
          { en: 'When pest scouting crosses the Economic Threshold (ET)', mm: 'စိုက်ခင်းစစ်ဆေးချက်အရ ET အဆင့်သို့ ကျော်လွန်ချိန်တွင်' },
          { en: 'Before any pests or risk factors appear', mm: 'ပိုးမွှားနှင့် အန္တရာယ် မတွေ့မီ' },
          { en: 'Only after 80% yield loss', mm: 'အထွက်နှုန်း ၈၀% ဆုံးရှုံးပြီးမှသာ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'ET-triggered action protects profitability and prevents needless ecological disruption.',
          mm: 'ET အဆင့်တွင် ဆောင်ရွက်ခြင်းဖြင့် မလိုအပ်သော ဆေးဖျန်းမှုကို လျှော့ချနိုင်ပါသည်။',
        },
      },
    ],
    examQuestions: [
      {
        id: 'm4-e1',
        type: 'scenario',
        prompt: {
          en: 'Night temperatures stay around 22°C with 92% RH and 10 hours of leaf wetness in a heavily fertilized rice plot. Which disease poses critical risk?',
          mm: 'နိုက်ထရိုဂျင်မြေသြဇာ အများအပြားကျွေးထားသော စပါးခင်းတွင် ညအပူချိန် ၂၂°C၊ စိုထိုင်းဆ ၉၂% နှင့် အရွက်ရေစက်ကျန်ချိန် ၁၀ နာရီ ရှိပါက မည်သည့်ရောဂါ အန္တရာယ် အမြင့်ဆုံးနည်း။',
        },
        options: [
          { en: 'Rice Blast (Magnaporthe oryzae)', mm: 'စပါးဂုတ်ကျိုး/ရွက်ခြောက်ရောဂါ (Blast)' },
          { en: 'Solar drought scorch', mm: 'နေလောင်ဒဏ်ရာ' },
          { en: 'Boron toxicity', mm: 'ဘိုရွန်အဆိပ်သင့်မှု' },
          { en: 'Frost necrosis', mm: 'နှင်းခဲဒဏ်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Cool humid nights, long leaf wetness, and high nitrogen strongly accelerate Magnaporthe oryzae infection.',
          mm: 'အေး၍ စိုထိုင်းသောညများနှင့် နိုက်ထရိုဂျင်များခြင်းက စပါး Blast ရောဂါကို အလျင်အမြန် ဖြစ်စေပါသည်။',
        },
      },
      {
        id: 'm4-e2',
        type: 'mcq',
        prompt: {
          en: 'Which three components form the classic Plant Disease Triangle?',
          mm: 'အပင်ရောဂါ တြိဂံ (Disease Triangle) တွင် ပါဝင်သော အချက်သုံးချက်မှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Susceptible host, virulent pathogen, conducive environment', mm: 'ရောဂါဖြစ်လွယ်သော အပင်၊ ရောဂါပိုးနှင့် သင့်လျော်သော ပတ်ဝန်းကျင်' },
          { en: 'Soil pH, price, and labor', mm: 'မြေဆီလွှာ pH၊ ဈေးနှုန်းနှင့် လုပ်အား' },
          { en: 'Tractor speed, nozzle size, and tank color', mm: 'စက်အရှိန်၊ နော်ဇယ်နှင့် ဆေးပုံးအရောင်' },
          { en: 'Seed coat, pallet wood, and bag tie', mm: 'မျိုးစေ့ခွံ၊ သစ်သားခုံနှင့် အိတ်ကြိုး' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'All three elements must align for an outbreak to establish.',
          mm: 'ထိုသုံးချက်လုံး ဆုံတွေ့မှသာ အပင်ရောဂါ ဖြစ်ပွားနိုင်ပါသည်။',
        },
      },
      {
        id: 'm4-e3',
        type: 'mcq',
        prompt: {
          en: 'What is the primary cultural intervention to reduce fungal pressure inside dense canopies?',
          mm: 'ထူထပ်သော စိုက်ခင်းအတွင်း မှိုရောဂါ ဖိအားလျှော့ချရန် အဓိက စိုက်ပျိုးနည်းစနစ်မှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Optimize spacing for airflow and avoid excess nitrogen top-dressing', mm: 'လေဝင်လေထွက်ကောင်းစေရန် စိုက်ပင်အကွာအဝေး မှန်ကန်စွာစိုက်ပြီး နိုက်ထရိုဂျင် အလွန်အကျွံ မကျွေးခြင်း' },
          { en: 'Double plant density to shade the soil', mm: 'စိုက်ပင်အရေအတွက် နှစ်ဆတိုးစိုက်ခြင်း' },
          { en: 'Irrigate overhead every night at sunset', mm: 'ညတိုင်း အပေါ်မှ ရေဖြန်းခြင်း' },
          { en: 'Stop scouting during wet weeks', mm: 'မိုးရွာသောအပတ်တွင် စစ်ဆေးမှုရပ်ခြင်း' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Better canopy ventilation shortens leaf wetness duration directly.',
          mm: 'လေဝင်လေထွက်ကောင်းပါက အရွက်ပေါ် ရေစက်ကျန်ချိန်ကို လျှော့ချနိုင်ပါသည်။',
        },
      },
    ],
  },
  {
    id: 'mod-5',
    trackId: 'track-core',
    number: 5,
    code: 'MOD-05',
    title: {
      en: 'Pesticide Active Ingredients & Modes of Action (MoA)',
      mm: 'ပိုးသတ်ဆေး/မှိုသတ်ဆေး အာနိသင်နှင့် လုပ်ဆောင်ပုံ (MoA)',
    },
    description: {
      en: 'IRAC, FRAC, and HRAC classification codes, formulation types (SC, WP, SL, EC, WG), WALES tank-mixing order, and anti-resistance rotation.',
      mm: 'IRAC၊ FRAC နှင့် HRAC အုပ်စုနံပါတ်များ၊ ဆေးဖော်မြူလာများ (SC, WP, SL, EC, WG)၊ ဖျော်စပ်မှုအစီအစဉ်နှင့် ဆေးယဉ်ပါးမှုကာကွယ်ရေး လှည့်လည်အသုံးပြုနည်း။',
    },
    estimatedHours: 5.5,
    quizPassThreshold: 70,
    examPassThreshold: 80,
    examDurationMin: 15,
    status: 'published',
    simulatorTag: 'tank-mix',
    lessons: [
      {
        id: 'mod-5-l1',
        title: {
          en: '5.1 IRAC / FRAC / HRAC Groups & Resistance Rotation',
          mm: '၅.၁ IRAC / FRAC / HRAC အုပ်စုများနှင့် ဆေးယဉ်ပါးမှုကာကွယ်ခြင်း',
        },
        durationMin: 30,
        status: 'published',
        simulatorTag: 'tank-mix',
        summary: {
          en: 'Why brand names hide shared active ingredients and how MoA group codes guide safe rotation.',
          mm: 'ကုန်အမှတ်တံဆိပ် ကွဲပြားသော်လည်း အုပ်စုနံပါတ်တူပါက ဆေးယဉ်ပါးမှု ဖြစ်ပေါ်နိုင်ကြောင်းနှင့် MoA လှည့်လည်နည်း။',
        },
        body: {
          en: 'Different commercial brands frequently sell the exact same active ingredient or Mode of Action (MoA) group. Applying two sprays with identical IRAC (insecticide), FRAC (fungicide), or HRAC (herbicide) group numbers accelerates selection of resistant pest genotypes.\n\nAlways verify the official group code printed on the label before purchase—never rely on brand names alone. Use our Tank-Mix & Rotation Checker below to verify compatibility and MoA separation.',
          mm: 'ဈေးကွက်အတွင်း ကုန်အမှတ်တံဆိပ် ကွဲပြားသော်လည်း အတွင်းပါ ဆေးအာနိသင် သို့မဟုတ် လုပ်ဆောင်ပုံ (MoA) အုပ်စုတူနေတတ်ပါသည်။ IRAC၊ FRAC သို့မဟုတ် HRAC အုပ်စုနံပါတ်တူသော ဆေးများကို ဆက်တိုက်ဖျန်းပါက ဆေးယဉ်ပါးမှု အလျင်အမြန် ဖြစ်ပေါ်စေပါသည်။\n\nဝယ်ယူအသုံးမပြုမီ ကုန်အမှတ်တံဆိပ်အစား အုပ်စုနံပါတ် (Group Code) ကို အမြဲစစ်ဆေးပါ။',
        },
        keyTakeaways: [
          { en: 'Rotate by IRAC/FRAC/HRAC group code, never by brand name.', mm: 'အမှတ်တံဆိပ်အစား IRAC/FRAC/HRAC အုပ်စုနံပါတ်ဖြင့် လှည့်လည်သုံးစွဲပါ။' },
          { en: 'Always honor PPE, label dose, and Pre-Harvest Interval (PHI).', mm: 'PPE ဝတ်ဆင်ခြင်း၊ စံနှုန်းအတိုင်းဖျော်စပ်ခြင်းနှင့် PHI ကို လိုက်နာပါ။' },
        ],
      },
      {
        id: 'mod-5-l2',
        title: {
          en: '5.2 Formulations (SC, WP, SL, EC, WG) & Mixing Order',
          mm: '၅.၂ ဆေးဖော်မြူလာ အမျိုးအစားများနှင့် ဖျော်စပ်မှု အစီအစဉ်',
        },
        durationMin: 25,
        status: 'published',
        simulatorTag: 'tank-mix',
        summary: {
          en: 'Understanding physical carriers and following the WP → WG → SC → SL → EC mixing sequence.',
          mm: 'ဆေးဖော်မြူလာ ကွာခြားချက်များနှင့် WP → WG → SC → SL → EC ဖျော်စပ်မှု အစီအစဉ်။',
        },
        body: {
          en: 'Formulation suffixes indicate how the active ingredient disperses in water:\n• WP (Wettable Powder): Finely ground solid powder suspended in water—needs continuous agitation.\n• WG (Water-Dispersible Granule): Dust-free granules that dissolve/disperse cleanly.\n• SC (Suspension Concentrate): Flowable liquid containing solid microparticles.\n• SL (Soluble Liquid): True solution in water with minimal settling.\n• EC (Emulsifiable Concentrate): Oil-based solvent emulsified in water—always add last to avoid trapping powders inside oil droplets.',
          mm: 'ဆေးအမည်နောက်ရှိ အတိုကောက်စကားလုံးများက ရေတွင်ဖျော်စပ်ပုံကို ဖော်ပြပါသည်:\n• WP (ရေဖျော်မှုန့်): ရေတွင် မှုန်မွှားအဖြစ် ပေါလောမျောနေသဖြင့် အမြဲမွှေပေးရပါသည်။\n• WG (ရေဖျော်ခဲ): ဖုန်မှုန့်မထဘဲ ရေတွင်လွယ်ကူစွာ ပျော်ဝင်ပါသည်။\n• SC (အရည်ပျစ်): အမှုန်သေးများ ပါဝင်သော အရည်ဖော်မြူလာ။\n• SL (ရေပျော်ရည်): ရေတွင် လုံးဝပျော်ဝင်သော အရည်။\n• EC (ဆီပျော်ရည်): အမှုန့်များ ဆီလုံးထဲ မကပ်စေရန် အမြဲတမ်း နောက်ဆုံးမှ ထည့်ရပါသည်။',
        },
        keyTakeaways: [
          { en: 'Mix in order: WP → WG → SC → SL → EC while agitating.', mm: 'WP → WG → SC → SL → EC အစီအစဉ်အတိုင်း မွှေ၍ထည့်ပါ။' },
          { en: 'Run a 1-liter jar test when combining unfamiliar EC and WP products.', mm: 'EC နှင့် WP ရောစပ်ရာတွင် ၁ လီတာ Jar Test အမြဲလုပ်ပါ။' },
        ],
      },
    ],
    references: [
      { id: 'r5-1', source: 'IRAC', title: 'Mode of Action Classification Scheme (Version 11)', year: '2025', url: 'https://irac-online.org' },
      { id: 'r5-2', source: 'FRAC', title: 'FRAC Code List: Fungicides Sorted by Mode of Action', year: '2025', url: 'https://www.frac.info' },
      { id: 'r5-3', source: 'HRAC', title: 'Global Herbicide Classification Lookup', year: '2024', url: 'https://hracglobal.com' },
    ],
    quizQuestions: [
      {
        id: 'm5-q1',
        type: 'mcq',
        prompt: {
          en: 'Which mixing order prevents clumping when combining solid and oil-based formulations?',
          mm: 'အမှုန့်နှင့် ဆီအခြေခံ ဆေးဖော်မြူလာများ ရောစပ်ရာတွင် ခဲသွားခြင်းမှ ကာကွယ်သည့် မှန်ကန်သော အစီအစဉ်မှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'EC → SL → SC → WP', mm: 'EC → SL → SC → WP' },
          { en: 'WP → WG → SC → SL → EC', mm: 'WP → WG → SC → SL → EC' },
          { en: 'Dump all products into an empty dry tank first', mm: 'ရေမထည့်မီ အားလုံး အတူထည့်ခြင်း' },
          { en: 'SL → EC → WP', mm: 'SL → EC → WP' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Powders and granules must disperse in water before oil-based EC solvents are introduced.',
          mm: 'အမှုန့်နှင့် အခဲများကို အရင်ဖျော်ပြီးမှ EC ဆီပျော်ရည်ကို နောက်ဆုံး ထည့်ရပါသည်။',
        },
      },
      {
        id: 'm5-q2',
        type: 'scenario',
        prompt: {
          en: 'A farmer wants to alternate two different insecticide brands, both labeled IRAC Group 3A. What should you advise?',
          mm: 'တောင်သူတစ်ဦးက အမှတ်တံဆိပ်မတူသော်လည်း IRAC အုပ်စု 3A တူညီသော ပိုးသတ်ဆေးနှစ်မျိုးကို လှည့်သုံးလိုပါသည်။ မည်သို့ အကြံပြုသင့်သနည်း။',
        },
        options: [
          { en: 'Approved—different brand names prevent resistance', mm: 'ခွင့်ပြုသည်—တံဆိပ်ကွဲ၍ ဆေးယဉ်ပါးမှု မဖြစ်နိုင်ပါ' },
          { en: 'Do not rotate within the same IRAC group—choose a distinct group code (e.g., Group 28 or 4A)', mm: 'အုပ်စုတူ၍ မလှည့်သင့်ပါ—အခြား IRAC အုပ်စုနံပါတ်ကွဲသော ဆေးကို ရွေးချယ်ပါ' },
          { en: 'Tank-mix both at double rate', mm: 'နှစ်မျိုးလုံး နှစ်ဆရောဖျန်းပါ' },
          { en: 'Skip reading the label', mm: 'အညွှန်းဖတ်ရန် မလိုပါ' },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Products in the same IRAC group share the exact same target site and cause cross-resistance.',
          mm: 'IRAC အုပ်စုတူသော ဆေးများသည် ပစ်မှတ်နေရာတူညီသဖြင့် ဆေးယဉ်ပါးမှု ဖြစ်ပေါ်စေပါသည်။',
        },
      },
    ],
    examQuestions: [
      {
        id: 'm5-e1',
        type: 'mcq',
        prompt: {
          en: 'What does the formulation code "SC" stand for on a pesticide label?',
          mm: 'ပိုးသတ်ဆေးအညွှန်းပါ "SC" ဆိုသည်မှာ မည်သည့် ဖော်မြူလာကို ဆိုလိုသနည်း။',
        },
        options: [
          { en: 'Suspension Concentrate', mm: 'Suspension Concentrate (အရည်ပျစ်)' },
          { en: 'Soluble Crystal', mm: 'Soluble Crystal' },
          { en: 'Seed Coating only', mm: 'Seed Coating' },
          { en: 'Soil Conditioner', mm: 'Soil Conditioner' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'SC indicates solid active ingredient microparticles suspended stably in water.',
          mm: 'SC သည် ရေတွင် အမှုန်သေးများ မျောနေသော အရည်ပျစ်ဖော်မြူလာ ဖြစ်ပါသည်။',
        },
      },
      {
        id: 'm5-e2',
        type: 'mcq',
        prompt: {
          en: 'Which organization publishes global resistance group codes for fungicides?',
          mm: 'မှိုသတ်ဆေးများ၏ ဆေးယဉ်ပါးမှု အုပ်စုနံပါတ်များကို ထုတ်ပြန်သည့် အဖွဲ့အစည်းမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'FRAC', mm: 'FRAC' },
          { en: 'IRAC', mm: 'IRAC' },
          { en: 'HRAC', mm: 'HRAC' },
          { en: 'WMO', mm: 'WMO' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'FRAC governs fungicide MoA codes; IRAC covers insecticides; HRAC covers herbicides.',
          mm: 'မှိုသတ်ဆေးအတွက် FRAC၊ ပိုးသတ်ဆေးအတွက် IRAC၊ ပေါင်းသတ်ဆေးအတွက် HRAC ဖြစ်ပါသည်။',
        },
      },
      {
        id: 'm5-e3',
        type: 'scenario',
        prompt: {
          en: 'A crop is scheduled for harvest in 6 days. Product A has PHI = 14 days and Product B has PHI = 3 days. Which rule governs harvest timing if both were applied?',
          mm: 'ဆေး A (PHI ၁၄ ရက်) နှင့် ဆေး B (PHI ၃ ရက်) တို့ကို အတူဖျန်းထားပါက ရိတ်သိမ်းချိန်ကို မည်သည့်စည်းမျဉ်းဖြင့် သတ်မှတ်ရမည်နည်း။',
        },
        options: [
          { en: 'The longer PHI (14 days) always governs safe harvest timing', mm: 'အရှည်ဆုံး PHI (၁၄ ရက်) ကို အမြဲတမ်း လိုက်နာရမည်' },
          { en: 'The shorter PHI (3 days)', mm: 'အတိုဆုံး PHI (၃ ရက်)' },
          { en: 'Average of both (8.5 days)', mm: 'ပျမ်းမျှ ၈.၅ ရက်' },
          { en: 'Harvest immediately after rain', mm: 'မိုးရွာပြီးချက်ချင်း ရိတ်သိမ်းနိုင်သည်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Residue safety always obeys the longest applicable Pre-Harvest Interval.',
          mm: 'ဓာတ်ကြွင်းဘေးကင်းစေရန် အရှည်ဆုံး PHI ရက်ကို တိကျစွာ စောင့်ဆိုင်းရပါမည်။',
        },
      },
    ],
  },
  {
    id: 'mod-6',
    trackId: 'track-core',
    number: 6,
    code: 'MOD-06',
    title: {
      en: 'Pre-Harvest Cultivation Control for Post-Harvest Quality',
      mm: 'ရိတ်သိမ်းချိန်လွန် အရည်အသွေးအတွက် ရိတ်သိမ်းမီ စိုက်ပျိုးမှုထိန်းချုပ်ခြင်း',
    },
    description: {
      en: 'Balanced potassium/calcium nutrition, deficit irrigation withdrawal before maturity, physiological maturity indices, and residue compliance (PHI).',
      mm: 'ပိုတက်ဆီယမ်နှင့် ကယ်လ်ဆီယမ် အာဟာရမျှတမှု၊ ရင့်မှည့်မီ ရေဖြတ်ခြင်း၊ ရိတ်သိမ်းချိန် မှန်ကန်စွာ ဆုံးဖြတ်ခြင်းနှင့် ဓာတ်ကြွင်းလျှော့ချရေး။',
    },
    coverImage: '/src/assets/images/module_cultivation_1798533773120.jpg',
    estimatedHours: 4.5,
    quizPassThreshold: 70,
    examPassThreshold: 80,
    examDurationMin: 12,
    status: 'published',
    lessons: [
      {
        id: 'mod-6-l1',
        title: {
          en: '6.1 Nutrition Balance for Shelf Life & Grain Density',
          mm: '၆.၁ သိုလှောင်သက်တမ်းနှင့် အစေ့အလေးချိန်အတွက် အာဟာရမျှတမှု',
        },
        durationMin: 25,
        status: 'published',
        summary: {
          en: 'Why excessive late nitrogen softens tissue while calcium and potassium fortify cell walls.',
          mm: 'နောက်ကျ နိုက်ထရိုဂျင်များခြင်းက အသီးအရွက်ပျော့စေပြီး ကယ်လ်ဆီယမ်/ပိုတက်ဆီယမ်က ဆဲလ်နံရံ ခိုင်ခံ့စေပုံ။',
        },
        body: {
          en: 'Post-harvest quality is built in the field weeks before harvest. Excess late nitrogen promotes lush, thin-walled cells prone to bruising, lodging, and post-harvest rots. Adequate potassium (K) improves starch translocation and grain test weight, while calcium (Ca) stabilizes pectate cell walls in fruits and vegetables—extending firmness and reducing blossom-end rot.',
          mm: 'ရိတ်သိမ်းချိန်လွန် အရည်အသွေးကောင်းသည် ရိတ်သိမ်းမီ သီတင်းပတ်များကတည်းက စိုက်ခင်းထဲတွင် တည်ဆောက်ခြင်း ဖြစ်ပါသည်။ နောက်ကျ နိုက်ထရိုဂျင် များပြားခြင်းက ဆဲလ်နံရံ ပါးလွှာစေပြီး ပုပ်ဆွေးလွယ်စေပါသည်။ ပိုတက်ဆီယမ် (K) နှင့် ကယ်လ်ဆီယမ် (Ca) မျှတခြင်းက အသီးအနှံ ခိုင်မာမှုနှင့် သိုလှောင်သက်တမ်းကို တိုးမြင့်စေပါသည်။',
        },
        keyTakeaways: [
          { en: 'Avoid late excess nitrogen before harvest maturation.', mm: 'ရင့်မှည့်ခါနီးတွင် နိုက်ထရိုဂျင် အလွန်အကျွံ မကျွေးပါနှင့်။' },
          { en: 'Potassium boosts grain density; calcium strengthens fruit cell walls.', mm: 'K က အစေ့အလေးချိန်တိုးစေပြီး Ca က အသီးခိုင်မာမှု မြင့်တက်စေသည်။' },
        ],
      },
      {
        id: 'mod-6-l2',
        title: {
          en: '6.2 Pre-Harvest Irrigation Withdrawal & Maturity Indices',
          mm: '၆.၂ ရိတ်သိမ်းမီ ရေဖြတ်ခြင်းနှင့် ရင့်မှည့်မှု အညွှန်းကိန်းများ',
        },
        durationMin: 25,
        status: 'published',
        summary: {
          en: 'Timing final drainage 10–14 days pre-harvest in rice and reading physiological maturity accurately.',
          mm: 'စပါးရိတ်သိမ်းမီ ၁၀–၁၄ ရက်အလိုတွင် ရေဖြတ်ခြင်းနှင့် အစေ့ရင့်မှည့်မှု အမှန်တကယ် တိုင်းတာနည်း။',
        },
        body: {
          en: 'Draining paddy fields 10–14 days before harvest promotes uniform grain ripening, prevents soil compaction during mechanical harvesting, and reduces kernel mud contamination. Optimal harvest occurs when 80–85% of spikelets turn straw-colored and grain moisture ranges from 20–24%—too early increases green chalky grains; too late triggers shattering and sun-checking cracks.',
          mm: 'စပါးရိတ်သိမ်းမီ ၁၀–၁၄ ရက်အလိုတွင် ရေထုတ်ပေးခြင်းဖြင့် အနှံများ ညီညာစွာ ရင့်မှည့်စေပြီး စက်ရိတ်သိမ်းရာတွင် မြေပျော့မှုနှင့် ရွှံ့ပေမှုကို ကာကွယ်နိုင်ပါသည်။ အနှံ ၈၀–၈၅% ရွှေဝါရောင်သန်းချိန် (အစိုဓာတ် ၂၀–၂၄%) တွင် ရိတ်သိမ်းခြင်းက ဆန်အရည်အသွေး အကောင်းဆုံး ဖြစ်ပါသည်။',
        },
        keyTakeaways: [
          { en: 'Drain paddy 10–14 days before expected harvest date.', mm: 'ရိတ်သိမ်းမီ ၁၀–၁၄ ရက်အလို ရေထုတ်ပါ။' },
          { en: 'Harvest rice at 80–85% golden spikelets (20–24% MC).', mm: 'အနှံ ၈၀–၈၅% ရွှေဝါရောင်သန်းချိန် ရိတ်သိမ်းပါ။' },
        ],
      },
    ],
    references: [
      { id: 'r6-1', source: 'IRRI', title: 'Optimum Harvest Timing & Field Drainage for Head-Rice Yield', year: '2024', url: 'https://www.knowledgebank.irri.org' },
      { id: 'r6-2', source: 'FAO', title: 'Pre-Harvest Factors Affecting Post-Harvest Quality & Food Safety', year: '2023', url: 'https://www.fao.org' },
    ],
    quizQuestions: [
      {
        id: 'm6-q1',
        type: 'mcq',
        prompt: {
          en: 'When should paddy fields typically be drained prior to mechanical harvest?',
          mm: 'စပါးရိတ်သိမ်းခြွေလှေ့စက် မဝင်မီ ပုံမှန်အားဖြင့် မည်မျှအလိုတွင် ရေထုတ်သင့်သနည်း။',
        },
        options: [
          { en: '10–14 days before harvest', mm: 'ရိတ်သိမ်းမီ ၁၀–၁၄ ရက်အလို' },
          { en: 'The exact morning of harvest', mm: 'ရိတ်သိမ်းမည့် နံနက်ခင်းမှသာ' },
          { en: '45 days before flowering', mm: 'ပန်းမပွင့်မီ ၄၅ ရက်အလို' },
          { en: 'Never drain fields', mm: 'ရေလုံးဝ မထုတ်ရပါ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Draining 10–14 days before harvest ensures even ripening and firm ground for harvesting machinery.',
          mm: '၁၀–၁၄ ရက်အလို ရေဖြတ်ခြင်းက ညီညာစွာ ရင့်မှည့်စေပြီး မြေမာကျောစေပါသည်။',
        },
      },
      {
        id: 'm6-q2',
        type: 'mcq',
        prompt: {
          en: 'Which nutrient directly stabilizes fruit cell walls and reduces post-harvest softening?',
          mm: 'အသီးဆဲလ်နံရံများကို ခိုင်ခံ့စေပြီး ရိတ်သိမ်းပြီး ပျော့ပျက်ခြင်းကို လျှော့ချပေးသော အာဟာရမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Calcium (Ca)', mm: 'ကယ်လ်ဆီယမ် (Ca)' },
          { en: 'Excess late Nitrogen (N)', mm: 'နောက်ကျ နိုက်ထရိုဂျင် (N) အလွန်အကျွံ' },
          { en: 'Sodium chloride', mm: 'ဆိုဒီယမ် ကလိုရိုက်' },
          { en: 'None of the above', mm: 'အထက်ပါတစ်ခုမျှမဟုတ်ပါ' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Calcium pectate cross-links plant cell walls for better firmness and shelf life.',
          mm: 'ကယ်လ်ဆီယမ်သည် အပင်ဆဲလ်နံရံများကို ခိုင်မာတောင့်တင်းစေပါသည်။',
        },
      },
    ],
    examQuestions: [
      {
        id: 'm6-e1',
        type: 'scenario',
        prompt: {
          en: 'A rice plot is left standing unharvested until 98% dry in the field during hot afternoons. What milling defect rises sharply?',
          mm: 'စပါးကို နေပူပြင်းချိန်အထိ စိုက်ခင်းထဲတွင် ၉၈% ခြောက်သွေ့သည်အထိ ထားပြီးမှ ရိတ်သိမ်းပါက မည်သည့်ချို့ယွင်းချက် ဖြစ်ပေါ်နိုင်သနည်း။',
        },
        options: [
          { en: 'Sun-checking hairline cracks causing high broken-rice percentages and shattering loss', mm: 'နေလောင်အက်ကြောင်းများ ဖြစ်ပေါ်၍ ဆန်ကျိုးနှုန်းမြင့်ပြီး စပါးကြွေကျဆုံးရှုံးမှု များမည်' },
          { en: 'Higher moisture content above 30%', mm: 'အစိုဓာတ် ၃၀% အထက် တက်လာမည်' },
          { en: 'Zero post-harvest breakage', mm: 'ဆန်ကျိုးလုံးဝမရှိပါ' },
          { en: 'Double grain aroma', mm: 'ဆန်ရနံ့ နှစ်ဆတိုးမည်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Alternating day heat and night dew causes internal cracks (sun-checking) in over-mature standing paddy.',
          mm: 'နေ့အပူနှင့် ညနှင်းကြောင့် အစေ့များ အက်ကွဲကာ ဆန်ကျိုးနှုန်း မြင့်တက်စေပါသည်။',
        },
      },
      {
        id: 'm6-e2',
        type: 'mcq',
        prompt: {
          en: 'What is the ideal visual harvest maturity indicator for paddy rice?',
          mm: 'စပါးရိတ်သိမ်းရန် အကောင်းဆုံး ရင့်မှည့်မှု အညွှန်းကိန်းမှာ အဘယ်နည်း။',
        },
        options: [
          { en: '80–85% golden straw-colored spikelets (20–24% MC)', mm: 'အနှံ ၈၀–၈၅% ရွှေဝါရောင်သန်းချိန် (အစိုဓာတ် ၂၀–၂၄%)' },
          { en: '30% green spikelets', mm: '၃၀% အစိမ်းရောင်သန်းချိန်' },
          { en: '100% brown brittle stems', mm: '၁၀၀% ခြောက်သွေ့ကြွပ်ဆတ်ချိန်' },
          { en: 'Flowering initiation', mm: 'ပန်းစပွင့်ချိန်' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Harvesting at 80–85% golden spikelets maximizes both field yield and head-rice recovery.',
          mm: '၈၀–၈၅% ရင့်မှည့်ချိန်တွင် ရိတ်သိမ်းခြင်းက အထွက်နှုန်းနှင့် ဆန်အရည်အသွေး အကောင်းဆုံး ရရှိစေပါသည်။',
        },
      },
      {
        id: 'm6-e3',
        type: 'mcq',
        prompt: {
          en: 'Which nutrient imbalance most increases susceptibility to bruising and post-harvest rots?',
          mm: 'ရိတ်သိမ်းပြီး အသီးအရွက် ပွန်းပဲ့ပုပ်ဆွေးလွယ်မှုကို အများဆုံးဖြစ်စေသော အာဟာရမမျှတမှုမှာ အဘယ်နည်း။',
        },
        options: [
          { en: 'Excessive late-season Nitrogen (N) with low Calcium/Potassium', mm: 'နောက်ကျ နိုက်ထရိုဂျင် (N) များပြားပြီး ကယ်လ်ဆီယမ်/ပိုတက်ဆီယမ် နည်းပါးခြင်း' },
          { en: 'Balanced NPK + Calcium', mm: 'မျှတသော NPK နှင့် ကယ်လ်ဆီယမ်' },
          { en: 'Optimal zinc availability', mm: 'ဇင့်ဓာတ် လုံလောက်မှု' },
          { en: 'Adequate organic matter', mm: 'သဘာဝမြေဆွေး လုံလောက်မှု' },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Excess late N creates watery, thin-walled tissues vulnerable to mechanical damage and pathogens.',
          mm: 'နိုက်ထရိုဂျင် များလွန်းပါက ဆဲလ်နံရံပါးလွှာပြီး အလွယ်တကူ ပျက်စီးပုပ်ဆွေးတတ်ပါသည်။',
        },
      },
    ],
  },
];

export const ACTIVE_INGREDIENTS: ActiveIngredient[] = [
  {
    id: 'ai-azoxystrobin',
    name: 'Azoxystrobin',
    nameMm: 'အဇိုဇီစထရိုဘင်',
    category: 'Fungicide',
    system: 'FRAC',
    groupCode: '11',
    modeOfAction: { en: 'QoI Strobilurin (respiration inhibitor)', mm: 'QoI အုပ်စု (မှိုအသက်ရှူမှု ဟန့်တား)' },
    formulations: ['SC', 'WG'],
    resistanceRisk: 'High',
    targetPests: { en: 'Rice blast, brown spot, downy mildew', mm: 'စပါးဂုတ်ကျိုး၊ အညိုကွက်၊ ဒေါင်းနီးမှို' },
    phiDays: 14,
    phCompatibility: 'Neutral',
  },
  {
    id: 'ai-trifloxystrobin',
    name: 'Trifloxystrobin',
    nameMm: 'ထရိုင်ဖလိုဇီစထရိုဘင်',
    category: 'Fungicide',
    system: 'FRAC',
    groupCode: '11',
    modeOfAction: { en: 'QoI Strobilurin (respiration inhibitor)', mm: 'QoI အုပ်စု (မှိုအသက်ရှူမှု ဟန့်တား)' },
    formulations: ['WG', 'SC'],
    resistanceRisk: 'High',
    targetPests: { en: 'Powdery mildew, blast, leaf spot', mm: 'ဖားဥမှို၊ စပါးဂုတ်ကျိုး၊ ရွက်ကွက်' },
    phiDays: 14,
    phCompatibility: 'Neutral',
  },
  {
    id: 'ai-tebuconazole',
    name: 'Tebuconazole',
    nameMm: 'တီဘူကိုနာဇိုး',
    category: 'Fungicide',
    system: 'FRAC',
    groupCode: '3',
    modeOfAction: { en: 'DMI Triazole (sterol biosynthesis inhibitor)', mm: 'DMI ထရိုင်ယာဇိုး (ဆဲလ်အမြှေးပါးဖွဲ့စည်းမှု ဟန့်တား)' },
    formulations: ['EC', 'SC', 'WG'],
    resistanceRisk: 'Medium',
    targetPests: { en: 'Sheath blight, rust, brown spot', mm: 'ရွက်ဖုံးခြောက်၊ သံချေးမှို၊ အညိုကွက်' },
    phiDays: 21,
    phCompatibility: 'Acidic-Neutral',
  },
  {
    id: 'ai-mancozeb',
    name: 'Mancozeb',
    nameMm: 'မန်ကိုဇက်',
    category: 'Fungicide',
    system: 'FRAC',
    groupCode: 'M03',
    modeOfAction: { en: 'Multi-site contact protectant', mm: 'ပစ်မှတ်များစွာ ထိသေကာကွယ်မှိုသတ်ဆေး' },
    formulations: ['WP', 'WG'],
    resistanceRisk: 'Low',
    targetPests: { en: 'Late blight, downy mildew, leaf spots', mm: 'လောင်မီးမှို၊ ဒေါင်းနီးမှို၊ ရွက်ကွက်' },
    phiDays: 7,
    phCompatibility: 'Neutral',
  },
  {
    id: 'ai-lambda',
    name: 'Lambda-Cyhalothrin',
    nameMm: 'လမ်ဘဒါ-ဆိုင်ဟာလိုသရင်',
    category: 'Insecticide',
    system: 'IRAC',
    groupCode: '3A',
    modeOfAction: { en: 'Sodium channel modulator (Pyrethroid)', mm: 'ဆိုဒီယမ်လမ်းကြောင်း ထိန်းညှိ (ပိုင်ရီသရွိုက်)' },
    formulations: ['EC', 'SC'],
    resistanceRisk: 'High',
    targetPests: { en: 'Armyworm, pod borer, leaf folder', mm: 'ငမြှောင်တောင်၊ သီးလုံးဖောက်ပိုး၊ ရွက်လိပ်ပိုး' },
    phiDays: 7,
    phCompatibility: 'Alkaline-Sensitive',
  },
  {
    id: 'ai-deltamethrin',
    name: 'Deltamethrin',
    nameMm: 'ဒယ်လ်တာမက်သရင်',
    category: 'Insecticide',
    system: 'IRAC',
    groupCode: '3A',
    modeOfAction: { en: 'Sodium channel modulator (Pyrethroid)', mm: 'ဆိုဒီယမ်လမ်းကြောင်း ထိန်းညှိ (ပိုင်ရီသရွိုက်)' },
    formulations: ['EC', 'SC'],
    resistanceRisk: 'High',
    targetPests: { en: 'Bollworm, aphids, thrips', mm: 'သီးလုံးဖောက်ပိုး၊ ပျပိုး၊ လှေးပိုး' },
    phiDays: 7,
    phCompatibility: 'Alkaline-Sensitive',
  },
  {
    id: 'ai-chlorantraniliprole',
    name: 'Chlorantraniliprole',
    nameMm: 'ကလိုရန်ထရာနီလီပရိုး',
    category: 'Insecticide',
    system: 'IRAC',
    groupCode: '28',
    modeOfAction: { en: 'Ryanodine receptor modulator (Diamide)', mm: 'ကြွက်သားကယ်လ်ဆီယမ် ထိန်းညှိ (ဒိုင်ယာမိုက်)' },
    formulations: ['SC', 'WG'],
    resistanceRisk: 'Medium',
    targetPests: { en: 'Stem borer, fall armyworm, pod borer', mm: 'ဆစ်ပိုး၊ ဖောငမြှောင်တောင်၊ သီးလုံးဖောက်ပိုး' },
    phiDays: 14,
    phCompatibility: 'Neutral',
  },
  {
    id: 'ai-imidacloprid',
    name: 'Imidacloprid',
    nameMm: 'အီမီဒါကလိုပရစ်',
    category: 'Insecticide',
    system: 'IRAC',
    groupCode: '4A',
    modeOfAction: { en: 'nAChR competitive modulator (Neonicotinoid)', mm: 'အာရုံကြောလှုံ့ဆော်မှု ပိတ်ဆို့ (နီယိုနီကိုတီနွိုက်)' },
    formulations: ['SL', 'SC', 'WP'],
    resistanceRisk: 'High',
    targetPests: { en: 'Brown planthopper, whitefly, aphids', mm: 'ဖြုတ်ညို၊ ယင်ဖြူ၊ ပျပိုး' },
    phiDays: 14,
    phCompatibility: 'Neutral',
  },
  {
    id: 'ai-glyphosate',
    name: 'Glyphosate',
    nameMm: 'ဂလိုင်ဖိုဆိတ်',
    category: 'Herbicide',
    system: 'HRAC',
    groupCode: '9',
    modeOfAction: { en: 'EPSP synthase inhibitor', mm: 'EPSP အင်ဇိုင်း ဟန့်တား (ပေါင်းသတ်ဆေး)' },
    formulations: ['SL'],
    resistanceRisk: 'Medium',
    targetPests: { en: 'Non-selective perennial & annual weeds', mm: 'နှစ်ရှည်နှင့် ရာသီပေါင်းမြက်များ' },
    phiDays: 7,
    phCompatibility: 'Acidic-Neutral',
  },
];

export const INITIAL_USERS: User[] = [];

export const INITIAL_CERTIFICATES: Certificate[] = [];

export const INITIAL_THESES: Thesis[] = [];

export const INITIAL_STATE: AppState = {
  language: 'en',
  authReady: false,
  loading: true,
  dbInitialized: false,
  syncError: null,
  siteSettings: INITIAL_SITE_SETTINGS,
  tracks: [],
  curriculum: [],
  users: [],
  currentUserId: null,
  progress: {},
  certificates: [],
  theses: [],
};
