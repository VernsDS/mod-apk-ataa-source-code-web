import { SITE_CONFIG } from '../data/mods';
import { usePageSeo } from '../lib/seo';

export function DmcaPage() {
  usePageSeo({
    title: 'Kebijakan DMCA — ataaDEV',
    description:
      'Prosedur laporan hak cipta dan permintaan penghapusan tautan (DMCA) pada katalog ataaDEV.',
    path: '/dmca',
  });

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[820px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="font-mono text-xs text-[#C8A45D]">Hak cipta &amp; penghapusan</p>
        <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight text-[#F2F0E8]">
          Kebijakan DMCA
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#A6A295]">
          {SITE_CONFIG.brand} menghormati hak kekayaan intelektual pengembang asli. Jika ada konten atau tautan di situs ini yang melanggar hak ciptamu, silakan kirim pemberitahuan penghapusan yang valid.
        </p>

        <div className="mt-10 space-y-9 border-t border-[#262520] pt-10 text-sm leading-relaxed text-[#A6A295]">
          <section className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              Informasi yang Perlu Disertakan
            </h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Identitas pemilik hak cipta atau pihak resmi yang mewakili.</li>
              <li>URL spesifik pada domain <span className="font-mono text-[#F2F0E8]">mod-apk.ataa.my.id</span> yang diminta untuk ditinjau atau dihapus.</li>
              <li>Bukti kepemilikan atau tautan karya asli yang bersangkutan.</li>
              <li>Alamat email balasan yang aktif untuk konfirmasi tindak lanjut.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              Saluran Pengiriman Laporan
            </h2>
            <div className="rounded-lg border border-[#262520] bg-[#141411] p-5 space-y-2.5">
              <p>
                Email bisnis:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                    'Permintaan DMCA — ataaDEV'
                  )}`}
                  className="font-mono text-xs text-[#C8A45D] underline decoration-[#C8A45D]/40 underline-offset-4 hover:decoration-[#C8A45D]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p>
                Telegram:{' '}
                <a
                  href={SITE_CONFIG.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#F2F0E8] underline decoration-[#3A362C] underline-offset-4 hover:text-[#C8A45D]"
                >
                  {SITE_CONFIG.contact.telegramHandle}
                </a>
              </p>
              <p className="text-xs text-[#787366]">
                Kalau akun kena limit tidak bisa chat, pakai bot{' '}
                <a
                  href={SITE_CONFIG.contact.botUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[#A6A295] underline decoration-[#3A362C] underline-offset-4 hover:text-[#C8A45D]"
                >
                  {SITE_CONFIG.contact.botHandle}
                </a>
                .
              </p>
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
              Catatan Tindak Lanjut
            </h2>
            <p>
              Setelah laporan lengkap diterima dan diverifikasi, entri atau tautan terkait akan ditinjau dan ditindaklanjuti dengan menghapus halaman atau tautan yang bersangkutan dari katalog.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
