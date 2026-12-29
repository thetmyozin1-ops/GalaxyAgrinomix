import { useEffect, useState } from 'react';
import { Award, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import { buildLinkedInAddUrl, downloadCertificatePdf, generateQrDataUrl } from '../core/certificates';
import type { Certificate, Language } from '../core/types';

interface CertificateCardProps {
  cert: Certificate;
  language: Language;
  compact?: boolean;
  onVerifyClick?: (certId: string) => void;
}

export function CertificateCard({ cert, language, compact = false, onVerifyClick }: CertificateCardProps) {
  const isMm = language === 'mm';
  const snap = cert.snapshot;
  const [qrUrl, setQrUrl] = useState<string>('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    let active = true;
    generateQrDataUrl(cert.id, 140)
      .then((url) => {
        if (active) setQrUrl(url);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [cert.id]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadCertificatePdf(cert);
    } finally {
      setDownloading(false);
    }
  };

  const issuedDate = new Date(snap.issued_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const typeLabel =
    cert.type === 'master'
      ? isMm
        ? 'မဟာဒီပလိုမာ လက်မှတ်'
        : 'Master Diploma'
      : cert.type === 'research'
      ? isMm
        ? 'အထူးဂုဏ်ထူးဆောင် သုတေသန လက်မှတ်'
        : 'Applied Research Honors'
      : isMm
      ? 'သင်ခန်းစာ အောင်လက်မှတ်'
      : 'Module Certificate';

  return (
    <div className="overflow-hidden rounded-xl border-2 border-[#C29638]/60 bg-[#FCFBF7]">
      {/* Top ornamental header band */}
      <div className="flex items-center justify-between gap-4 border-b border-[#EAD8AC] bg-[#143326] px-5 py-3 text-white">
        <div className="flex min-w-0 items-center gap-3">
          {snap.logo_url ? (
            <img
              src={snap.logo_url}
              alt={snap.academy_name_en}
              className="h-8 w-8 shrink-0 rounded-md bg-white/10 object-contain"
            />
          ) : (
            <Award className="h-6 w-6 shrink-0 text-[#EAD8AC]" />
          )}
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-[#FCF8EE]">
              {isMm ? snap.academy_name_mm : snap.academy_name_en}
            </p>
            <p className="text-[11px] text-[#EAD8AC]">{typeLabel}</p>
          </div>
        </div>
        <span className="shrink-0 font-mono text-xs tabular-nums text-[#EAD8AC]">{cert.id}</span>
      </div>

      <div className={`p-5 ${compact ? '' : 'sm:p-7'}`}>
        <div className={`flex flex-col justify-between gap-6 ${compact ? '' : 'md:flex-row md:items-center'}`}>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-[#87651F]">
              {isMm ? 'အောက်ပါပညာရှင်အား အသိအမှတ်ပြု ချီးမြှင့်အပ်ပါသည်' : 'Awarded to'}
            </p>
            <h3 className={`mt-1 font-display font-semibold text-[#0C2118] ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}>
              {cert.studentName}
            </h3>
            <p className="mt-2 font-medium text-[#143326]">
              {isMm ? snap.module_title_mm : snap.module_title_en}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C4C3D]">
              <span className="font-mono tabular-nums font-semibold text-[#143326]">
                {isMm ? `ရမှတ် ${snap.score}%` : `Score ${snap.score}%`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{issuedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{isMm ? 'Snapshot ထိန်းသိမ်းထားသည်' : 'Frozen Issuer Snapshot'}</span>
            </div>

            {/* Signatory */}
            <div className="mt-5 flex items-center gap-4 border-t border-[#EAD8AC]/70 pt-4">
              {snap.signature_url && (
                <img
                  src={snap.signature_url}
                  alt={snap.signatory_name_en}
                  className="h-10 w-auto max-w-[140px] object-contain"
                />
              )}
              <div className="text-xs">
                <p className="font-semibold text-[#143326]">
                  {isMm ? snap.signatory_name_mm : snap.signatory_name_en}
                </p>
                <p className="text-[#85705C]">
                  {isMm ? snap.signatory_title_mm : snap.signatory_title_en}
                </p>
              </div>
            </div>
          </div>

          {qrUrl && (
            <div className="flex shrink-0 flex-col items-center rounded-lg border border-[#E4DDD4] bg-white p-2.5">
              <img src={qrUrl} alt={`Verification QR ${cert.id}`} className="h-24 w-24" />
              <span className="mt-1 font-mono text-[10px] text-[#85705C]">SCAN TO VERIFY</span>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E4DDD4] pt-4">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#143326] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B4634] disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{downloading ? (isMm ? 'ထုတ်ယူနေသည်...' : 'Generating...') : isMm ? 'PDF ဒေါင်းလုဒ်' : 'Download PDF'}</span>
          </button>

          <a
            href={buildLinkedInAddUrl(cert)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#CFC5B9] bg-white px-4 py-2 text-xs font-semibold text-[#143326] transition-colors hover:border-[#143326]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{isMm ? 'LinkedIn တွင် ထည့်ရန်' : 'Add to LinkedIn'}</span>
          </a>

          {onVerifyClick && (
            <button
              type="button"
              onClick={() => onVerifyClick(cert.id)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium text-[#87651F] hover:bg-[#F5EDD8]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{isMm ? 'အတည်ပြုစစ်ဆေးရန်' : 'Verify Record'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
