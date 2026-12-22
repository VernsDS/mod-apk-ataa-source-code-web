import { useRef, useState } from 'react';
import { Check, Copy, FileCheck2, ShieldAlert, Upload } from 'lucide-react';

interface ShaVerifierProps {
  expectedHash: string;
}

type VerifyStatus =
  | { state: 'idle' }
  | { state: 'hashing'; fileName: string; fileSize: number }
  | { state: 'match'; fileName: string; fileSize: number; hash: string }
  | { state: 'mismatch'; fileName: string; fileSize: number; hash: string }
  | { state: 'error'; message: string };

const COMMANDS = [
  {
    id: 'linux',
    label: 'Linux / Termux',
    cmd: (hash: string) => `sha256sum nama-file.apk\n# cocokkan dengan:\n# ${hash}`,
  },
  {
    id: 'powershell',
    label: 'Windows PowerShell',
    cmd: (hash: string) =>
      `Get-FileHash -Algorithm SHA256 .\\nama-file.apk\n# cocokkan dengan:\n# ${hash}`,
  },
] as const;

export function ShaVerifier({ expectedHash }: ShaVerifierProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [verify, setVerify] = useState<VerifyStatus>({ state: 'idle' });
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore if clipboard is blocked
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!window.crypto?.subtle) {
      setVerify({
        state: 'error',
        message: 'Browser ini tidak mendukung Web Crypto API untuk cek SHA-256 lokal.',
      });
      return;
    }

    setVerify({ state: 'hashing', fileName: file.name, fileSize: file.size });

    try {
      const buffer = await file.arrayBuffer();
      const digest = await window.crypto.subtle.digest('SHA-256', buffer);
      const hashHex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

      if (hashHex.toLowerCase() === expectedHash.toLowerCase()) {
        setVerify({
          state: 'match',
          fileName: file.name,
          fileSize: file.size,
          hash: hashHex,
        });
      } else {
        setVerify({
          state: 'mismatch',
          fileName: file.name,
          fileSize: file.size,
          hash: hashHex,
        });
      }
    } catch {
      setVerify({
        state: 'error',
        message: 'Gagal membaca file APK. Pastikan file dapat diakses dan coba lagi.',
      });
    } finally {
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Hash Resmi */}
      <div className="rounded-lg border border-[#262520] bg-[#141411] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-[#A6A295]">SHA-256 resmi</span>
          <button
            type="button"
            onClick={() => handleCopy(expectedHash, 'hash')}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-[#3A362C] px-3 py-1.5 font-mono text-xs text-[#F2F0E8] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D]"
          >
            {copiedId === 'hash' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#C8A45D]" />
                <span>Disalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Salin Hash</span>
              </>
            )}
          </button>
        </div>
        <p className="mt-3 break-all font-mono text-xs leading-relaxed text-[#F2F0E8] sm:text-sm">
          {expectedHash}
        </p>
      </div>

      {/* Pemeriksa Lokal Web Crypto */}
      <div className="rounded-lg border border-[#262520] bg-[#0F0F0D] p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h3 className="font-display text-base font-semibold text-[#F2F0E8]">
              Cek integritas file langsung di browser
            </h3>
            <p className="text-sm text-[#A6A295]">
              Pilih file APK yang sudah diunduh. Pemeriksaan berjalan lokal di perangkatmu tanpa mengunggah file ke server.
            </p>
          </div>
          <label className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border border-[#C8A45D] px-4 py-2 text-xs font-semibold text-[#C8A45D] transition-colors duration-150 hover:bg-[#C8A45D] hover:text-[#090908] whitespace-nowrap">
            <Upload className="h-3.5 w-3.5" />
            <span>Pilih File APK</span>
            <input
              ref={inputRef}
              type="file"
              accept=".apk,application/vnd.android.package-archive,*/*"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
        </div>

        {verify.state !== 'idle' && (
          <div className="mt-5 border-t border-[#262520] pt-4 text-sm">
            {verify.state === 'hashing' && (
              <p className="font-mono text-xs text-[#A6A295]">
                Menghitung SHA-256 untuk {verify.fileName} ({verify.fileSize.toLocaleString('id-ID')} byte)...
              </p>
            )}

            {verify.state === 'match' && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-medium text-[#C8A45D]">
                  <FileCheck2 className="h-4 w-4 shrink-0" />
                  <span>Cocok — File asli sesuai rilis ataaDEV</span>
                </div>
                <p className="font-mono text-xs text-[#A6A295]">
                  {verify.fileName} · {verify.fileSize.toLocaleString('id-ID')} byte
                </p>
                <p className="break-all font-mono text-xs text-[#787366]">{verify.hash}</p>
              </div>
            )}

            {verify.state === 'mismatch' && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-medium text-[#F2F0E8]">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-[#C8A45D]" />
                  <span>Tidak cocok — Hash file berbeda dari rilis resmi</span>
                </div>
                <p className="font-mono text-xs text-[#A6A295]">
                  {verify.fileName} · {verify.fileSize.toLocaleString('id-ID')} byte
                </p>
                <p className="break-all font-mono text-xs text-[#A6A295]">
                  Hasil: {verify.hash}
                </p>
                <p className="text-xs text-[#787366]">
                  Disarankan tidak memasang file ini dan mengunduh ulang dari tautan resmi di halaman ini.
                </p>
              </div>
            )}

            {verify.state === 'error' && (
              <p className="text-xs text-[#A6A295]">{verify.message}</p>
            )}
          </div>
        )}
      </div>

      {/* Perintah Terminal */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {COMMANDS.map((item) => {
          const text = item.cmd(expectedHash);
          return (
            <div
              key={item.id}
              className="rounded-lg border border-[#262520] bg-[#141411] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#A6A295]">{item.label}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(text, item.id)}
                  className="inline-flex h-8 items-center gap-1.5 rounded border border-[#262520] px-2.5 font-mono text-[11px] text-[#A6A295] transition-colors duration-150 hover:border-[#C8A45D] hover:text-[#C8A45D]"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3 w-3 text-[#C8A45D]" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-[#F2F0E8]">
                <code>{text}</code>
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
