import type { ActiveIngredient, BiText } from './types';

export type CropDiseaseModel =
  | 'rice_brown_spot'
  | 'rice_blast'
  | 'legume_powdery_mildew'
  | 'legume_downy_mildew';

export interface DiseaseModelProfile {
  id: CropDiseaseModel;
  name: BiText;
  pathogen: string;
  optimalTemp: [number, number];
  minHumidity: number;
  minWetHours: number;
  baseTempGdd: number;
}

export const DISEASE_PROFILES: DiseaseModelProfile[] = [
  {
    id: 'rice_brown_spot',
    name: { en: 'Rice Brown Spot', mm: 'စပါး အညိုကွက်ရောဂါ (Brown Spot)' },
    pathogen: 'Bipolaris oryzae',
    optimalTemp: [25, 30],
    minHumidity: 80,
    minWetHours: 6,
    baseTempGdd: 10,
  },
  {
    id: 'rice_blast',
    name: { en: 'Rice Leaf & Neck Blast', mm: 'စပါး ဂုတ်ကျိုး / ရွက်ခြောက်ရောဂါ (Blast)' },
    pathogen: 'Magnaporthe oryzae',
    optimalTemp: [20, 28],
    minHumidity: 88,
    minWetHours: 8,
    baseTempGdd: 10,
  },
  {
    id: 'legume_powdery_mildew',
    name: { en: 'Legume Powdery Mildew', mm: 'ပဲမျိုးစုံ ဖားဥမှိုရောဂါ (Powdery Mildew)' },
    pathogen: 'Erysiphe polygoni',
    optimalTemp: [18, 26],
    minHumidity: 55,
    minWetHours: 2,
    baseTempGdd: 8,
  },
  {
    id: 'legume_downy_mildew',
    name: { en: 'Legume Downy Mildew', mm: 'ပဲမျိုးစုံ ဒေါင်းနီးမှိုရောဂါ (Downy Mildew)' },
    pathogen: 'Peronospora manshurica',
    optimalTemp: [18, 24],
    minHumidity: 85,
    minWetHours: 7,
    baseTempGdd: 8,
  },
];

export interface DiseaseRiskInput {
  model: CropDiseaseModel;
  tempC: number;
  humidityPct: number;
  leafWetnessHrs: number;
  rainfallMm: number;
}

export interface DiseaseRiskResult {
  score: number; // 0..100
  level: 'Low' | 'Moderate' | 'High' | 'Critical';
  levelMm: string;
  dailyGdd: number;
  sporeIndex: number;
  recommendation: BiText;
  tempFactor: number;
  humidityFactor: number;
  wetnessFactor: number;
}

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, n));
}

