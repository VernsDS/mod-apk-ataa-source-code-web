import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../data/mods';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Katalog', path: '/' },
  { label: 'Cara Install', path: '/cara-install' },
  { label: 'S&K', path: '/syarat-ketentuan' },
  { label: 'DMCA', path: '/dmca' },
] as const;

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#262520] bg-[#090908]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-8 px-5 sm:h-16 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="font-display text-lg font-semibold tracking-tight text-[#F2F0E8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C8A45D]"
        >
          {SITE_CONFIG.brand}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm text-[#A6A295]"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/' || currentPath.startsWith('/mod/')
                : currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLink(e, item.path)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F2F0E8]'
                    : 'text-[#A6A295] hover:text-[#F2F0E8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-px bg-[#C8A45D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/request"
            onClick={(e) => handleLink(e, '/request')}
            className="hidden sm:inline-flex items-center justify-center rounded-md border border-[#C8A45D] bg-[#C8A45D] px-4 py-2 text-xs font-semibold text-[#090908] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D8B774] hover:border-[#D8B774]"
          >
            Request Mod
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#262520] text-[#F2F0E8] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#262520] bg-[#0F0F0D] px-5 py-4 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#262520]/80">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.path === '/'
                    ? currentPath === '/' || currentPath.startsWith('/mod/')
                    : currentPath === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className={`flex min-h-[44px] items-center justify-between text-sm ${
                      isActive ? 'text-[#C8A45D]' : 'text-[#F2F0E8]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <a
                href="/request"
                onClick={(e) => handleLink(e, '/request')}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C8A45D] px-4 py-2 text-sm font-semibold text-[#090908]"
              >
                Request Mod
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
