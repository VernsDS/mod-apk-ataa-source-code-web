import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ModCover } from '../components/ModCover';
import { ShaVerifier } from '../components/ShaVerifier';
import type { ModRelease } from '../data/mods';
import { usePageSeo } from '../lib/seo';

interface ModDetailPageProps {
  mod: ModRelease;
  onNavigate: (path: string) => void;
  onRequestDownload: (mod: ModRelease) => void;
}

const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Amankan save lama terlebih dahulu',
    desc: 'Jika kamu sudah memasang versi sebelumnya, buka menu Ekspor Save di dalam game lalu simpan file cadangannya di folder yang mudah ditemukan.',
  },
  {
    step: '02',
    title: 'Unduh dan cek SHA-256',
    desc: 'Klik Download APK, tunggu pengalihan selesai, lalu cocokkan hash file dengan bagian Cek SHA-256 di bawah agar file dipastikan utuh.',
  },
  {
    step: '03',
    title: 'Izinkan sumber tidak dikenal',
    desc: 'Buka file APK dari File Manager. Jika Android meminta izin pemasangan dari aplikasi tersebut, aktifkan opsi Izinkan dari sumber ini.',
  },
  {
    step: '04',
    title: 'Pasang dan jalankan',
    desc: 'Tunggu instalasi selesai, buka aplikasi (akan tampil layar loading made by ataaa, please wait a moment.., made just for fun), lalu lanjutkan ke popup saluran WhatsApp hingga tombol Join.',
  },
] as const;