export function calculateDiseaseRisk(input: DiseaseRiskInput): DiseaseRiskResult {
  const profile = DISEASE_PROFILES.find((p) => p.id === input.model) || DISEASE_PROFILES[0];
  const [optMin, optMax] = profile.optimalTemp;

  // Temperature suitability (triangular plateau)
  let tempFactor = 0;
  if (input.tempC >= optMin && input.tempC <= optMax) {
    tempFactor = 1.0;
  } else if (input.tempC < optMin) {
    tempFactor = clamp(((input.tempC - (optMin - 10)) / 10) * 100) / 100;
  } else {
    tempFactor = clamp((((optMax + 10) - input.tempC) / 10) * 100) / 100;
  }

  // Humidity suitability (powdery mildew favors moderate RH, hates heavy washing rain)
  let humidityFactor = 0;
  let rainModifier = 0;
  if (input.model === 'legume_powdery_mildew') {
    if (input.humidityPct >= 55 && input.humidityPct <= 82) {
      humidityFactor = 0.95;
    } else if (input.humidityPct > 82) {
      humidityFactor = 0.65;
    } else {
      humidityFactor = clamp(((input.humidityPct - 30) / 25) * 100) / 100;
    }
    rainModifier = input.rainfallMm > 15 ? -0.18 : input.rainfallMm > 5 ? -0.08 : 0.05;
  } else {
    humidityFactor = clamp(((input.humidityPct - (profile.minHumidity - 25)) / 30) * 100) / 100;
    rainModifier = input.rainfallMm > 10 ? 0.14 : input.rainfallMm > 2 ? 0.07 : 0;
  }

  // Leaf wetness duration
  const wetnessFactor = clamp((input.leafWetnessHrs / Math.max(profile.minWetHours + 2, 4)) * 100) / 100;

  // Weighted composite risk score
  const rawScore = (tempFactor * 0.34 + humidityFactor * 0.36 + wetnessFactor * 0.30 + rainModifier) * 100;
  const score = Math.round(clamp(rawScore, 4, 99));
  const sporeIndex = Number(((tempFactor * humidityFactor * 0.7 + wetnessFactor * 0.3) * 10).toFixed(1));
  const dailyGdd = Math.max(0, Number((input.tempC - profile.baseTempGdd).toFixed(1)));

  let level: DiseaseRiskResult['level'] = 'Low';
  let levelMm = 'နိမ့်';
  let recommendation: BiText = {
    en: 'Continue weekly field scouting. Maintain balanced NPK nutrition and canopy airflow to keep pathogen pressure low.',
    mm: 'အပတ်စဉ် စိုက်ခင်းစစ်ဆေးခြင်း ဆက်လက်လုပ်ဆောင်ပါ။ အာဟာရမျှတအောင်ကျွေးပြီး လေဝင်လေထွက်ကောင်းမွန်စေရန် ထိန်းသိမ်းပါ။',
  };

  if (score >= 80) {
    level = 'Critical';
    levelMm = 'အလွန်မြင့်မား (အရေးပေါ်)';
    recommendation = {
      en: 'High outbreak alert. Scout immediately for early lesions, pause excess nitrogen top-dressing, and apply a registered protectant fungicide following FRAC rotation.',
      mm: 'ရောဂါဖြစ်ပွားနိုင်ခြေ အလွန်မြင့်မားပါသည်။ ကနဦးရောဂါလက္ခဏာများ ချက်ချင်းစစ်ဆေးပါ၊ နိုက်ထရိုဂျင်မြေသြဇာ ထပ်ကျွေးခြင်း ရပ်ဆိုင်းပြီး FRAC အုပ်စုလှည့်၍ မှတ်ပုံတင်ထားသော မှိုသတ်ဆေးကို စံနှုန်းအတိုင်း ပက်ဖျန်းပါ။',
    };
  } else if (score >= 60) {
    level = 'High';
    levelMm = 'မြင့်မား';
    recommendation = {
      en: 'Favorable infection window active. Increase scouting frequency to every 48 hours and prepare preventive IPM or biological controls before spores multiply.',
      mm: 'ရောဂါပိုး ပေါက်ပွားရန် အခြေအနေကောင်းမွန်နေပါသည်။ ၄၈ နာရီခြားတစ်ကြိမ် စစ်ဆေးပြီး ကာကွယ်ရေး IPM သို့မဟုတ် ဇီဝထိန်းချုပ်ရေး အစီအမံများ ပြင်ဆင်ပါ။',
    };
  } else if (score >= 35) {
    level = 'Moderate';
    levelMm = 'အလယ်အလတ်';
    recommendation = {
      en: 'Monitor microclimate changes closely. Avoid late-evening overhead irrigation to shorten overnight leaf wetness duration.',
      mm: 'စိုက်ခင်းတွင်း ရာသီဥတုပြောင်းလဲမှုကို သတိထားစောင့်ကြည့်ပါ။ အရွက်ပေါ် ရေစက်ကျန်ချိန် မရှည်စေရန် ညနေပိုင်း အပေါ်မှ ရေဖြန်းခြင်းကို ရှောင်ကြဉ်ပါ။',
    };
  }

  return {
    score,
    level,
    levelMm,
    dailyGdd,
    sporeIndex,
    recommendation,
    tempFactor: Math.round(tempFactor * 100),
    humidityFactor: Math.round(humidityFactor * 100),
    wetnessFactor: Math.round(wetnessFactor * 100),
  };
}

