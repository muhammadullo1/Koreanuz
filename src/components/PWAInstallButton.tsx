import React, { useState } from 'react';
import { Download, MoreVertical, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleAction = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'compact' ? (
        isInstallable || isIOS ? (
          <button
            type="button"
            onClick={handleAction}
            className="min-h-[40px] px-3 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold text-[var(--text)] hover:border-[var(--acc)] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 text-[var(--acc-text)]" />
            <span>O‘rnatish</span>
          </button>
        ) : null
      ) : (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[var(--acc-soft)] text-[var(--acc-text)] flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base">Telefonga ilova sifatida o‘rnatish</h2>
              <p className="text-sm text-[var(--mute)] mt-0.5">
                Bosh ekranga qo‘shing — internetsiz (oflayn) ham barcha 446 ta so‘z va mashqlar ishlaydi.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAction}
            className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[var(--acc)] text-white text-sm font-bold hover:bg-[var(--acc-hover)] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            {isInstallable ? 'Ilovani o‘rnatish' : 'O‘rnatish yo‘riqnomasi'}
          </button>
        </div>
      )}

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setShowGuide(false)}
          />
          <div className="relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold">
                {isIOS ? 'iPhone / iPad ga o‘rnatish' : 'Telefonga o‘rnatish'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
                aria-label="Yopish"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-3 text-sm text-[var(--text)]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--acc-soft)] text-[var(--acc-text)] font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>
                    Safari brauzerining pastki panelidagi <Share className="w-4 h-4 inline mx-0.5 text-[var(--acc-text)]" />{' '}
                    <strong>Ulashish (Share)</strong> tugmasini bosing.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--acc-soft)] text-[var(--acc-text)] font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>
                    Pastga aylantirib, <strong>“Asosiy ekranga qo‘shish” (Add to Home Screen)</strong> bandini tanlang.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--acc-soft)] text-[var(--acc-text)] font-bold text-xs flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>
                    Yuqoridagi <strong>Qo‘shish (Add)</strong> tugmasini bosing — ilova telefoningizda ishlaydi.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-3 text-sm text-[var(--text)]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--acc-soft)] text-[var(--acc-text)] font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>
                    Saytni telefoningizda <strong>Chrome</strong> brauzerida oching (alohida oynada).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--acc-soft)] text-[var(--acc-text)] font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>
                    Yuqori o‘ng burchakdagi <MoreVertical className="w-4 h-4 inline mx-0.5 text-[var(--acc-text)]" /> menyuni oching va{' '}
                    <strong>“Ilovani o‘rnatish”</strong> yoki <strong>“Asosiy ekranga qo‘shish”</strong> tugmasini bosing.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--acc-soft)] text-[var(--acc-text)] font-bold text-xs flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>
                    Bir marta ochilganidan keyin barcha so‘zlar va mashqlar internetsiz ham ishlaydi.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[46px] rounded-xl bg-[var(--acc)] text-white font-bold text-sm"
            >
              Tushunarli
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 z-50 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500 px-3.5 py-2 text-xs font-bold text-white shadow-lg">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Oflayn rejim — keshdagi ma’lumotlar ishlamoqda</span>
    </div>
  );
};
