import { ArrowLeft } from 'lucide-react';
import FuzzyText from '../components/FuzzyText';
import { MOD_CATALOG, SITE_CONFIG } from '../data/mods';
import { usePageSeo } from '../lib/seo';

interface NotFoundPageProps {
  missingPath: string;
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ missingPath, onNavigate }: NotFoundPageProps) {
  const latestMod = MOD_CATALOG[0];

  usePageSeo({
    title: '404 · Halaman Tidak Ditemukan · ataaDEV',
    description: 'Halaman yang kamu cari tidak tersedia di katalog ataaDEV.',
    path: missingPath,
    noIndex: true,
  });

  return (
    <main className="relative flex flex-1 items-center overflow-hidden">
      <img
        src={SITE_CONFIG.backdropImage}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090908]/70 via-[#090908]/85 to-[#090908]"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="-ml-[50px] overflow-x-clip">
          <FuzzyText
            color="#C8A45D"
            fontFamily="Outfit, sans-serif"
            fontSize="clamp(4rem, 12vw, 8rem)"
            fontWeight={900}
            colorSplit={0}
            trigger="hover"
            direction="horizontal"
            baseIntensity={0.2}
            hoverIntensity={0.5}
            fuzzRange={30}
            sliceSize={1}
            fps={60}
            transitionDuration={0}
            intro={true}
            introDuration={1400}
            letterSpacing={0}
            enableHover={true}
            clickEffect={false}
            glitchMode={false}
            glitchInterval={2000}
            glitchDuration={200}
          >
            404
          </FuzzyText>
        </div>

        <h1 className="mt-2 max-w-xl font-display text-[clamp(1.8rem,4vw,2.75rem)] font-semibold leading-tight text-[#F2F0E8]">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A6A295]">
          Alamat <span className="font-mono text-[#F2F0E8]">{missingPath}</span> tidak terdaftar di katalog {SITE_CONFIG.brand}. Periksa ejaan URL atau kembali ke halaman utama.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C8A45D] px-5 py-2.5 text-xs font-semibold text-[#090908] transition-colors duration-150 hover:bg-[#D8B774]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Katalog</span>
          </a>
          <a
            href={`/mod/${latestMod.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/mod/${latestMod.slug}`);
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#3A362C] px-5 py-2.5 text-xs font-medium text-[#F2F0E8] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D]"
          >
            Buka {latestMod.shortName}
          </a>
        </div>
      </div>
    </main>
  );
}
