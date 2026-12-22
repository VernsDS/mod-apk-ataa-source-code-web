import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ModRelease } from '../data/mods';

interface RedirectModalProps {
  mod: ModRelease | null;
  onClose: () => void;
}

const COUNTDOWN_SECONDS = 3;

export function RedirectModal({ mod, onClose }: RedirectModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const [redirectTriggered, setRedirectTriggered] = useState(false);
  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mod) return;
    setSecondsLeft(COUNTDOWN_SECONDS);
    setRedirectTriggered(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearInterval(interval);
    };
  }, [mod, onClose]);

  useEffect(() => {
    if (!mod || secondsLeft !== 0 || redirectTriggered) return;
    setRedirectTriggered(true);
    hiddenLinkRef.current?.click();
  }, [mod, secondsLeft, redirectTriggered]);

  return (
    <AnimatePresence>
      {mod && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="redirect-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-[#3A362C] bg-[#141411] p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#C8A45D]">
                  Pengalihan unduhan
                </p>
                <h2
                  id="redirect-modal-title"
                  className="mt-2 font-display text-xl font-semibold leading-snug text-[#F2F0E8]"
                >
                  Tunggu sebentar, kamu akan diarahkan ke web tujuan...
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup popup pengalihan"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#262520] text-[#A6A295] transition-colors duration-150 hover:border-[#3A362C] hover:text-[#F2F0E8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-2 text-sm text-[#A6A295]">
              <p className="text-[#F2F0E8]">{mod.shortName}</p>
              {(mod.version || mod.sizeMBLabel) && (
                <p className="font-mono text-xs text-[#787366]">
                  {[mod.version, mod.sizeMBLabel ? `${mod.sizeMBLabel}${mod.sizeBytesFormatted ? ` (${mod.sizeBytesFormatted})` : ''}` : null]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>

            {/* Countdown bar using compositor-only transform */}
            <div className="mt-6">
              <div className="flex items-center justify-between font-mono text-xs text-[#A6A295]">
                <span>
                  {secondsLeft > 0
                    ? `Mengarahkan otomatis dalam ${secondsLeft} detik`
                    : 'Pengalihan dipicu ke Google Drive'}
                </span>
                <span className="text-[#C8A45D]">{secondsLeft}s</span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#262520]">
                <motion.div
                  key={mod.slug}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : COUNTDOWN_SECONDS,
                    ease: 'linear',
                  }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full bg-[#C8A45D]"
                />
              </div>
            </div>

            {redirectTriggered && (
              <p className="mt-4 text-xs leading-relaxed text-[#A6A295]">
                Jika tab unduhan belum terbuka otomatis karena kebijakan browser, tekan tombol <span className="text-[#F2F0E8]">Lanjutkan Sekarang</span> di bawah.
              </p>
            )}

            <a
              ref={hiddenLinkRef}
              href={mod.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
            >
              Auto redirect ke unduhan
            </a>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#262520] px-4 py-2 text-xs font-medium text-[#A6A295] transition-colors duration-150 hover:border-[#3A362C] hover:text-[#F2F0E8]"
              >
                Batal
              </button>
              <a
                href={mod.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setRedirectTriggered(true)}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#C8A45D] px-5 py-2 text-xs font-semibold text-[#090908] transition-colors duration-150 hover:bg-[#D8B774]"
              >
                <span>Lanjutkan Sekarang</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
