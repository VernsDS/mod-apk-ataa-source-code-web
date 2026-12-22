export const SITE_CONFIG = {
  brand: 'ataaDEV',
  siteTitle: 'ataaDEV · Katalog APK Mod',
  siteDescription:
    'Katalog rilis APK mod kurasi ataaDEV. Cek versi, ukuran byte, hash SHA-256 lokal, panduan instalasi aman, dan unduh langsung tanpa ribet.',
  canonicalBase: 'https://mod-apk.ataa.my.id',
  backdropImage: '/src/assets/images/backdrop_obsidian_gold_1797938627015.jpg',
  contact: {
    email: 'business.ataadev.id@gmail.com',
    telegramHandle: '@colimuuluu',
    telegramUrl: 'https://t.me/colimuuluu',
    botHandle: '@Rapzxoffc_bot',
    botUrl: 'https://t.me/Rapzxoffc_bot',
  },
  creatorNote: 'made by ataaa · made just for fun',
} as const;

export interface ModFeatureItem {
  id: string;
  title: string;
  summary: string;
  meta?: string;
  activationTitle?: string;
  activationSteps?: string[];
}

export interface ModRelease {
  slug: string;
  name: string;
  shortName: string;
  category: 'Simulator' | 'Survival';
  modBy?: string;
  version?: string;
  versionCode?: number;
  buildNote?: string;
  sizeBytes?: number;
  sizeBytesFormatted?: string;
  sizeMBLabel?: string;
  sizeMiBLabel?: string;
  sha256?: string;
  platform?: string;
  downloadUrl: string;
  downloadMode?: 'redirect' | 'direct';
  coverImage: string;
  coverAlt: string;
  objectPosition?: 'top' | 'center';
  tagline: string;
  loadingLines?: string[];
  features: ModFeatureItem[];
}

