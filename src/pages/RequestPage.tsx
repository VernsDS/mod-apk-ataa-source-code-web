import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/mods';
import { usePageSeo } from '../lib/seo';

interface RequestFormState {
  gameName: string;
  version: string;
  playStoreLink: string;
  requestedFeatures: string;
}

export function RequestPage() {
  const [form, setForm] = useState<RequestFormState>({
    gameName: '',
    version: '',
    playStoreLink: '',
    requestedFeatures: '',
  });
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  usePageSeo({
    title: 'Request Mod — ataaDEV',
    description:
      'Kirim permintaan mod APK ke ataaDEV melalui email bisnis atau Telegram resmi. Gunakan bot cadangan jika akun terkena limit.',
    path: '/request',
  });

  const formattedMessage = [
    `Request Mod — ${SITE_CONFIG.brand}`,
    `Nama game: ${form.gameName.trim() || '-'}`,
    `Versi target: ${form.version.trim() || '-'}`,
    `Tautan Play Store: ${form.playStoreLink.trim() || '-'}`,
    `Fitur yang diminta: ${form.requestedFeatures.trim() || '-'}`,
  ].join('\n');

  const mailtoUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Request Mod: ${form.gameName.trim() || 'Game Baru'}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Clipboard may be restricted
    }
  };

  const handleCopyDraft = () => {
    if (!form.gameName.trim() || !form.requestedFeatures.trim()) {
      setError('Isi minimal nama game dan fitur yang diminta terlebih dahulu.');
      return;
    }
    setError('');
    handleCopy(formattedMessage, 'draft');
  };

  const handleMailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.gameName.trim() || !form.requestedFeatures.trim()) {
      setError('Isi minimal nama game dan fitur yang diminta terlebih dahulu.');
      return;
    }
    setError('');
    window.location.href = mailtoUrl;
  };

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#C8A45D]">Permintaan &amp; kontak</p>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight text-[#F2F0E8]">
            Request Mod
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#A6A295]">
            Susun detail game yang ingin direquest di bawah ini, lalu kirim lewat email bisnis atau salin pesan untuk dikirim ke Telegram resmi.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Request Form */}
          <form
            onSubmit={handleMailSubmit}
            noValidate
            className="space-y-5 rounded-lg border border-[#262520] bg-[#141411] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-2">
              <label htmlFor="gameName" className="block text-sm font-medium text-[#F2F0E8]">
                Nama game <span className="text-[#C8A45D]">*</span>
              </label>
              <input
                id="gameName"
                type="text"
                value={form.gameName}
                onChange={(e) => setForm({ ...form, gameName: e.target.value })}
                placeholder="Contoh: Orang Susah Simulator Indonesia"
                className="h-11 w-full rounded-md border border-[#3A362C] bg-[#0B0B09] px-3.5 text-sm text-[#F2F0E8] placeholder:text-[#787366] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="version" className="block text-sm font-medium text-[#F2F0E8]">
                  Versi game
                </label>
                <input
                  id="version"
                  type="text"
                  value={form.version}
                  onChange={(e) => setForm({ ...form, version: e.target.value })}
                  placeholder="Contoh: v0.1.14"
                  className="h-11 w-full rounded-md border border-[#3A362C] bg-[#0B0B09] px-3.5 font-mono text-sm text-[#F2F0E8] placeholder:text-[#787366] focus:border-[#C8A45D] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="playStoreLink" className="block text-sm font-medium text-[#F2F0E8]">
                  Tautan Play Store
                </label>
                <input
                  id="playStoreLink"
                  type="url"
                  value={form.playStoreLink}
                  onChange={(e) => setForm({ ...form, playStoreLink: e.target.value })}
                  placeholder="https://play.google.com/store/..."
                  className="h-11 w-full rounded-md border border-[#3A362C] bg-[#0B0B09] px-3.5 font-mono text-sm text-[#F2F0E8] placeholder:text-[#787366] focus:border-[#C8A45D] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="requestedFeatures"
                className="block text-sm font-medium text-[#F2F0E8]"
              >
                Fitur yang diminta <span className="text-[#C8A45D]">*</span>
              </label>
              <textarea
                id="requestedFeatures"
                rows={4}
                value={form.requestedFeatures}
                onChange={(e) =>
                  setForm({ ...form, requestedFeatures: e.target.value })
                }
                placeholder="Tuliskan fitur mod yang diharapkan secara singkat dan jelas."
                className="w-full rounded-md border border-[#3A362C] bg-[#0B0B09] px-3.5 py-3 text-sm text-[#F2F0E8] placeholder:text-[#787366] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#C8A45D]">
                {error}
              </p>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#C8A45D] px-5 py-2.5 text-sm font-semibold text-[#090908] transition-colors duration-150 hover:bg-[#D8B774] cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                <span>Kirim via Email Bisnis</span>
              </button>
              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#3A362C] px-5 py-2.5 text-sm font-medium text-[#F2F0E8] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D] cursor-pointer"
              >
                {copiedKey === 'draft' ? (
                  <>
                    <Check className="h-4 w-4 text-[#C8A45D]" />
                    <span>Pesan Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Salin untuk Telegram</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs leading-relaxed text-[#787366]">
              Formulir ini tidak menyimpan data ke server. Tombol email membuka aplikasi email perangkatmu langsung ke <span className="font-mono text-[#A6A295]">{SITE_CONFIG.contact.email}</span>.
            </p>
          </form>

          {/* Direct Contact Column */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#262520] bg-[#141411] p-6 space-y-5">
              <h2 className="font-display text-lg font-semibold text-[#F2F0E8]">
                Kontak Resmi
              </h2>

              <div className="space-y-4 divide-y divide-[#262520] text-sm">
                <div className="pt-0">
                  <p className="text-xs text-[#787366]">Email bisnis</p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="break-all font-mono text-xs text-[#F2F0E8] hover:text-[#C8A45D] transition-colors"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(SITE_CONFIG.contact.email, 'email')}
                      aria-label="Salin email bisnis"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#262520] text-[#A6A295] hover:border-[#C8A45D] hover:text-[#C8A45D]"
                    >
                      {copiedKey === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-[#C8A45D]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-[#787366]">Telegram utama</p>
                  <a
                    href={SITE_CONFIG.contact.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-sm text-[#F2F0E8] underline decoration-[#3A362C] underline-offset-4 hover:text-[#C8A45D] hover:decoration-[#C8A45D]"
                  >
                    <span>{SITE_CONFIG.contact.telegramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-[#787366]">Jalur cadangan</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A6A295]">
                    Kalau akun kena limit tidak bisa chat, pakai bot{' '}
                    <a
                      href={SITE_CONFIG.contact.botUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#C8A45D] underline decoration-[#C8A45D]/40 underline-offset-4 hover:decoration-[#C8A45D]"
                    >
                      <span>{SITE_CONFIG.contact.botHandle}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
