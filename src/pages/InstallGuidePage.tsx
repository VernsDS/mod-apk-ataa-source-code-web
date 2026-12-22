import { ArrowRight } from 'lucide-react';
import { MOD_CATALOG } from '../data/mods';
import { usePageSeo } from '../lib/seo';

interface InstallGuidePageProps {
  onNavigate: (path: string) => void;
}

const GUIDE_SECTIONS = [
  {
    num: '01',
    title: 'Backup & Ekspor Save Lama',
    body: [
      'Sebelum memperbarui atau mengganti aplikasi, buka game versi lama lalu lakukan Ekspor Save jika fitur tersebut tersedia.',
      'Simpan file hasil ekspor di folder Download atau Documents agar tidak ikut terhapus oleh sistem saat mencopot pemasangan APK.',
    ],
  },
  {
    num: '02',
    title: 'Unduh APK dan Cek SHA-256',
    body: [
      'Unduh APK hanya dari halaman detail resmi di katalog ini.',
      'Pastikan ukuran file tepat sesuai metadata (dalam satuan byte) dan cocokkan nilai SHA-256 memakai pemeriksa lokal di halaman detail atau perintah sha256sum / Get-FileHash.',
    ],
  },
  {
    num: '03',
    title: 'Mengatasi Konflik Tanda Tangan Play Store',
    body: [
      'Android menolak pemasangan jika dua APK memiliki nama paket sama tetapi kunci tanda tangan digital (signature) berbeda — misalnya antara rilis asli Google Play Store dan APK mod.',
      'Apabila muncul galat Aplikasi tidak terinstal atau Paket bertentangan, pastikan data penting sudah dicadangkan, hapus versi sebelumnya, lalu pasang APK baru.',
      'Nonaktifkan pembaruan otomatis Play Store untuk game terkait agar versi mod tidak tertimpa kembali.',
    ],
  },
  {
    num: '04',
    title: 'Izin Sumber Tidak Dikenal & Pemulihan Save',
    body: [
      'Buka file APK melalui File Manager dan aktifkan izin Instal aplikasi yang tidak diketahui bila diminta Android.',
      'Setelah aplikasi terbuka normal, lakukan Impor Save dari menu pengaturan atau panel Mods untuk mengembalikan progres sebelumnya.',
    ],
  },
] as const;

export function InstallGuidePage({ onNavigate }: InstallGuidePageProps) {
  const latestMod = MOD_CATALOG[0];

  usePageSeo({
    title: 'Cara Install & Update Save Aman — ataaDEV',
    description:
      'Panduan lengkap pemasangan APK mod ataaDEV, pencadangan ekspor/impor save, penyelesaian konflik tanda tangan Play Store, dan verifikasi SHA-256.',
    path: '/cara-install',
  });

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#C8A45D]">Dokumentasi pengguna</p>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight text-[#F2F0E8]">
            Cara Install APK Mod
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#A6A295]">
            Ikuti urutan ini agar proses instalasi berjalan bersih, progres save tetap aman, dan file terverifikasi sebelum dijalankan.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#262520] border-t border-b border-[#262520]">
          {GUIDE_SECTIONS.map((item) => (
            <article
              key={item.num}
              className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-[#C8A45D]">Bagian {item.num}</p>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#F2F0E8]">
                  {item.title}
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-[#A6A295] md:col-span-8 max-w-[68ch]">
                {item.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-lg border border-[#262520] bg-[#141411] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs text-[#787366]">Siap memasang rilis terbaru?</p>
            <p className="mt-1 font-display text-base font-semibold text-[#F2F0E8]">
              {latestMod.name} ({latestMod.version})
            </p>
          </div>
          <a
            href={`/mod/${latestMod.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/mod/${latestMod.slug}`);
            }}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#C8A45D] px-5 py-2.5 text-xs font-semibold text-[#090908] whitespace-nowrap transition-colors duration-150 hover:bg-[#D8B774]"
          >
            <span>Buka Halaman Detail</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </main>
  );
}
