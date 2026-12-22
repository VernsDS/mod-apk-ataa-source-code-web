import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../data/mods';

interface FooterProps {
  onNavigate: (path: string) => void;
  hasStickyBar?: boolean;
}

export function Footer({ onNavigate, hasStickyBar = false }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  return (
    <footer
      className={`border-t border-[#262520] bg-[#0B0B09] ${
        hasStickyBar ? 'pb-24 sm:pb-20' : 'pb-12'
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-5 pt-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Kolom 1: Brand */}
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block font-display text-lg font-semibold tracking-tight text-[#F2F0E8] hover:text-[#C8A45D] transition-colors duration-150"
            >
              {SITE_CONFIG.brand}
            </a>
            <p className="max-w-[260px] text-sm leading-relaxed text-[#A6A295]">
              Katalog APK mod ringkas dengan spesifikasi file jelas, verifikasi SHA-256 lokal, dan panduan instalasi aman.
            </p>
            <p className="font-mono text-xs text-[#787366]">
              {SITE_CONFIG.creatorNote}
            </p>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#F2F0E8]">
              Navigasi
            </h2>
            <ul className="space-y-2.5 text-sm text-[#A6A295]">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="hover:text-[#C8A45D] transition-colors duration-150"
                >
                  Katalog
                </a>
              </li>
              <li>
                <a
                  href="/mod/orang-susah-prabowo"
                  onClick={(e) => handleNav(e, '/mod/orang-susah-prabowo')}
                  className="hover:text-[#C8A45D] transition-colors duration-150"
                >
                  Detail Rilis Terbaru
                </a>
              </li>
              <li>
                <a
                  href="/cara-install"
                  onClick={(e) => handleNav(e, '/cara-install')}
                  className="hover:text-[#C8A45D] transition-colors duration-150"
                >
                  Cara Install
                </a>
              </li>
              <li>
                <a
                  href="/request"
                  onClick={(e) => handleNav(e, '/request')}
                  className="hover:text-[#C8A45D] transition-colors duration-150"
                >
                  Request Mod
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Legal */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#F2F0E8]">
              Legal
            </h2>
            <ul className="space-y-2.5 text-sm text-[#A6A295]">
              <li>
                <a
                  href="/syarat-ketentuan"
                  onClick={(e) => handleNav(e, '/syarat-ketentuan')}
                  className="hover:text-[#C8A45D] transition-colors duration-150"
                >
                  Syarat &amp; Ketentuan
                </a>
              </li>
              <li>
                <a
                  href="/dmca"
                  onClick={(e) => handleNav(e, '/dmca')}
                  className="hover:text-[#C8A45D] transition-colors duration-150"
                >
                  DMCA
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-semibold text-[#F2F0E8]">
              Kontak Resmi
            </h2>
            <div className="space-y-2.5 text-sm text-[#A6A295]">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-mono text-xs text-[#F2F0E8] hover:text-[#C8A45D] transition-colors duration-150 break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Salin email bisnis"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#262520] text-[#A6A295] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D]"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#C8A45D]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <p className="text-sm">
                Telegram:{' '}
                <a
                  href={SITE_CONFIG.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#F2F0E8] underline decoration-[#3A362C] underline-offset-4 hover:text-[#C8A45D] hover:decoration-[#C8A45D] transition-colors duration-150"
                >
                  {SITE_CONFIG.contact.telegramHandle}
                </a>
              </p>
              <p className="text-xs leading-relaxed text-[#787366]">
                Akun kena limit tidak bisa chat? Pakai bot{' '}
                <a
                  href={SITE_CONFIG.contact.botUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#A6A295] underline decoration-[#3A362C] underline-offset-4 hover:text-[#C8A45D] hover:decoration-[#C8A45D] transition-colors duration-150"
                >
                  {SITE_CONFIG.contact.botHandle}
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#262520] pt-6 text-xs text-[#787366] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.brand}. Hak cipta masing-masing pengembang asli tetap berlaku.</p>
          <p className="font-mono">mod-apk.ataa.my.id</p>
        </div>
      </div>
    </footer>
  );
}
