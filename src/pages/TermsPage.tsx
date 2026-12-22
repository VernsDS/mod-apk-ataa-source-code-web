import { SITE_CONFIG } from '../data/mods';
import { usePageSeo } from '../lib/seo';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  usePageSeo({
    title: 'Syarat & Ketentuan — ataaDEV',
    description:
      'Syarat dan ketentuan penggunaan katalog APK mod ataaDEV, tanggung jawab pengguna, tautan unduhan eksternal, dan batasan layanan.',
    path: '/syarat-ketentuan',
  });

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[820px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-xs text-[#C8A45D]">Dokumen legal</p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight text-[#F2F0E8]">
          Syarat &amp; Ketentuan
        </h1>
        <p className="mt-3 text-sm text-[#787366]">
          Berlaku untuk seluruh halaman pada domain <span className="font-mono text-[#A6A295]">mod-apk.ataa.my.id</span>.
        </p>

        <div className="mt-10 space-y-9 border-t border-[#262520] pt-10 text-sm leading-relaxed text-[#A6A295]">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              1. Sifat Rilis dan Tujuan
            </h2>
            <p>
              Katalog ini menampilkan modifikasi tidak resmi yang dibuat untuk hiburan dan eksperimen pribadi ({SITE_CONFIG.creatorNote}). {SITE_CONFIG.brand} tidak berafiliasi dengan pengembang asli game maupun penerbit di Google Play Store.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              2. Verifikasi &amp; Tanggung Jawab Pengguna
            </h2>
            <p>
              Setiap pengguna bertanggung jawab memeriksa kesesuaian ukuran byte dan hash SHA-256 sebelum memasang file APK, serta melakukan pencadangan (ekspor save) sebelum memperbarui atau menghapus versi sebelumnya.
            </p>
            <p>
              Segala risiko konflik tanda tangan Play Store, kehilangan data save yang tidak dicadangkan, atau ketidakcocokan perangkat berada pada kendali dan tanggung jawab pengguna masing-masing.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              3. Tautan Unduhan Eksternal
            </h2>
            <p>
              Tombol Download APK akan menampilkan pemberitahuan pengalihan sebelum mengarahkan pengguna ke layanan penyimpanan eksternal. Situs ini tidak meminta kata sandi, akses akun Google, atau pembayaran apa pun untuk mengunduh file yang terdaftar.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              4. Kejujuran Informasi
            </h2>
            <p>
              Katalog ini hanya menampilkan spesifikasi teknis yang terverifikasi dan tidak menggunakan rating palsu, jumlah unduhan fiktif, maupun testimoni buatan. Untuk permintaan penghapusan hak cipta, kunjungi halaman{' '}
              <a
                href="/dmca"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/dmca');
                }}
                className="text-[#C8A45D] underline decoration-[#C8A45D]/40 underline-offset-4 hover:decoration-[#C8A45D]"
              >
                DMCA
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              5. Kontak Pertanyaan
            </h2>
            <p>
              Pertanyaan terkait syarat ini dapat dikirim ke{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="font-mono text-xs text-[#F2F0E8] underline decoration-[#3A362C] underline-offset-4 hover:text-[#C8A45D] hover:decoration-[#C8A45D]"
              >
                {SITE_CONFIG.contact.email}
              </a>{' '}
              atau Telegram{' '}
              <a
                href={SITE_CONFIG.contact.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#F2F0E8] underline decoration-[#3A362C] underline-offset-4 hover:text-[#C8A45D] hover:decoration-[#C8A45D]"
              >
                {SITE_CONFIG.contact.telegramHandle}
              </a>{' '}
              (bot cadangan{' '}
              <a
                href={SITE_CONFIG.contact.botUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#C8A45D] underline decoration-[#C8A45D]/40 underline-offset-4"
              >
                {SITE_CONFIG.contact.botHandle}
              </a>{' '}
              jika akun kena limit).
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
