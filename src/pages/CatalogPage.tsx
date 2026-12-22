import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ModCover } from '../components/ModCover';
import {
  MOD_CATALOG,
  MOD_CATEGORIES,
  SITE_CONFIG,
  type ModCategoryFilter,
} from '../data/mods';
import { usePageSeo } from '../lib/seo';

interface CatalogPageProps {
  onNavigate: (path: string) => void;
}

export function CatalogPage({ onNavigate }: CatalogPageProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ModCategoryFilter>('Semua');
  const shouldReduceMotion = useReducedMotion();

  usePageSeo({
    title: SITE_CONFIG.siteTitle,
    description: SITE_CONFIG.siteDescription,
    path: '/',
  });

  const filteredMods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOD_CATALOG.filter((item) => {
      const categoryOk =
        activeCategory === 'Semua' || item.category === activeCategory;
      if (!categoryOk) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortName.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        (item.version ? item.version.toLowerCase().includes(q) : false) ||
        (item.modBy ? item.modBy.toLowerCase().includes(q) : false) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  const categoryCount = MOD_CATEGORIES.length - 1;

  const handleOpenMod = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    onNavigate(`/mod/${slug}`);
  };

  return (
    <main className="flex-1">
      {/* Compact Hero with architectural obsidian-gold backdrop */}
      <section className="relative overflow-hidden border-b border-[#262520]">
        <img
          src={SITE_CONFIG.backdropImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090908]/65 via-[#090908]/80 to-[#090908]"
        />

        <div className="relative mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs text-[#C8A45D]">
              Katalog rilis resmi · mod-apk.ataa.my.id
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.35rem)] font-semibold leading-[1.1] tracking-tight text-[#F2F0E8]">
              Katalog APK mod kurasi ataaDEV.
            </h1>
            <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#A6A295]">
              Pilih rilis di bawah untuk membuka halaman detail, informasi fitur mod, dan tautan unduhan resmi.
            </p>
          </motion.div>

          {/* Search & Interactive Filter Row */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-xl">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787366]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama mod, versi, kategori, atau pembuat..."
                aria-label="Cari katalog APK mod"
                className="h-12 w-full rounded-md border border-[#3A362C] bg-[#141411]/95 pl-10 pr-10 text-sm text-[#F2F0E8] placeholder:text-[#787366] transition-colors duration-150 focus:border-[#C8A45D] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-[#A6A295] hover:text-[#F2F0E8]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori"
              className="inline-flex w-fit items-center gap-1 rounded-md border border-[#262520] bg-[#0F0F0D] p-1"
            >
              {MOD_CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] rounded px-4 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                      selected
                        ? 'bg-[#C8A45D] text-[#090908]'
                        : 'text-[#A6A295] hover:text-[#F2F0E8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Factual Stats Strip (zero fake downloads or ratings) */}
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#262520] pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[#787366]">Rilis tersedia</dt>
              <dd className="mt-1 font-mono text-lg font-medium text-[#F2F0E8]">
                {MOD_CATALOG.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#787366]">Kategori</dt>
              <dd className="mt-1 font-mono text-lg font-medium text-[#C8A45D]">
                {categoryCount}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#787366]">Integritas file</dt>
              <dd className="mt-1 font-mono text-lg font-medium text-[#F2F0E8]">
                SHA-256
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#787366]">Akses katalog</dt>
              <dd className="mt-1 font-mono text-lg font-medium text-[#F2F0E8]">
                Gratis
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Catalog Card Grid ONLY: strictly no feature bento, screenshots bento, or changelog */}
      <section className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-[#262520] pb-4">
          <h2 className="font-display text-xl font-semibold text-[#F2F0E8]">
            Daftar Rilis
          </h2>
          <span className="font-mono text-xs text-[#787366]">
            {filteredMods.length} hasil
          </span>
        </div>

        {filteredMods.length === 0 ? (
          <div className="rounded-lg border border-[#262520] bg-[#141411] px-6 py-12 text-center">
            <p className="font-display text-base font-semibold text-[#F2F0E8]">
              Tidak ada mod yang cocok dengan pencarianmu.
            </p>
            <p className="mt-2 text-sm text-[#A6A295]">
              Coba kata kunci lain atau atur ulang filter kategori.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('Semua');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#C8A45D] px-5 py-2 text-xs font-semibold text-[#C8A45D] transition-colors duration-150 hover:bg-[#C8A45D] hover:text-[#090908]"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredMods.map((mod, index) => (
              <motion.article
                key={mod.slug}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.28,
                  delay: shouldReduceMotion ? 0 : index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#262520] bg-[#141411] transition-colors duration-200 hover:border-[#C8A45D]/60"
              >
                <a
                  href={`/mod/${mod.slug}`}
                  onClick={(e) => handleOpenMod(e, mod.slug)}
                  className="flex h-full flex-col focus-visible:outline-offset-[-2px]"
                >
                  <div className="overflow-hidden border-b border-[#262520] bg-[#090908]">
                    <ModCover
                      src={mod.coverImage}
                      alt={mod.coverAlt}
                      title={mod.name}
                      priority={index === 0}
                      aspectClassName="aspect-square"
                      objectPosition={mod.objectPosition ?? 'top'}
                      className="group-hover:[&_img]:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A6A295]">
                      <span className="text-[#C8A45D]">{mod.category}</span>
                      {mod.version && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{mod.version}</span>
                        </>
                      )}
                      {mod.sizeMBLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{mod.sizeMBLabel}</span>
                        </>
                      )}
                      {!mod.version && mod.modBy && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Mod by {mod.modBy}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#F2F0E8] transition-colors duration-150 group-hover:text-[#C8A45D]">
                      {mod.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A6A295]">
                      {mod.tagline}
                    </p>

                    <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#262520]/80 text-xs">
                      <span className="font-mono text-[#787366]">
                        /mod/{mod.slug}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#C8A45D]">
                        <span>Lihat Detail</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
