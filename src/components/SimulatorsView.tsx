import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, CloudRain, FlaskConical, RotateCcw, ShieldAlert, Thermometer } from 'lucide-react';
import {
  calculateDiseaseRisk,
  checkTankMixAndRotation,
  DISEASE_PROFILES,
  type CropDiseaseModel,
} from '../core/simulators';
import { ACTIVE_INGREDIENTS } from '../core/seedData';
import type { ActiveIngredient, Language } from '../core/types';

interface SimulatorsViewProps {
  language: Language;
  initialTab?: 'disease-risk' | 'tank-mix';
}

export function SimulatorsView({ language, initialTab = 'disease-risk' }: SimulatorsViewProps) {
  const [activeTab, setActiveTab] = useState<'disease-risk' | 'tank-mix'>(initialTab);
  const isMm = language === 'mm';

  // Disease Risk state (Modules 3 & 4)
  const [cropModel, setCropModel] = useState<CropDiseaseModel>('rice_blast');
  const [tempC, setTempC] = useState(24);
  const [humidityPct, setHumidityPct] = useState(88);
  const [leafWetnessHrs, setLeafWetnessHrs] = useState(9);
  const [rainfallMm, setRainfallMm] = useState(8);

  const selectedProfile = DISEASE_PROFILES.find((p) => p.id === cropModel) || DISEASE_PROFILES[0];
  const risk = useMemo(
    () =>
      calculateDiseaseRisk({
        model: cropModel,
        tempC,
        humidityPct,
        leafWetnessHrs,
        rainfallMm,
      }),
    [cropModel, tempC, humidityPct, leafWetnessHrs, rainfallMm]
  );

  // Compute SVG outbreak curve across RH 30% -> 100% for current temp/wetness
  const curvePoints = useMemo(() => {
    const pts: Array<{ rh: number; score: number }> = [];
    for (let rh = 30; rh <= 100; rh += 5) {
      const r = calculateDiseaseRisk({
        model: cropModel,
        tempC,
        humidityPct: rh,
        leafWetnessHrs,
        rainfallMm,
      });
      pts.push({ rh, score: r.score });
    }
    return pts;
  }, [cropModel, tempC, leafWetnessHrs, rainfallMm]);

  // Tank-Mix & Rotation state (Module 5)
  const [prodAId, setProdAId] = useState(ACTIVE_INGREDIENTS[0].id);
  const [prodBId, setProdBId] = useState(ACTIVE_INGREDIENTS[1].id);
  const prodA = ACTIVE_INGREDIENTS.find((a) => a.id === prodAId) || ACTIVE_INGREDIENTS[0];
  const prodB = ACTIVE_INGREDIENTS.find((a) => a.id === prodBId) || ACTIVE_INGREDIENTS[1];
  const [formA, setFormA] = useState<ActiveIngredient['formulations'][number]>(prodA.formulations[0]);
  const [formB, setFormB] = useState<ActiveIngredient['formulations'][number]>(prodB.formulations[0]);

  const handleSelectA = (id: string) => {
    setProdAId(id);
    const next = ACTIVE_INGREDIENTS.find((a) => a.id === id);
    if (next) setFormA(next.formulations[0]);
  };

  const handleSelectB = (id: string) => {
    setProdBId(id);
    const next = ACTIVE_INGREDIENTS.find((a) => a.id === id);
    if (next) setFormB(next.formulations[0]);
  };

  const mixResult = useMemo(
    () => checkTankMixAndRotation(prodA, prodB, formA, formB),
    [prodA, prodB, formA, formB]
  );

  // Risk color + explicit icon/text pairing (never hue-only)
  const riskTone =
    risk.level === 'Critical'
      ? { text: 'text-[#B91C1C]', bar: '#B91C1C', bg: 'bg-[#FEF2F2]', border: 'border-[#FECACA]' }
      : risk.level === 'High'
      ? { text: 'text-[#B45309]', bar: '#D97706', bg: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]' }
      : risk.level === 'Moderate'
      ? { text: 'text-[#87651F]', bar: '#C29638', bg: 'bg-[#FCF8EE]', border: 'border-[#EAD8AC]' }
      : { text: 'text-[#1B4634]', bar: '#2F7558', bg: 'bg-[#F2F6F4]', border: 'border-[#D1E3DA]' };

  // Build SVG polyline path for Disease Risk curve (viewBox 560 x 210)
  const plotLeft = 48;
  const plotRight = 536;
  const plotTop = 20;
  const plotBottom = 172;
  const mapX = (rh: number) => plotLeft + ((rh - 30) / 70) * (plotRight - plotLeft);
  const mapY = (score: number) => plotBottom - (score / 100) * (plotBottom - plotTop);
  const polyline = curvePoints.map((p) => `${mapX(p.rh).toFixed(1)},${mapY(p.score).toFixed(1)}`).join(' ');
  const activeX = mapX(humidityPct);
  const activeY = mapY(risk.score);

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#5C4C3D]">
            {isMm ? 'သင်ခန်းစာ ၃၊ ၄ နှင့် ၅ · လက်တွေ့စမ်းသပ်ခန်း' : 'Modules 3, 4 & 5 · Interactive Field Calculators'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#143326] text-balance sm:text-4xl">
            {isMm ? 'ရာသီဥတုနှင့် ဆေးလှည့်လည်မှု စမ်းသပ်စက်များ' : 'Agronomy Decision Simulators'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5C4C3D]">
            {isMm
              ? 'အပူချိန်၊ စိုထိုင်းဆနှင့် အရွက်ပေါ်ရေစက်ကျန်ချိန်များကို ချိန်ညှိ၍ မှိုရောဂါအန္တရာယ် တွက်ချက်နိုင်ပြီး IRAC/FRAC အုပ်စုတူညီမှုကို စစ်ဆေးနိုင်ပါသည်။'
              : 'Model weather-driven fungal outbreak thresholds and verify pesticide Mode of Action (MoA) group rotation before field spraying.'}
          </p>
        </div>

        {/* Interactive segmented control */}
        <div className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#F1EDE7] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('disease-risk')}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'disease-risk'
                ? 'bg-[#FFFFFF] text-[#143326] shadow-xs'
                : 'text-[#5C4C3D] hover:text-[#143326]'
            }`}
          >
            <CloudRain className="h-3.5 w-3.5" />
            <span>{isMm ? 'ရောဂါအန္တရာယ် တွက်စက်' : 'Disease Risk'}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tank-mix')}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'tank-mix'
                ? 'bg-[#FFFFFF] text-[#143326] shadow-xs'
                : 'text-[#5C4C3D] hover:text-[#143326]'
            }`}
          >
            <FlaskConical className="h-3.5 w-3.5" />
            <span>{isMm ? 'ဆေးရောစပ်မှု စစ်ဆေးစက်' : 'Tank-Mix & Rotation'}</span>
          </button>
        </div>
      </div>

      {activeTab === 'disease-risk' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Stage (Left 7 cols) */}
          <div className="flex flex-col gap-6 rounded-xl border border-[#E4DDD4] bg-[#FFFFFF] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F1EDE7] pb-5">
              <div>
                <p className="font-mono text-xs text-[#85705C]">{selectedProfile.pathogen}</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#143326]">
                  {isMm ? selectedProfile.name.mm : selectedProfile.name.en}
                </h2>
              </div>
              <div className={`rounded-lg border px-4 py-2.5 text-right ${riskTone.bg} ${riskTone.border}`}>
                <div className={`flex items-center justify-end gap-1.5 text-xs font-semibold ${riskTone.text}`}>
                  {risk.level === 'Critical' || risk.level === 'High' ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                  <span>{isMm ? risk.levelMm : `${risk.level.toUpperCase()} RISK`}</span>
                </div>
                <div className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-[#17211C]">
                  {risk.score}<span className="text-sm font-normal text-[#85705C]"> / 100</span>
                </div>
              </div>
            </div>

            {/* Live Outbreak Sensitivity Curve SVG */}
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-[#5C4C3D]">
                <span className="font-medium">
                  {isMm ? 'စိုထိုင်းဆအလိုက် ရောဂါအန္တရာယ် မျဉ်းကွေး' : 'Outbreak Risk vs. Relative Humidity'}
                </span>
                <span className="font-mono tabular-nums">
                  {tempC}°C · {leafWetnessHrs}h {isMm ? 'ရေစက်' : 'wet'}
                </span>
              </div>
              <div className="overflow-hidden rounded-lg border border-[#E4DDD4] bg-[#F8F8F5] p-3">
                <svg viewBox="0 0 560 210" className="w-full" role="img" aria-label="Disease Risk Humidity Curve">
                  {/* Threshold zones */}
                  <rect x={plotLeft} y={mapY(100)} width={plotRight - plotLeft} height={mapY(80) - mapY(100)} fill="#FEE2E2" fillOpacity="0.45" />
                  <rect x={plotLeft} y={mapY(80)} width={plotRight - plotLeft} height={mapY(60) - mapY(80)} fill="#FEF3C7" fillOpacity="0.45" />
                  {/* Horizontal grid */}
                  {[0, 25, 50, 75, 100].map((v) => (
                    <g key={v}>
                      <line x1={plotLeft} y1={mapY(v)} x2={plotRight} y2={mapY(v)} stroke="#E4DDD4" strokeDasharray={v === 0 ? undefined : '4 4'} />
                      <text x={plotLeft - 8} y={mapY(v) + 4} textAnchor="end" fontSize="11" fill="#85705C" fontFamily="IBM Plex Mono, monospace">
                        {v}
                      </text>
                    </g>
                  ))}
                  {/* X axis labels */}
                  {[30, 45, 60, 75, 90, 100].map((rh) => (
                    <text key={rh} x={mapX(rh)} y={plotBottom + 20} textAnchor="middle" fontSize="11" fill="#85705C" fontFamily="IBM Plex Mono, monospace">
                      {rh}%
                    </text>
                  ))}
                  <text x={(plotLeft + plotRight) / 2} y={204} textAnchor="middle" fontSize="11" fill="#5C4C3D">
                    Relative Humidity (%)
                  </text>
                  {/* Curve */}
                  <polyline fill="none" stroke="#143326" strokeWidth="2.8" strokeLinejoin="round" points={polyline} />
                  {/* Guide crosshairs */}
                  <line x1={activeX} y1={plotTop} x2={activeX} y2={plotBottom} stroke={riskTone.bar} strokeWidth="1.2" strokeDasharray="3 3" />
                  <circle cx={activeX} cy={activeY} r="7" fill={riskTone.bar} stroke="#FFFFFF" strokeWidth="2.5" />
                </svg>
              </div>
            </div>

            {/* Key derived metrics */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#F1EDE7] pt-5">
              <div>
                <p className="text-xs text-[#85705C]">{isMm ? 'နေ့စဉ် GDD' : 'Daily GDD'}</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#143326]">{risk.dailyGdd} °d</p>
              </div>
              <div>
                <p className="text-xs text-[#85705C]">{isMm ? 'မှိုပိုးပွားညွှန်းကိန်း' : 'Spore Index'}</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#143326]">{risk.sporeIndex} / 10</p>
              </div>
              <div>
                <p className="text-xs text-[#85705C]">{isMm ? 'အခြေခံအပူချိန်' : 'Tbase Crop'}</p>
                <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#143326]">{selectedProfile.baseTempGdd}°C</p>
              </div>
            </div>

            {/* Recommendation box */}
            <div className={`rounded-lg border p-4 ${riskTone.bg} ${riskTone.border}`}>
              <p className={`text-xs font-semibold ${riskTone.text}`}>
                {isMm ? 'အကြံပြု IPM လုပ်ဆောင်ချက်' : 'Recommended IPM Field Action'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#2B241D]">
                {isMm ? risk.recommendation.mm : risk.recommendation.en}
              </p>
            </div>
          </div>

          {/* Control Deck (Right 5 cols) */}
          <div className="flex flex-col gap-6 rounded-xl border border-[#E4DDD4] bg-[#FFFFFF] p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#143326]">
                {isMm ? 'စိုက်ခင်း ရာသီဥတု ကိန်းဂဏန်းများ' : 'Field Microclimate Controls'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCropModel('rice_blast');
                  setTempC(24);
                  setHumidityPct(88);
                  setLeafWetnessHrs(9);
                  setRainfallMm(8);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C4C3D] hover:text-[#143326]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{isMm ? 'ပြန်လည်သတ်မှတ်ရန်' : 'Reset'}</span>
              </button>
            </div>

            <div>
              <label htmlFor="crop-model" className="block text-xs font-medium text-[#5C4C3D]">
                {isMm ? 'သီးနှံနှင့် မှိုရောဂါ ရွေးချယ်ရန်' : 'Crop & Pathogen Model'}
              </label>
              <select
                id="crop-model"
                value={cropModel}
                onChange={(e) => setCropModel(e.target.value as CropDiseaseModel)}
                className="mt-2 w-full rounded-lg border border-[#CFC5B9] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#17211C] focus:border-[#143326] focus:outline-none focus:ring-2 focus:ring-[#143326]/15"
              >
                {DISEASE_PROFILES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {isMm ? p.name.mm : p.name.en} ({p.pathogen})
                  </option>
                ))}
              </select>
            </div>

            {/* Sliders with explicit label, numeric value, and unit */}
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="temp-slider" className="inline-flex items-center gap-1.5 font-medium text-[#17211C]">
                    <Thermometer className="h-4 w-4 text-[#5C4C3D]" />
                    {isMm ? 'လေထုအပူချိန်' : 'Air Temperature'}
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-[#143326]">{tempC} °C</span>
                </div>
                <input
                  id="temp-slider"
                  type="range"
                  min={10}
                  max={42}
                  step={1}
                  value={tempC}
                  onChange={(e) => setTempC(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E4DDD4] accent-[#143326]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#85705C]">
                  <span>10°C</span>
                  <span>Optimal {selectedProfile.optimalTemp[0]}–{selectedProfile.optimalTemp[1]}°C</span>
                  <span>42°C</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="rh-slider" className="font-medium text-[#17211C]">
                    {isMm ? 'ဆက်စပ်စိုထိုင်းဆ (RH)' : 'Relative Humidity (RH)'}
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-[#143326]">{humidityPct} %</span>
                </div>
                <input
                  id="rh-slider"
                  type="range"
                  min={30}
                  max={100}
                  step={1}
                  value={humidityPct}
                  onChange={(e) => setHumidityPct(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E4DDD4] accent-[#143326]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#85705C]">
                  <span>30%</span>
                  <span>Threshold ≥{selectedProfile.minHumidity}%</span>
                  <span>100%</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="wet-slider" className="font-medium text-[#17211C]">
                    {isMm ? 'အရွက်ပေါ် ရေစက်ကျန်ချိန်' : 'Leaf Wetness Duration'}
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-[#143326]">{leafWetnessHrs} hrs</span>
                </div>
                <input
                  id="wet-slider"
                  type="range"
                  min={0}
                  max={18}
                  step={1}
                  value={leafWetnessHrs}
                  onChange={(e) => setLeafWetnessHrs(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E4DDD4] accent-[#143326]"
                />
                <div className="mt-1 flex justify-between font-mono text-[11px] text-[#85705C]">
                  <span>0 hrs</span>
                  <span>Critical ≥{selectedProfile.minWetHours} hrs</span>
                  <span>18 hrs</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="rain-slider" className="font-medium text-[#17211C]">
                    {isMm ? '၂၄ နာရီ မိုးရွာသွန်းမှု' : '24h Rainfall'}
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-[#143326]">{rainfallMm} mm</span>
                </div>
                <input
                  id="rain-slider"
                  type="range"
                  min={0}
                  max={40}
                  step={1}
                  value={rainfallMm}
                  onChange={(e) => setRainfallMm(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E4DDD4] accent-[#143326]"
                />
              </div>
            </div>

            {/* Factor Breakdown Bars */}
            <div className="space-y-3 border-t border-[#F1EDE7] pt-5">
              <p className="text-xs font-medium text-[#5C4C3D]">
                {isMm ? 'သက်ရောက်မှု အချိုးအစား' : 'Weighted Driver Contributions'}
              </p>
              {[
                { label: isMm ? 'အပူချိန် သင့်လျော်မှု' : 'Thermal Suitability', val: risk.tempFactor },
                { label: isMm ? 'စိုထိုင်းဆ ဖိအား' : 'Humidity Pressure', val: risk.humidityFactor },
                { label: isMm ? 'ရေစက်ကျန်ချိန် အချိန်' : 'Leaf Wetness Index', val: risk.wetnessFactor },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs text-[#5C4C3D]">
                    <span>{item.label}</span>
                    <span className="font-mono tabular-nums text-[#17211C]">{item.val}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#F1EDE7]">
                    <div className="h-full rounded-full bg-[#143326] transition-all duration-200" style={{ width: `${item.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Tank-Mix & Rotation Checker */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Selectors (Left 5 cols) */}
          <div className="flex flex-col gap-6 rounded-xl border border-[#E4DDD4] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h2 className="text-base font-semibold text-[#143326]">
              {isMm ? 'ဆေးအာနိသင် နှစ်မျိုး ရွေးချယ်နှိုင်းယှဉ်ရန်' : 'Select Two Active Ingredients'}
            </h2>

            <div className="space-y-3 border-b border-[#F1EDE7] pb-5">
              <label htmlFor="prod-a" className="block text-xs font-medium text-[#5C4C3D]">
                {isMm ? 'ဆေး A (ပထမဆေး)' : 'Product A'}
              </label>
              <select
                id="prod-a"
                value={prodAId}
                onChange={(e) => handleSelectA(e.target.value)}
                className="w-full rounded-lg border border-[#CFC5B9] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#17211C] focus:border-[#143326] focus:outline-none"
              >
                {ACTIVE_INGREDIENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {isMm ? `${item.nameMm} (${item.name})` : item.name} — {item.system} {item.groupCode}
                  </option>
                ))}
              </select>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-[#5C4C3D]">{isMm ? 'ဖော်မြူလာ' : 'Formulation'}</span>
                <div className="flex gap-1">
                  {prodA.formulations.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFormA(f)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                        formA === f ? 'bg-[#143326] text-white' : 'bg-[#F1EDE7] text-[#5C4C3D] hover:text-[#143326]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#85705C]">
                {prodA.category} · {prodA.system} {prodA.groupCode} · PHI {prodA.phiDays}d · {isMm ? prodA.modeOfAction.mm : prodA.modeOfAction.en}
              </p>
            </div>

            <div className="space-y-3">
              <label htmlFor="prod-b" className="block text-xs font-medium text-[#5C4C3D]">
                {isMm ? 'ဆေး B (ဒုတိယဆေး)' : 'Product B'}
              </label>
              <select
                id="prod-b"
                value={prodBId}
                onChange={(e) => handleSelectB(e.target.value)}
                className="w-full rounded-lg border border-[#CFC5B9] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#17211C] focus:border-[#143326] focus:outline-none"
              >
                {ACTIVE_INGREDIENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {isMm ? `${item.nameMm} (${item.name})` : item.name} — {item.system} {item.groupCode}
                  </option>
                ))}
              </select>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-[#5C4C3D]">{isMm ? 'ဖော်မြူလာ' : 'Formulation'}</span>
                <div className="flex gap-1">
                  {prodB.formulations.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFormB(f)}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                        formB === f ? 'bg-[#143326] text-white' : 'bg-[#F1EDE7] text-[#5C4C3D] hover:text-[#143326]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#85705C]">
                {prodB.category} · {prodB.system} {prodB.groupCode} · PHI {prodB.phiDays}d · {isMm ? prodB.modeOfAction.mm : prodB.modeOfAction.en}
              </p>
            </div>
          </div>

          {/* Compatibility Analysis Result (Right 7 cols) */}
          <div className="flex flex-col gap-6 rounded-xl border border-[#E4DDD4] bg-[#FFFFFF] p-6 lg:col-span-7">
            <div
              className={`rounded-lg border p-5 ${
                mixResult.compatible
                  ? 'border-[#C7DDD2] bg-[#F2F6F4]'
                  : 'border-[#FECACA] bg-[#FEF2F2]'
              }`}
            >
              <div className="flex items-start gap-3">
                {mixResult.compatible ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1B4634]" />
                ) : (
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
                )}
                <div>
                  <p className={`text-xs font-semibold ${mixResult.compatible ? 'text-[#1B4634]' : 'text-[#B91C1C]'}`}>
                    {mixResult.compatible ? 'PASS · DISTINCT MOA' : 'CONFLICT · RESISTANCE RISK'} — {mixResult.resistanceRisk.toUpperCase()}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#17211C]">
                    {isMm ? mixResult.summaryTitle.mm : mixResult.summaryTitle.en}
                  </h3>
                  <p className="mt-2 text-sm text-[#2B241D]">
                    {isMm ? mixResult.rotationAdvice.mm : mixResult.rotationAdvice.en}
                  </p>
                </div>
              </div>
            </div>

            {/* Side-by-side MoA comparison */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'A', item: prodA, form: formA },
                { label: 'B', item: prodB, form: formB },
              ].map(({ label, item, form }) => (
                <div key={label} className="rounded-lg border border-[#E4DDD4] bg-[#F8F8F5] p-4">
                  <p className="font-mono text-xs text-[#85705C]">
                    {item.system} GROUP {item.groupCode} · {form}
                  </p>
                  <p className="mt-1 font-semibold text-[#143326]">{isMm ? item.nameMm : item.name}</p>
                  <p className="mt-1 text-xs text-[#5C4C3D]">{isMm ? item.targetPests.mm : item.targetPests.en}</p>
                  <p className="mt-2 font-mono text-xs text-[#85705C]">
                    Risk: {item.resistanceRisk} · pH: {item.phCompatibility}
                  </p>
                </div>
              ))}
            </div>

            {/* WALES Mixing Order */}
            <div>
              <h4 className="text-xs font-semibold text-[#5C4C3D]">
                {isMm ? 'အကြံပြု ဖျော်စပ်မှု အစီအစဉ် (WP → WG → SC → SL → EC)' : 'Recommended Mixing Order (WP → WG → SC → SL → EC)'}
              </h4>
              <ol className="mt-3 space-y-2">
                {mixResult.mixingOrder.map((step, i) => (
                  <li key={step} className="flex items-center gap-3 text-sm text-[#2B241D]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E7F0EC] font-mono text-xs font-semibold text-[#143326]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Safety & PHI Warnings */}
            <div className="border-t border-[#F1EDE7] pt-4">
              <h4 className="text-xs font-semibold text-[#5C4C3D]">
                {isMm ? 'ဘေးကင်းရေးနှင့် ဓာတ်ကြွင်း သတိပေးချက်များ' : 'Safety, Jar Test & PHI Advisories'}
              </h4>
              <ul className="mt-2 space-y-2 text-sm text-[#5C4C3D]">
                {mixResult.warnings.map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C29638]" />
                    <span>{isMm ? w.mm : w.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
