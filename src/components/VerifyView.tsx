import { useCallback, useEffect, useState } from 'react';
import { Loader2, Search, ShieldCheck, ShieldX } from 'lucide-react';
import { storeActions } from '../core/state';
import type { AppState, Certificate } from '../core/types';
import { CertificateCard } from './CertificateCard';

interface VerifyViewProps {
  state: AppState;
  initialCertId?: string;
}

export function VerifyView({ state, initialCertId = '' }: VerifyViewProps) {
  const isMm = state.language === 'mm';
  const [query, setQuery] = useState(initialCertId);
  const [searchedId, setSearchedId] = useState('');
  const [searching, setSearching] = useState(false);
  const [found, setFound] = useState<Certificate | null>(null);
  const [lookupError, setLookupError] = useState('');

  const runLookup = useCallback(async (rawId: string) => {
    const clean = rawId.trim();
    if (!clean) return;
    setSearchedId(clean);
    setSearching(true);
    setLookupError('');
    try {
      const cert = await storeActions.verifyCertificate(clean);
      setFound(cert);
    } catch {
      setFound(null);
      setLookupError(
        isMm
          ? 'စာရင်းစစ်ဆေးရာတွင် ချိတ်ဆက်မှု အခက်အခဲရှိနေပါသည်။ ထပ်မံကြိုးစားပါ။'
          : 'Unable to reach the credential registry right now. Please try again.'
      );
    } finally {
      setSearching(false);
    }
  }, [isMm]);

  useEffect(() => {
    if (initialCertId) {
      setQuery(initialCertId);
      void runLookup(initialCertId);
    }
  }, [initialCertId, runLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runLookup(query);
  };

  return (
    <section className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#5C4C3D]">
          {isMm ? 'အများပြည်သူ စစ်ဆေးရေး စာရင်း' : 'Public Credential Registry'}
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#143326] sm:text-4xl">
          {isMm ? 'လက်မှတ် အစစ်အမှန် စစ်ဆေးရန်' : 'Verify a Certificate'}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5C4C3D]">
          {isMm
            ? 'QR ကုဒ် သို့မဟုတ် လက်မှတ်နံပါတ် (CERT-XXXX) ထည့်သွင်း၍ ထုတ်ပေးချိန်က မူလထိန်းသိမ်းထားသော အချက်အလက် (Snapshot) များကို အတည်ပြုစစ်ဆေးနိုင်ပါသည်။'
            : 'Enter a certificate ID to inspect its permanent record in the live registry. Every credential preserves a frozen snapshot of Galaxy Agrinomix branding, logo, and signatory at issuance time.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#85705C]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="CERT-OD01-XXXX"
            className="w-full rounded-lg border border-[#CFC5B9] bg-white py-3 pr-4 pl-10 font-mono text-sm text-[#17211C] focus:border-[#143326] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={searching || !query.trim()}
          className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#143326] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1B4634] disabled:opacity-50"
        >
          {searching && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{isMm ? 'စစ်ဆေးရန်' : 'Verify ID'}</span>
        </button>
      </form>

      <div className="mt-8">
        {searching && (
          <p className="text-sm text-[#5C4C3D]">
            {isMm ? 'စာရင်းတွင် ရှာဖွေစစ်ဆေးနေသည်...' : 'Checking live credential registry...'}
          </p>
        )}

        {!searching && lookupError && (
          <div className="flex items-center gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-5 py-4 text-sm text-[#991B1B]">
            <ShieldX className="h-5 w-5 shrink-0" />
            <span>{lookupError}</span>
          </div>
        )}

        {!searching && !lookupError && searchedId && found && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 rounded-lg border border-[#C7DDD2] bg-[#F2F6F4] px-4 py-3 text-sm font-medium text-[#143326]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#2F7558]" />
              <span>
                {isMm
                  ? `အတည်ပြုပြီး — ${found.id} သည် တရားဝင် ထုတ်ပေးထားသော လက်မှတ်ဖြစ်ပါသည်။`
                  : `Verified Authentic — ${found.id} is an active credential with immutable issuer snapshot.`}
              </span>
            </div>
            <CertificateCard cert={found} language={state.language} />
          </div>
        )}

        {!searching && !lookupError && searchedId && !found && (
          <div className="flex items-center gap-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-5 py-4 text-sm text-[#991B1B]">
            <ShieldX className="h-5 w-5 shrink-0" />
            <span>
              {isMm
                ? `"${searchedId}" နံပါတ်ဖြင့် လက်မှတ် မတွေ့ရှိပါ။`
                : `No credential matching "${searchedId}" was found in the registry.`}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