export function ModDetailPage({
  mod,
  onNavigate,
  onRequestDownload,
}: ModDetailPageProps) {
  const [openFeatureId, setOpenFeatureId] = useState<string>(
    mod.features[0]?.id ?? ''
  );
  const [copiedSha, setCopiedSha] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  usePageSeo({
    title: `${mod.name} ${mod.version} — ataaDEV`,
    description: `Unduh ${mod.name} ${mod.version} (${mod.sizeBytesFormatted}). Dilengkapi daftar isi mod, panduan aktivasi fitur, update save aman, dan cek SHA-256.`,
    path: `/mod/${mod.slug}`,
    mod,
  });

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(mod.sha256);
      setCopiedSha(true);
      window.setTimeout(() => setCopiedSha(false), 1800);
    } catch {
      // Clipboard API may be blocked
    }
  };

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="flex-1 pb-24 sm:pb-20">
      {/* Top Breadcrumb & Hero Split */}
      <section className="border-b border-[#262520] bg-[#0B0B09]">
        <div className="mx-auto max-w-[1160px] px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A6A295]">
            <a
              href="/"
              onClick={(e) => handleBack(e, '/')}
              className="inline-flex items-center gap-1.5 text-[#A6A295] transition-colors duration-150 hover:text-[#C8A45D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Katalog</span>
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-mono text-[#787366]">{mod.slug}</span>
          </div>

          <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Square 1:1 APK Thumbnail Left */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-[440px] lg:mx-0 lg:col-span-5 lg:max-w-none overflow-hidden rounded-lg border border-[#262520] bg-[#090908]"
            >
              <ModCover
                src={mod.coverImage}
                alt={mod.coverAlt}
                title={mod.name}
                priority
                aspectClassName="aspect-square"
              />
            </motion.div>

            {/* Contiguous Metadata & Download Module Right */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.32,
                delay: shouldReduceMotion ? 0 : 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-lg border border-[#262520] bg-[#141411] p-6 sm:p-7 lg:col-span-7"
            >
              <div>
                <p className="font-mono text-xs text-[#C8A45D]">
                  {mod.category} · {mod.platform}
                </p>
                <h1 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-tight text-[#F2F0E8]">
                  {mod.name}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A295]">
                  {mod.tagline}
                </p>

                {/* Exact Technical Spec Table */}
                <dl className="mt-6 divide-y divide-[#262520] border-t border-b border-[#262520] text-sm">
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#787366]">Versi utama</dt>
                    <dd className="font-mono text-xs text-[#F2F0E8] sm:text-sm">
                      {mod.version}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#787366]">versionCode</dt>
                    <dd className="font-mono text-xs text-[#F2F0E8] sm:text-sm">
                      {mod.versionCode}{' '}
                      <span className="text-[11px] text-[#787366]">
                        · {mod.buildNote}
                      </span>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#787366]">Ukuran file</dt>
                    <dd className="text-right font-mono text-xs text-[#F2F0E8] sm:text-sm">
                      {mod.sizeBytesFormatted}{' '}
                      <span className="text-[#787366]">({mod.sizeMBLabel})</span>
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="shrink-0 text-[#787366]">SHA-256</dt>
                    <dd className="flex min-w-0 items-center gap-2">
                      <span className="truncate font-mono text-xs text-[#A6A295] max-w-[170px] sm:max-w-[230px]">
                        {mod.sha256}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySha}
                        aria-label="Salin hash SHA-256"
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[#262520] text-[#A6A295] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D]"
                      >
                        {copiedSha ? (
                          <Check className="h-3.5 w-3.5 text-[#C8A45D]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => onRequestDownload(mod)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-[#C8A45D] px-5 py-3 text-sm font-semibold text-[#090908] transition-colors duration-150 hover:bg-[#D8B774] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download APK</span>
                </button>
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#787366]">
                  <a
                    href="#cek-sha256"
                    className="underline decoration-[#3A362C] underline-offset-4 transition-colors duration-150 hover:text-[#C8A45D] hover:decoration-[#C8A45D]"
                  >
                    Verifikasi SHA-256
                  </a>
                  <a
                    href="/cara-install"
                    onClick={(e) => handleBack(e, '/cara-install')}
                    className="inline-flex items-center gap-1 underline decoration-[#3A362C] underline-offset-4 transition-colors duration-150 hover:text-[#C8A45D] hover:decoration-[#C8A45D]"
                  >
                    <span>Panduan Install Lengkap</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick In-Page Anchor Navigation */}
      <nav
        aria-label="Bagian halaman detail"
        className="border-b border-[#262520] bg-[#090908]"
      >
        <div className="mx-auto flex max-w-[1160px] items-center gap-6 overflow-x-auto px-5 py-3 text-xs text-[#A6A295] sm:px-8">
          <a href="#isi-mod" className="whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors">
            Isi Mod
          </a>
          <a href="#cara-aktifkan" className="whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors">
            Cara Aktifkan Fitur
          </a>
          <a href="#cara-install" className="whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors">
            Cara Install
          </a>
          <a href="#save-aman" className="whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors">
            Update Save Aman
          </a>
          <a href="#konflik-tanda-tangan" className="whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors">
            Konflik Play Store
          </a>
          <a href="#cek-sha256" className="whitespace-nowrap shrink-0 hover:text-[#C8A45D] transition-colors">
            Cek SHA-256
          </a>
        </div>
      </nav>

      {/* Main Content Sections */}
      <div className="mx-auto max-w-[1160px] space-y-20 px-5 py-16 sm:px-8">
        {/* 1. Isi Mod */}
        <section id="isi-mod" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#C8A45D]">Daftar lengkap</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#F2F0E8] sm:text-3xl">
              Isi Mod
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A6A295]">
              Seluruh perubahan yang tercantum di bawah berasal langsung dari rilis {mod.version} ({mod.buildNote}) tanpa tambahan fitur rekaan.
            </p>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {mod.features.map((feat, idx) => (
              <li
                key={feat.id}
                className="flex flex-col justify-between rounded-lg border border-[#262520] bg-[#141411] p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-[#F2F0E8]">
                      <span className="mr-2 font-mono text-xs font-normal text-[#C8A45D]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {feat.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6A295]">
                    {feat.summary}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#262520]/80 pt-3 font-mono text-xs text-[#787366]">
                  {feat.meta}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 2. Cara Mengaktifkan Tiap Fitur */}
        <section id="cara-aktifkan" className="scroll-mt-24 border-t border-[#262520] pt-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#C8A45D]">Panduan in-game</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#F2F0E8] sm:text-3xl">
              Cara Mengaktifkan Tiap Fitur
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A6A295]">
              Pilih salah satu fitur untuk membuka langkah aktivasinya.
            </p>
          </div>

          <div className="mt-8 divide-y divide-[#262520] border-t border-b border-[#262520]">
            {mod.features.map((feat, idx) => {
              const isOpen = openFeatureId === feat.id;
              return (
                <div key={feat.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFeatureId((prev) => (prev === feat.id ? '' : feat.id))
                    }
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left transition-colors duration-150 hover:text-[#C8A45D]"
                  >
                    <span className="flex items-baseline gap-3 text-sm sm:text-base font-medium text-[#F2F0E8]">
                      <span className="font-mono text-xs text-[#C8A45D]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{feat.activationTitle}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#A6A295] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C8A45D]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="pb-6 pl-7 pr-4"
                      >
                        <ol className="list-decimal space-y-2 pl-4 text-sm leading-relaxed text-[#A6A295]">
                          {feat.activationSteps.map((stepText, stepIdx) => (
                            <li key={stepIdx}>{stepText}</li>
                          ))}
                        </ol>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Cara Install */}
        <section id="cara-install" className="scroll-mt-24 border-t border-[#262520] pt-16">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#C8A45D]">Langkah pemasangan</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#F2F0E8] sm:text-3xl">
              Cara Install
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {INSTALL_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#262520] bg-[#141411] p-6"
              >
                <p className="font-mono text-xs text-[#C8A45D]">Langkah {item.step}</p>
                <h3 className="mt-2 font-display text-base font-semibold text-[#F2F0E8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A6A295]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4 & 5. Update Save Aman & Konflik Tanda Tangan Play Store */}
        <section className="grid grid-cols-1 gap-8 border-t border-[#262520] pt-16 lg:grid-cols-2">
          <article id="save-aman" className="scroll-mt-24 space-y-4">
            <p className="font-mono text-xs text-[#C8A45D]">Perlindungan progres</p>
            <h2 className="font-display text-2xl font-semibold text-[#F2F0E8]">
              Update Save Aman
            </h2>
            <p className="text-sm leading-relaxed text-[#A6A295]">
              Jangan langsung menghapus aplikasi lama sebelum melakukan pencadangan. Gunakan fitur <span className="text-[#F2F0E8]">Ekspor impor save</span> yang sudah disediakan di dalam mod.
            </p>
            <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#A6A295]">
              <li>Buka versi lama yang masih terpasang, lalu masuk ke menu Ekspor Save.</li>
              <li>Simpan file hasil ekspor di folder Download atau Documents agar tidak ikut terhapus Android.</li>
              <li>Pasang versi terbaru (<span className="font-mono text-[#F2F0E8]">{mod.version}</span>). Jika pembaruan menimpa langsung berhasil, save tetap utuh.</li>
              <li>Jika instalasi mewajibkan hapus versi lama terlebih dahulu, jalankan APK baru lalu gunakan menu Impor Save untuk memuat cadangan tadi.</li>
            </ol>
          </article>

          <article id="konflik-tanda-tangan" className="scroll-mt-24 space-y-4">
            <p className="font-mono text-xs text-[#C8A45D]">Catatan teknis Android</p>
            <h2 className="font-display text-2xl font-semibold text-[#F2F0E8]">
              Konflik Tanda Tangan Play Store
            </h2>
            <p className="text-sm leading-relaxed text-[#A6A295]">
              Jika muncul pesan <span className="font-mono text-[#F2F0E8]">Aplikasi tidak terinstal / Paket bertentangan</span>, penyebabnya adalah perbedaan tanda tangan digital (signature) antara APK mod ini dan build asli dari Google Play Store.
            </p>
            <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[#A6A295]">
              <li>Android tidak mengizinkan dua APK dengan nama paket sama tetapi signature berbeda untuk ditimpa langsung.</li>
              <li>Pastikan kamu sudah mencadangkan data penting sebelum menghapus versi Play Store.</li>
              <li>Hapus pemasangan versi Play Store (atau versi mod lama dengan signature berbeda), kemudian pasang ulang file APK ini.</li>
              <li>Setelah terpasang, matikan pembaruan otomatis Play Store untuk game ini agar tidak tertimpa kembali ke build tanpa mod.</li>
            </ol>
          </article>
        </section>

        {/* 6. Cek SHA-256 */}
        <section id="cek-sha256" className="scroll-mt-24 border-t border-[#262520] pt-16">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs text-[#C8A45D]">Verifikasi biner</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#F2F0E8] sm:text-3xl">
              Cek SHA-256
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#A6A295]">
              Pastikan ukuran file tepat <span className="font-mono text-[#F2F0E8]">{mod.sizeBytesFormatted}</span> dan hash SHA-256 sesuai sebelum memasang ke perangkat.
            </p>
          </div>
          <ShaVerifier expectedHash={mod.sha256} />
        </section>
      </div>

      {/* Compact Sticky Download Bar (respecting <= 15% mobile sticky height cap) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#3A362C] bg-[#090908]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[#F2F0E8] sm:text-sm">
              {mod.shortName}
            </p>
            <p className="font-mono text-[11px] text-[#A6A295]">
              {mod.version} · {mod.sizeMBLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestDownload(mod)}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-[#C8A45D] px-4 text-xs font-semibold text-[#090908] whitespace-nowrap transition-colors duration-150 hover:bg-[#D8B774] sm:px-5 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download APK</span>
          </button>
        </div>
      </div>
    </main>
  );
}