export interface TankMixCheckResult {
  compatible: boolean;
  sameSystem: boolean;
  sameMoaGroup: boolean;
  resistanceRisk: 'Low' | 'Moderate' | 'High' | 'Critical';
  mixingOrder: string[];
  warnings: BiText[];
  rotationAdvice: BiText;
  summaryTitle: BiText;
}

const MIX_PRIORITY: Record<ActiveIngredient['formulations'][number], number> = {
  WP: 1,
  WG: 2,
  SC: 3,
  SL: 4,
  EC: 5,
};

export function checkTankMixAndRotation(
  a: ActiveIngredient,
  b: ActiveIngredient,
  formA: ActiveIngredient['formulations'][number],
  formB: ActiveIngredient['formulations'][number]
): TankMixCheckResult {
  const warnings: BiText[] = [];
  const sameProduct = a.id === b.id;
  const sameSystem = a.system === b.system;
  const sameMoaGroup = sameSystem && a.groupCode === b.groupCode;

  let resistanceRisk: TankMixCheckResult['resistanceRisk'] = 'Low';

  if (sameProduct) {
    resistanceRisk = 'Critical';
    warnings.push({
      en: `Duplicate active ingredient (${a.name}). Mixing identical products wastes input cost and accelerates target-site resistance.`,
      mm: `ဆေးအာနိသင်တူ (${a.nameMm}) ကို ထပ်တူရောစပ်မိနေပါသည်။ ကုန်ကျစရိတ်ပိုမိုပြီး ဆေးယဉ်ပါးမှုကို လျင်မြန်စွာ ဖြစ်ပေါ်စေပါသည်။`,
    });
  } else if (sameMoaGroup) {
    resistanceRisk = 'Critical';
    warnings.push({
      en: `Shared ${a.system} Group ${a.groupCode}. Never tank-mix or apply consecutively—both bind the exact same target site.`,
      mm: `${a.system} အုပ်စု (${a.groupCode}) တူညီနေပါသည်။ လုံးဝ ရောစပ်ခြင်း သို့မဟုတ် ဆက်တိုက်ဖျန်းခြင်း မပြုပါနှင့်—ပစ်မှတ်နေရာတူညီ၍ ဆေးယဉ်ပါးမှု ဖြစ်ပေါ်နိုင်ပါသည်။`,
    });
  } else if (sameSystem && (a.resistanceRisk === 'High' || b.resistanceRisk === 'High')) {
    resistanceRisk = 'Moderate';
    warnings.push({
      en: `One partner carries high intrinsic resistance risk (${a.resistanceRisk === 'High' ? a.name : b.name}). Restrict seasonal sprays to maximum 2 applications and confirm label compatibility.`,
      mm: `ဆေးတစ်မျိုးတွင် ဆေးယဉ်ပါးမှု အန္တရာယ် မြင့်မားပါသည်။ တစ်ရာသီလျှင် အများဆုံး ၂ ကြိမ်သာ သုံးစွဲပြီး အညွှန်းပါ လိုက်ဖက်ညီမှုကို စစ်ဆေးပါ။`,
    });
  }

  if (a.phCompatibility === 'Alkaline-Sensitive' || b.phCompatibility === 'Alkaline-Sensitive') {
    warnings.push({
      en: 'Spray water pH caution: Keep tank water between pH 5.5 and 6.8 to prevent alkaline hydrolysis.',
      mm: 'ရေ၏ pH သတိပြုရန်: ဆေးအာနိသင် မပျက်စီးစေရန် ဖျော်စပ်ရေကို pH 5.5 မှ 6.8 အတွင်း ထားရှိပါ။',
    });
  }

  if ((formA === 'EC' && formB === 'WP') || (formA === 'WP' && formB === 'EC')) {
    warnings.push({
      en: 'Physical compatibility check required: Always perform a 1-liter jar test before mixing EC and WP formulations to detect flocculation or oil separation.',
      mm: 'ရုပ်ပိုင်းဆိုင်ရာ လိုက်ဖက်ညီမှု စစ်ဆေးရန်: EC နှင့် WP ဖော်မြူလာများကို မရောစပ်မီ ၁ လီတာ ပုလင်းဖြင့် Jar Test အမြဲပြုလုပ်ပါ။',
    });
  }

  const maxPhi = Math.max(a.phiDays, b.phiDays);
  warnings.push({
    en: `Governing Pre-Harvest Interval (PHI): Wait at least ${maxPhi} days after application before harvest.`,
    mm: `လိုက်နာရမည့် ရိတ်သိမ်းမီ စောင့်ဆိုင်းရမည့်ကာလ (PHI): ဆေးဖျန်းပြီးနောက် အနည်းဆုံး ${maxPhi} ရက် စောင့်ဆိုင်းပြီးမှ ရိတ်သိမ်းပါ။`,
  });

  const orderItems = [
    { label: `${a.name} (${formA})`, p: MIX_PRIORITY[formA] },
    { label: `${b.name} (${formB})`, p: MIX_PRIORITY[formB] },
  ].sort((x, y) => x.p - y.p);

  const mixingOrder = [
    'Fill tank 50% with clean water',
    ...orderItems.map((i) => `Add ${i.label} while agitating`),
    'Top up to 100% volume & agitate 3 min',
  ];

  const compatible = !sameProduct && !sameMoaGroup;
  const summaryTitle: BiText = compatible
    ? sameSystem
      ? {
          en: 'Distinct MoA Groups — Eligible for Rotation / Jar-Tested Mix',
          mm: 'MoA အုပ်စု ကွဲပြားပါသည် — လှည့်လည်သုံးစွဲ / Jar Test ဖြင့် ရောစပ်နိုင်ပါသည်',
        }
      : {
          en: 'Cross-Category Combination — Perform Jar Test First',
          mm: 'ဆေးအမျိုးအစား ကွဲပြားပါသည် — မဖျန်းမီ Jar Test စစ်ဆေးပါ',
        }
    : {
        en: 'Do Not Tank-Mix or Apply Consecutively',
        mm: 'ရောစပ်ခြင်း သို့မဟုတ် ဆက်တိုက်ဖျန်းခြင်း လုံးဝ မပြုလုပ်ပါနှင့်',
      };

  const rotationAdvice: BiText = compatible
    ? {
        en: `Rotate across ${a.system} Group ${a.groupCode} and ${b.system} Group ${b.groupCode} between pest/pathogen generations to preserve long-term field efficacy.`,
        mm: `ရေရှည် ထိရောက်မှု ထိန်းသိမ်းရန် ပိုးမွှား/ရောဂါ မျိုးဆက်တစ်ခုခြားတိုင်း ${a.system} အုပ်စု ${a.groupCode} နှင့် ${b.system} အုပ်စု ${b.groupCode} တို့ကို လှည့်လည် အသုံးပြုပါ။`,
      }
    : {
        en: `Replace one partner with an active ingredient outside ${a.system} Group ${a.groupCode} (for example, a different target-site group or multi-site protectant).`,
        mm: `ဆေးတစ်မျိုးကို ${a.system} အုပ်စု ${a.groupCode} ပြင်ပရှိ အခြား MoA အုပ်စုဝင် ဆေးဖြင့် အစားထိုးအသုံးပြုပါ။`,
      };

  return {
    compatible,
    sameSystem,
    sameMoaGroup,
    resistanceRisk,
    mixingOrder,
    warnings,
    rotationAdvice,
    summaryTitle,
  };
}
