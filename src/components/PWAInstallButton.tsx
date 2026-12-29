import { useState } from 'react';
import { Download, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../core/pwa';
import type { Language } from '../core/types';

export function PWAInstallButton({ language }: { language: Language }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CFC5B9] bg-white px-3 py-1.5 text-xs font-semibold text-[#143326] transition-colors hover:border-[#143326]"
      >
        <Download className="h-3.5 w-3.5" />
        <span>{language === 'mm' ? 'App ထည့်သွင်းရန်' : 'Install App'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CFC5B9] bg-white px-3 py-1.5 text-xs font-semibold text-[#143326]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{language === 'mm' ? 'iOS တွင်ထည့်ရန်' : 'Install iOS'}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
            <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
              <h3 className="font-display text-lg font-semibold text-[#143326]">Install on iPhone / iPad</h3>
              <p className="mt-2 text-sm text-[#5C4C3D]">
                1. Tap the <strong>Share</strong> icon in Safari.<br />
                2. Select <strong>Add to Home Screen</strong> to read lessons offline.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-lg bg-[#143326] py-2 text-sm font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator({ language }: { language: Language }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-[#EAD8AC] bg-[#143326] px-3.5 py-2 text-xs font-medium text-[#FCF8EE] shadow-lg">
      <WifiOff className="h-3.5 w-3.5 text-[#EAD8AC]" />
      <span>
        {language === 'mm'
          ? 'အော့ဖ်လိုင်း မုဒ် — သိမ်းဆည်းထားသော သင်ခန်းစာများကို ဖတ်ရှုနိုင်ပါသည်။'
          : 'Offline Mode — cached lessons remain available.'}
      </span>
    </div>
  );
}