export const MOD_CATALOG: ModRelease[] = [
  {
    slug: 'orang-susah-prabowo',
    name: 'ORANG SUSAH SIMULATOR INDONESIA MOD PRABOWO',
    shortName: 'Orang Susah Simulator · Mod Prabowo',
    category: 'Simulator',
    version: 'v0.1.14',
    versionCode: 14,
    buildNote: 'Build tahap 9',
    sizeBytes: 182892155,
    sizeBytesFormatted: '182.892.155 byte',
    sizeMBLabel: '182,89 MB',
    sizeMiBLabel: '174,42 MiB',
    sha256: 'b0f8280e456ab471535eefc0cc0da9f8fccb7a447658864365b79da19920616d',
    platform: 'Android APK',
    downloadUrl:
      'https://drive.usercontent.google.com/download?id=1huK9tIEo3ZF7RHcWbM7z5_AEklvNYvja&export=download&confirm=t',
    downloadMode: 'redirect',
    coverImage: '/assets/aistudio/image_24c960bf.png',
    coverAlt:
      'Ikon APK Orang Susah Simulator Indonesia Mod Prabowo menampilkan karakter bertopi abu-abu membawa karung dengan latar gerobak dan Monas.',
    objectPosition: 'top',
    tagline:
      'Modifikasi simulator kehidupan lokal dengan skin Prabowo Presiden & Teddy Seskab, tombol pengawal Teddy, menu Settings Mods, Kebun Sawit, dan ekspor impor save.',
    loadingLines: ['made by ataaa', 'please wait a moment..', 'made just for fun'],
    features: [
      {
        id: 'skin-prabowo-presiden',
        title: 'Prabowo Presiden',
        summary:
          'Skin ID 15 seharga Rp1 dengan darah 750, serangan punch ompreng MBG damage 60, serta respons NPC yang segan menyebut Presiden.',
        meta: 'Skin ID 15 · Rp1 · Darah 750 · Damage 60',
        activationTitle: 'Cara mengaktifkan skin Prabowo Presiden',
        activationSteps: [
          'Buka permainan dan masuk ke menu pemilihan skin atau toko karakter.',
          'Cari entri Prabowo Presiden dengan ID 15 (harga tertera Rp1).',
          'Beli dan pakai skin tersebut untuk mengaktifkan darah 750 serta efek NPC segan dengan sebutan Presiden.',
          'Gunakan tombol pukul di gameplay untuk memicu animasi dan damage ompreng MBG sebesar 60.',
        ],
      },
      {
        id: 'skin-teddy-seskab',
        title: 'Teddy Seskab',
        summary: 'Skin karakter Teddy Seskab ID 16 dengan harga Rp2.',
        meta: 'Skin ID 16 · Rp2',
        activationTitle: 'Cara mengaktifkan skin Teddy Seskab',
        activationSteps: [
          'Masuk ke menu skin karakter di dalam game.',
          'Pilih Teddy Seskab pada indeks ID 16.',
          'Lakukan pembelian sebesar Rp2 lalu tekan Pakai untuk langsung menggunakan skin.',
        ],
      },
      {
        id: 'tombol-teddy',
        title: 'Tombol Teddy',
        summary:
          'Kontrol cepat untuk Teddy dengan aksi spawn, despawn, follow, tameng, dan duel. Memiliki darah 10.000 dengan rangkaian serangan 31, 31, 50.',
        meta: 'Darah 10.000 · Mukul 31, 31, 50',
        activationTitle: 'Cara menggunakan tombol aksi Teddy',
        activationSteps: [
          'Saat sudah berada di dunia permainan, temukan tombol Teddy pada layar kontrol.',
          'Tekan spawn untuk memanggil Teddy ke dekat karakter dan despawn untuk menghilangkannya.',
          'Pilih follow agar Teddy mengikuti pergerakan, tameng untuk mode perlindungan, atau duel untuk bertarung.',
          'Dalam mode serang, Teddy memiliki darah 10.000 dengan kombo pukulan 31, 31, dan 50.',
        ],
      },
      {
        id: 'prabowo-id-1',
        title: 'Prabowo (ID 1)',
        summary: 'Item atau entri Prabowo ID 1 seharga Rp20.000 dengan tambahan karisma +50.',
        meta: 'ID 1 · Rp20.000 · Karisma +50',
        activationTitle: 'Cara mengaktifkan Prabowo ID 1',
        activationSteps: [
          'Buka katalog item terkait karakter di dalam permainan.',
          'Pilih Prabowo dengan ID 1 seharga Rp20.000.',
          'Setelah dimiliki atau dipasang, status karisma otomatis bertambah +50.',
        ],
      },
      {
        id: 'permainan-baru',
        title: 'Permainan Baru',
        summary:
          'Memulai save baru langsung dibekali uang tunai Rp20.000.000, perangkat HP iPisang Pro Max RAM 16 GB, dan Bank Baca aktif bersaldo Rp0.',
        meta: 'Tunai Rp20.000.000 · RAM 16 GB · Bank Baca Rp0',
        activationTitle: 'Cara memicu paket awal Permainan Baru',
        activationSteps: [
          'Pada layar utama, pilih opsi Permainan Baru (bukan Lanjutkan Save lama).',
          'Setelah masuk ke kota, periksa dompet untuk memastikan saldo tunai awal Rp20.000.000.',
          'Buka menu HP untuk memakai iPisang Pro Max RAM 16 GB dan cek aplikasi Bank Baca yang sudah aktif dengan saldo Rp0.',
        ],
      },
      {
        id: 'settings-mods',
        title: 'Settings Mods',
        summary:
          'Panel khusus di pengaturan untuk melihat duit save aktif, menambah, mengurangi, mengubah dengan Set Absolut, atau menjalankan Terapkan Paket.',
        meta: 'Lihat · Tambah · Kurang · Set Absolut · Terapkan Paket',
        activationTitle: 'Cara membuka dan memakai Settings Mods',
        activationSteps: [
          'Masuk ke menu Settings / Pengaturan di dalam game lalu buka bagian Mods.',
          'Nominal uang dari save aktif akan langsung ditampilkan pada panel tersebut.',
          'Gunakan tombol tambah atau kurang untuk menyesuaikan selisih nominal, atau Set Absolut untuk menetapkan angka pasti.',
          'Tekan Terapkan Paket jika ingin langsung menerapkan paket preset yang tersedia.',
        ],
      },
      {
        id: 'kebun-sawit',
        title: 'Kebun Sawit',
        summary: 'Akses konten dan fitur area Kebun Sawit di dalam mod.',
        meta: 'Konten in-game',
        activationTitle: 'Cara mengakses Kebun Sawit',
        activationSteps: [
          'Masuk ke sesi permainan yang sudah termuat penuh.',
          'Buka peta atau menu lokasi mod yang tersedia untuk menuju atau mengaktifkan Kebun Sawit.',
        ],
      },
      {
        id: 'ekspor-impor-save',
        title: 'Ekspor impor save',
        summary: 'Pencadangan dan pemulihan data permainan langsung untuk mengamankan progres saat memperbarui versi.',
        meta: 'Backup lokal',
        activationTitle: 'Cara melakukan ekspor dan impor save',
        activationSteps: [
          'Buka menu pengaturan save atau panel mods sebelum menghapus atau memperbarui APK.',
          'Pilih Ekspor untuk menyimpan salinan data progres ke penyimpanan perangkat.',
          'Setelah versi baru terpasang, buka kembali menu yang sama lalu pilih Impor dan arahkan ke file cadangan tersebut.',
        ],
      },
      {
        id: 'utang-toko',
        title: 'Utang toko selalu boleh',
        summary: 'Transaksi utang di toko selalu diizinkan saat berbelanja kebutuhan karakter.',
        meta: 'Transaksi toko',
        activationTitle: 'Cara memakai fitur utang toko',
        activationSteps: [
          'Datangi toko di dalam game dan pilih barang yang diinginkan.',
          'Saat pembayaran, opsi utang akan selalu terbuka dan dapat dipilih langsung.',
        ],
      },
      {
        id: 'harga-motor',
        title: 'Harga tunai motor Rp1',
        summary: 'Seluruh pembelian motor secara tunai ditetapkan menjadi Rp1.',
        meta: 'Tunai Rp1',
        activationTitle: 'Cara membeli motor seharga Rp1',
        activationSteps: [
          'Kunjungi dealer atau menu pembelian motor di dalam game.',
          'Pilih metode pembayaran tunai dan pastikan harga tampil Rp1 sebelum konfirmasi.',
        ],
      },
      {
        id: 'graphics-hd',
        title: 'Graphics HD',
        summary: 'Opsi tampilan grafis HD aktif untuk kejernihan visual yang lebih tajam.',
        meta: 'Pengaturan visual',
        activationTitle: 'Cara memastikan Graphics HD aktif',
        activationSteps: [
          'Buka menu Settings di dalam game dan periksa bagian Graphics.',
          'Pastikan opsi HD terpilih; jika perangkat terasa berat, sesuaikan kembali sesuai kemampuan layar.',
        ],
      },
      {
        id: 'loading-screen',
        title: 'Layar loading kustom',
        summary: 'Menampilkan teks penanda made by ataaa, please wait a moment.., dan made just for fun.',
        meta: 'Identitas rilis',
        activationTitle: 'Kapan layar ini muncul',
        activationSteps: [
          'Teks tampil otomatis saat membuka aplikasi atau memuat perpindahan scene awal tanpa pengaturan tambahan.',
        ],
      },
      {
        id: 'popup-whatsapp',
        title: 'Popup saluran WhatsApp sampai Join',
        summary: 'Popup informasi saluran WhatsApp yang tampil hingga pengguna menekan Join.',
        meta: 'Notifikasi saluran',
        activationTitle: 'Cara melewati popup saluran WhatsApp',
        activationSteps: [
          'Saat popup saluran muncul di awal, baca informasinya lalu tekan tombol Join.',
          'Setelah ditekan, kamu bisa kembali ke aplikasi untuk melanjutkan permainan.',
        ],
      },
    ],
  },
  {
    slug: 'project-deadzone',
    name: 'Project Deadzone Mod APK',
    shortName: 'Project Deadzone Mod APK',
    category: 'Survival',
    modBy: 'hmmodz',
    downloadUrl: 'https://sfl.gl/NYHHKXrP',
    downloadMode: 'direct',
    coverImage: '/assets/aistudio/image_409bd406.png',
    coverAlt:
      'Screenshot gameplay Project Deadzone Mod APK menampilkan linggis, indikator status, peta mini, dan tombol aksi di layar.',
    objectPosition: 'center',
    tagline: 'Unlocked All Feature · Mod by hmmodz.',
    features: [
      {
        id: 'unlocked-all-feature',
        title: 'Unlocked All Feature',
        summary: 'Fitur mod utama pada rilis ini.',
        meta: 'Mod by hmmodz',
      },
    ],
  },
];

export const MOD_CATEGORIES = ['Semua', 'Simulator', 'Survival'] as const;
export type ModCategoryFilter = (typeof MOD_CATEGORIES)[number];

export function getModBySlug(slug: string): ModRelease | undefined {
  return MOD_CATALOG.find((item) => item.slug === slug);
}
