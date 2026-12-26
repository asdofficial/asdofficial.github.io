import type { Lang } from '../context/PreferencesContext';

export type ProjectSlug =
  | 'aeroboost'
  | 'aerodisk'
  | 'aerocast'
  | 'aerocam'
  | 'aeronote'
  | 'layarkata';
export type ProjectCategory = 'windows' | 'mobile' | 'web';

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface InstallMethod {
  id: string;
  platform: string;
  command: string;
  fileSize: string;
  requirement: string;
  sha256: string;
  notes: string;
}

export interface ShortcutItem {
  keys: string[];
  action: string;
  group: string;
}

export interface ReleaseEntry {
  version: string;
  date: string;
  summary: string;
  changes: { type: 'Ditambahkan' | 'Ditingkatkan' | 'Diperbaiki' | 'Added' | 'Improved' | 'Fixed'; text: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArchitectureStep {
  stage: string;
  title: string;
  detail: string;
}

export interface SoftwareProject {
  slug: ProjectSlug;
  name: string;
  tagline: string;
  category: ProjectCategory;
  categoryLabel: string;
  visibilityLabel: string;
  isPrivate: boolean;
  version: string;
  releaseDate: string;
  license: string;
  platforms: string[];
  stackSummary: string;
  repoUrl?: string;
  liveUrl?: string;
  downloadUrl?: string;
  downloadFilename?: string;
  manifestUrl?: string;
  summary: string;
  problemStatement: string;
  highlights: string[];
  features: ProjectFeature[];
  architectureSteps: ArchitectureStep[];
  specs: ProjectSpec[];
  installMethods: InstallMethod[];
  shortcuts: ShortcutItem[];
  releases: ReleaseEntry[];
  faqs: FaqItem[];
}

const PROJECTS_ID: SoftwareProject[] = [
  {
    slug: 'aeroboost',
    name: 'AeroBoost',
    tagline: 'Bantu PC lebih ringan saat main game, lengkap dengan tampilan FPS yang aman.',
    category: 'windows',
    categoryLabel: 'Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v2.3.1',
    releaseDate: '07 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 (64-bit)', 'Windows 11 (64-bit)'],
    stackSummary: 'Aplikasi portabel untuk Windows 10 & 11',
    repoUrl: 'https://github.com/asdofficial/aeroboost',
    downloadUrl: 'https://github.com/asdofficial/aeroboost/releases/latest/download/AeroBoost.exe',
    downloadFilename: 'AeroBoost.exe',
    manifestUrl: 'https://raw.githubusercontent.com/asdofficial/aeroboost/main/docs/product.json',
    summary:
      'Satu file AeroBoost.exe yang tinggal dibuka tanpa install. Kamu bisa lihat FPS, suhu, dan pemakaian RAM saat main game, lalu merapikan setelan Windows yang otomatis balik normal waktu aplikasi ditutup.',
    problemStatement:
      'Banyak aplikasi FPS bikin game online bermasalah karena menyisipkan file ke dalam game. Skrip optimasi lain juga sering mengubah setelan PC secara permanen tanpa mengembalikannya.',
    highlights: [
      'Aman untuk game online karena tidak menyentuh atau menyisipkan file ke dalam game.',
      'Ada Mini HUD tipis di pojok layar, tombol rapikan RAM, dan pantauan suhu PC.',
      'Semua setelan otomatis kembali seperti semula waktu kamu matikan boost atau tutup aplikasi.',
    ],
    features: [
      { title: 'Tampilan FPS yang Aman', description: 'Lihat angka FPS dan kelancaran game secara langsung tanpa mengganggu sistem anti-cheat game online.' },
      { title: 'Otomatis Kembali Normal', description: 'Setelan PC disimpan dulu sebelum boost dinyalakan, lalu dikembalikan otomatis saat kamu selesai bermain.' },
      { title: 'Mini HUD & 3 Pilihan Tema', description: 'Tersedia bar tipis di atas layar dengan 5 pilihan posisi, plus tema Minimal, Performance, dan Dashboard.' },
      { title: 'Rapikan RAM Tanpa Tutup Aplikasi', description: 'Kurangi pemakaian RAM dari aplikasi yang sedang diam tanpa bikin program yang kamu buka ikut tertutup.' },
    ],
    architectureSteps: [
      { stage: '01 · Simpan', title: 'Catat Setelan Awal', detail: 'Menyimpan kondisi awal Windows sebelum mode game dinyalakan.' },
      { stage: '02 · Pantau', title: 'Baca FPS & Suhu', detail: 'Menampilkan angka FPS, CPU, GPU, dan RAM langsung di layar.' },
      { stage: '03 · Tampil', title: 'Pilih Gaya HUD', detail: 'Pakai tema penuh atau Mini HUD tipis di pojok layar.' },
      { stage: '04 · Pulih', title: 'Balik Seperti Semula', detail: 'Setelan otomatis kembali normal saat aplikasi ditutup.' },
    ],
    specs: [
      { label: 'Versi Terbaru', value: 'v2.3.1 (07 Des 2026)' },
      { label: 'Ukuran File', value: '17,92 MB (AeroBoost.exe)' },
      { label: 'Cara Pakai', value: 'Langsung buka (tanpa install)' },
      { label: 'Keamanan Game', value: 'Aman untuk game online' },
      { label: 'Hak Akses', value: 'Normal (Admin hanya opsional)' },
      { label: 'Lisensi', value: 'MIT (Gratis & terbuka)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'File Portabel (.exe)',
        command: 'Get-FileHash .\\AeroBoost.exe -Algorithm SHA256',
        fileSize: '17,92 MB (AeroBoost.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '5feaa7204c5031860bc8209741a6146e9ffe124d5ceb33869ad0a3d8ef94c1f5',
        notes: 'Unduh AeroBoost.exe dari GitHub Releases lalu langsung buka. Perintah di atas opsional untuk mengecek keaslian file.',
      },
      {
        id: 'powershell',
        platform: 'Unduh via PowerShell',
        command:
          'Invoke-WebRequest -Uri "https://github.com/asdofficial/aeroboost/releases/latest/download/AeroBoost.exe" -OutFile "AeroBoost.exe"\nGet-FileHash .\\AeroBoost.exe -Algorithm SHA256',
        fileSize: '17,92 MB (unduh langsung)',
        requirement: 'Windows PowerShell',
        sha256: '5feaa7204c5031860bc8209741a6146e9ffe124d5ceb33869ad0a3d8ef94c1f5',
        notes: 'Unduh versi terbaru langsung dari terminal dan sekalian cek kode filenya.',
      },
      {
        id: 'source',
        platform: 'Lihat Kode Sumber',
        command: 'git clone https://github.com/asdofficial/aeroboost.git\ncd aeroboost',
        fileSize: 'Kode sumber',
        requirement: 'Python 3.11+, Windows 10/11',
        sha256: 'Cek rilis v2.3.1 di GitHub',
        notes: 'Panduan lengkap tersedia di halaman repositori AeroBoost.',
      },
    ],
    shortcuts: [
      { keys: ['Mode', 'Minimal'], action: 'Tampilan kecil di pojok layar saat bermain', group: 'Tema' },
      { keys: ['Mode', 'Performance'], action: 'Lihat grafik kelancaran game dan FPS terendah', group: 'Tema' },
      { keys: ['Mode', 'Dashboard'], action: 'Ringkasan status PC dan performa dalam satu layar', group: 'Tema' },
      { keys: ['Mini', 'HUD'], action: 'Bar tipis di atas game dengan 5 pilihan posisi', group: 'Layar' },
      { keys: ['Boost', 'Toggle'], action: 'Nyalakan atau kembalikan setelan PC ke normal', group: 'Kontrol' },
      { keys: ['Trim', 'RAM'], action: 'Rapikan pemakaian RAM tanpa menutup aplikasi', group: 'Kontrol' },
    ],
    releases: [
      {
        version: 'v2.3.1',
        date: '07 Desember 2026',
        summary: 'Perbaikan pembacaan FPS dan pemulihan setelan saat aplikasi ditutup.',
        changes: [
          { type: 'Ditingkatkan', text: 'Tampilan FPS dan pengembalian setelan PC kini lebih stabil.' },
          { type: 'Ditambahkan', text: 'Info versi dan tautan unduhan resmi yang rapi di halaman rilis.' },
        ],
      },
      {
        version: 'v2.3.0',
        date: '07 Desember 2026',
        summary: 'Hadir 3 pilihan tema tampilan (Minimal, Performance, Dashboard).',
        changes: [
          { type: 'Ditambahkan', text: 'Pilihan tema Minimal, Performance, dan Dashboard.' },
          { type: 'Ditingkatkan', text: 'Tetap jalan nyaman meski dibuka tanpa akses Administrator.' },
        ],
      },
    ],
    faqs: [
      { question: 'Apakah aman dipakai saat main Valorant atau Genshin Impact?', answer: 'Ya. AeroBoost tidak menyisipkan file apa pun ke dalam game, sehingga aman dipakai di game online.' },
      { question: 'Apakah harus dibuka sebagai Administrator?', answer: 'Tidak wajib. Aplikasi tetap jalan sebagai pengguna biasa.' },
      { question: 'Bagaimana kalau mau mengembalikan setelan Windows?', answer: 'Cukup matikan tombol boost atau tutup aplikasinya. Semuanya kembali otomatis.' },
    ],
  },
  {
    slug: 'aerodisk',
    name: 'AeroDisk',
    tagline: 'Cek apa yang bikin disk penuh, bersihkan file sampah, dan pantau kesehatan PC.',
    category: 'windows',
    categoryLabel: 'Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v1.1.0',
    releaseDate: '20 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 (64-bit)', 'Windows 11 (64-bit)'],
    stackSummary: 'Cepat, aman, dan jalan offline di Windows',
    repoUrl: 'https://github.com/asdofficial/aerodisk',
    downloadUrl: 'https://github.com/asdofficial/aerodisk/releases/latest/download/AeroDisk.exe',
    downloadFilename: 'AeroDisk.exe',
    manifestUrl: 'https://raw.githubusercontent.com/asdofficial/aerodisk/main/docs/product.json',
    summary:
      'Aplikasi Windows untuk melihat folder mana yang paling banyak memakan ruang, membersihkan file sampah dengan aman, mengecek program mencurigakan di latar belakang, dan mencari tahu penyebab PC error atau restart sendiri.',
    problemStatement:
      'Susah mengetahui kenapa drive C tiba-tiba penuh. Banyak aplikasi pembersih malah menghapus file penting atau ikut mengunduh ulang file dari OneDrive.',
    highlights: [
      'Peta visual warna yang langsung menunjukkan folder paling besar, tanpa perlu scan ulang saat dibuka.',
      'Bisa cek program mencurigakan yang jalan diam-diam dan bantu bersihkan dengan aman lewat Recycle Bin.',
      'Tersedia 4 pilihan tema, 8 optimasi ringan yang bisa dibatalkan, dan info penyebab error/crash PC.',
    ],
    features: [
      { title: 'Peta Ruang Penyimpanan', description: 'Lihat folder dan file paling besar dengan kotak warna yang mudah dipahami, tanpa memicu unduhan file OneDrive.' },
      { title: 'Cek Keamanan Offline', description: 'Bantu mendeteksi aplikasi atau proses mencurigakan yang jalan di latar belakang, lengkap dengan tombol scan Windows Defender.' },
      { title: 'Optimasi Windows yang Aman', description: '8 pilihan optimasi yang selalu dicadangkan lebih dulu dan menolak pengaturan berisiko pada PC ber-RAM kecil.' },
      { title: 'Cek Error & Perbaikan PC', description: 'Lihat riwayat crash 30 hari terakhir dalam bahasa yang mudah dimengerti plus tombol perbaikan bawaan Windows.' },
    ],
    architectureSteps: [
      { stage: '01 · Pilih Drive', title: 'Mulai Scan Cepat', detail: 'Pilih drive C atau drive lain yang ingin kamu periksa.' },
      { stage: '02 · Lihat Peta', title: 'Cari Folder Besar', detail: 'Klik kotak warna di layar untuk langsung membuka isi folder.' },
      { stage: '03 · Bersihkan', title: 'Buang File Sampah', detail: 'Pilih file yang jelas aman, lalu pindahkan ke Recycle Bin.' },
      { stage: '04 · Cek PC', title: 'Keamanan & Error', detail: 'Periksa aplikasi mencurigakan atau lihat riwayat crash PC.' },
    ],
    specs: [
      { label: 'Versi Terbaru', value: 'v1.1.0 (20 Des 2026)' },
      { label: 'Ukuran File', value: '11,77 MB (portabel) / 3,08 MB (setup)' },
      { label: 'Cara Pakai', value: 'Tersedia versi langsung buka & installer' },
      { label: 'Pilihan Tema', value: '4 tema (terang dan gelap)' },
      { label: 'Koneksi Internet', value: 'Tidak perlu (100% offline)' },
      { label: 'Lisensi', value: 'MIT (Gratis & terbuka)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'File Portabel (.exe)',
        command: 'Get-FileHash .\\AeroDisk.exe -Algorithm SHA256',
        fileSize: '11,77 MB (AeroDisk.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: 'dd6c0878c863328adbb8c6eb10d41ba7f55b45e046667cfe5a82570ee673f384',
        notes: 'Unduh AeroDisk.exe dari GitHub Releases lalu langsung jalankan tanpa install.',
      },
      {
        id: 'installer',
        platform: 'Installer Windows (.exe)',
        command: 'Get-FileHash .\\AeroDisk_1.1.0_x64-setup.exe -Algorithm SHA256',
        fileSize: '3,08 MB (AeroDisk_1.1.0_x64-setup.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '77609a9ec775b1a7885cd1180d75209b5ef1a52553d3058c184c49d695a59cb7',
        notes: 'Versi installer kecil dengan shortcut otomatis di Start Menu.',
      },
      {
        id: 'source',
        platform: 'Lihat Kode Sumber',
        command: 'git clone https://github.com/asdofficial/aerodisk.git\ncd aerodisk && npm install && npm run tauri build',
        fileSize: 'Kode sumber',
        requirement: 'Rust, Node.js 20+, Windows 10/11',
        sha256: 'Cek file SHA256SUMS.txt di rilis v1.1.0',
        notes: 'Seluruh kode dan panduan tersedia terbuka di GitHub.',
      },
    ],
    shortcuts: [
      { keys: ['Scan', 'Drive'], action: 'Mulai cek isi drive yang dipilih', group: 'Utama' },
      { keys: ['Theme', '4 Mode'], action: 'Ganti tampilan terang atau gelap sesuai selera', group: 'Tampilan' },
      { keys: ['Security', 'Guard'], action: 'Cek proses mencurigakan dan jalankan Windows Defender', group: 'Keamanan' },
      { keys: ['System', 'Repair'], action: 'Lihat riwayat crash 30 hari dan menu perbaikan Windows', group: 'Perawatan' },
    ],
    releases: [
      {
        version: 'v1.1.0',
        date: '20 Desember 2026',
        summary: 'Tambah 4 tema tampilan, fitur cek keamanan offline, optimasi aman, dan cek riwayat crash.',
        changes: [
          { type: 'Ditambahkan', text: 'Fitur cek keamanan offline untuk proses aktif dan pemicu scan Windows Defender.' },
          { type: 'Ditambahkan', text: '8 optimasi Windows yang bisa dibatalkan plus cek riwayat crash 30 hari terakhir.' },
          { type: 'Ditambahkan', text: '4 tema tampilan terang dan gelap.' },
        ],
      },
      {
        version: 'v1.0.1',
        date: '14 Desember 2026',
        summary: 'Tambah tombol cek pembaruan di menu About.',
        changes: [{ type: 'Ditambahkan', text: 'Cek versi baru langsung dari aplikasi jika diinginkan.' }],
      },
    ],
    faqs: [
      { question: 'Apakah file OneDrive saya bakal ikut terunduh saat di-scan?', answer: 'Tidak. AeroDisk hanya membaca ukuran file di komputer tanpa mengunduh file yang masih tersimpan di cloud.' },
      { question: 'Apakah fitur optimasinya aman untuk laptop?', answer: 'Aman. Semua setelan dicadangkan dulu dan perubahan yang berisiko di PC kecil otomatis ditahan.' },
    ],
  },
  {
    slug: 'aerocast',
    name: 'AeroCast',
    tagline: 'Lihat dan kontrol layar PC dari browser HP atau laptop lain tanpa install aplikasi.',
    category: 'windows',
    categoryLabel: 'Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v0.1.7',
    releaseDate: '17 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 / 11 (Host)', 'Browser HP / Laptop'],
    stackSummary: 'Cukup scan QR dari browser',
    repoUrl: 'https://github.com/asdofficial/aerocast',
    downloadUrl: 'https://github.com/asdofficial/aerocast/releases/latest/download/Setup_AeroCast.exe',
    downloadFilename: 'Setup_AeroCast.exe',
    summary:
      'Ubah PC Windows kamu supaya bisa dilihat dan dikontrol lewat browser HP atau laptop lain. Cukup scan QR code, masukkan PIN 6 digit yang muncul di layar, dan kamu sudah bisa pakai mouse, keyboard, sampai dengar suara PC.',
    problemStatement:
      'Mengontrol PC dari HP biasanya ribet karena harus install aplikasi di HP dan laptop sekaligus, serta sering patah-patah di layar sentuh.',
    highlights: [
      'Tampilan mulus hingga 60 FPS langsung di browser HP tanpa perlu install aplikasi di HP.',
      'Pakai PIN 6 digit acak baru setiap sesi dan langsung nyambung ulang setelah HP bangun dari tidur.',
      'Bisa dipakai di Wi-Fi rumah maupun dari luar rumah, lengkap dengan suara PC ke HP.',
    ],
    features: [
      { title: 'Mulus di Laptop & HP', description: 'Tampilan layar PC mengalir cepat dengan pilihan 15, 30, 45, atau 60 FPS sesuai kecepatan koneksi kamu.' },
      { title: 'Aman dengan PIN 6 Digit', description: 'Setiap kali sesi dibuka, PIN baru dibuat otomatis supaya orang lain tidak bisa sembarangan masuk.' },
      { title: 'Nyaman untuk Layar Sentuh', description: 'Tombol navigasi rapi di HP, bisa cubit untuk zoom, dan langsung nyambung lagi kalau layar HP sempat mati.' },
      { title: 'Suara PC Ikut Masuk', description: 'Suara dari PC bisa langsung terdengar di browser HP, dan layar PC tidak ikut tidur selama sesi jalan.' },
    ],
    architectureSteps: [
      { stage: '01 · Buka PC', title: 'Jalankan AeroCast', detail: 'Aplikasi di Windows akan menampilkan QR code dan PIN 6 digit.' },
      { stage: '02 · Scan QR', title: 'Buka di Browser HP', detail: 'Pindai QR code pakai kamera HP, langsung terbuka di Safari atau Chrome.' },
      { stage: '03 · Isi PIN', title: 'Masuk dengan Aman', detail: 'Masukkan PIN 6 digit yang tampil di layar PC kamu.' },
      { stage: '04 · Kontrol', title: 'Siap Dipakai', detail: 'Gerakkan kursor, ketik, zoom, dan dengar suara PC dari HP.' },
    ],
    specs: [
      { label: 'Versi Terbaru', value: 'v0.1.7 (17 Des 2026)' },
      { label: 'Ukuran Installer', value: '61,45 MB (Setup_AeroCast.exe)' },
      { label: 'Kecepatan Layar', value: 'Pilihan 15 / 30 / 45 / 60 FPS' },
      { label: 'Keamanan', value: 'PIN 6 digit acak tiap sesi' },
      { label: 'Suara & Kontrol', value: 'Suara PC ke HP, sentuh, mouse, keyboard' },
      { label: 'Lisensi', value: 'MIT (Gratis & terbuka)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Installer Windows (.exe)',
        command: 'Get-FileHash .\\Setup_AeroCast.exe -Algorithm SHA256',
        fileSize: '61,45 MB (Setup_AeroCast.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: 'd83d6d7145bcc75f004b942a269b5d3b47cac9fcf6aa5cab7ce813996c5ab22d',
        notes: 'Unduh Setup_AeroCast.exe lalu pasang seperti aplikasi Windows biasa.',
      },
      {
        id: 'launcher',
        platform: 'Buka via File .bat',
        command: 'git clone https://github.com/asdofficial/aerocast.git\ncd aerocast && .\\Run` AeroCast.bat',
        fileSize: 'Kode sumber',
        requirement: 'Python 3.10+, Windows 10/11',
        sha256: 'Cek file Setup_AeroCast.exe.sha256 di rilis v0.1.7',
        notes: 'File Run AeroCast.bat akan menyiapkan kebutuhan otomatis saat pertama kali dibuka.',
      },
      {
        id: 'source',
        platform: 'Lihat Kode Sumber',
        command: 'npm install && npm run build\npip install -r requirements.txt && python app.py',
        fileSize: 'Kode sumber',
        requirement: 'Node.js 20+, Python 3.10+',
        sha256: 'Cek rilis v0.1.7 di GitHub',
        notes: 'Panduan pemakaian bahasa Indonesia ada di file PANDUAN_PAKAI.md.',
      },
    ],
    shortcuts: [
      { keys: ['PIN', '6-Digit'], action: 'Kode masuk acak baru tiap kali sesi dimulai', group: 'Keamanan' },
      { keys: ['FPS', '15-60'], action: 'Atur kehalusan layar langsung dari tombol di bawah', group: 'Layar' },
      { keys: ['Sambung', 'Ulang'], action: 'Kembali tersambung otomatis setelah HP bangun dari tidur', group: 'Koneksi' },
      { keys: ['Suara'], action: 'Nyalakan atau matikan suara PC di HP', group: 'Audio' },
    ],
    releases: [
      {
        version: 'v0.1.7',
        date: '17 Desember 2026',
        summary: 'Perbaikan ikon shortcut di Start Menu dan Desktop.',
        changes: [{ type: 'Diperbaiki', text: 'Ikon aplikasi kini tampil tajam di Start Menu dan Desktop (termasuk OneDrive).' }],
      },
      {
        version: 'v0.1.6',
        date: '17 Desember 2026',
        summary: 'Layar jauh lebih mulus, tampilan HP lebih rapi, dan keamanan sesi ditingkatkan.',
        changes: [
          { type: 'Ditambahkan', text: 'Pilihan 15 / 30 / 45 / 60 FPS yang mulus di laptop maupun HP.' },
          { type: 'Ditingkatkan', text: 'Tombol navigasi HP lebih rapi dan otomatis nyambung ulang setelah layar mati.' },
          { type: 'Ditingkatkan', text: 'PIN acak 6 digit baru tiap sesi untuk keamanan.' },
        ],
      },
    ],
    faqs: [
      { question: 'Harus install aplikasi di HP?', answer: 'Tidak. Cukup scan QR code dan buka di Safari atau Chrome.' },
      { question: 'Apakah PIN-nya selalu sama?', answer: 'Tidak. Sejak v0.1.6 PIN 6 digit selalu dibuat acak setiap kali kamu mulai sesi baru.' },
    ],
  },
  {
    slug: 'aerocam',
    name: 'Aerocam',
    tagline: 'Pakai kamera dan mikrofon HP jadi webcam Windows tanpa watermark.',
    category: 'windows',
    categoryLabel: 'Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v1.0.6',
    releaseDate: '21 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 / 11', 'iPhone Safari / Android Chrome'],
    stackSummary: 'Hubungkan kamera HP lewat scan QR',
    repoUrl: 'https://github.com/asdofficial/aerocam',
    downloadUrl: 'https://github.com/asdofficial/aerocam/releases/latest/download/Aerocam_1.0.6_x64-setup.exe',
    downloadFilename: 'Aerocam_1.0.6_x64-setup.exe',
    summary:
      'Gunakan kamera iPhone (Safari) atau Android (Chrome) sebagai webcam dan mikrofon di PC Windows lewat scan QR. Kualitasnya jernih sampai 4K 60fps tanpa watermark, dan langsung terbaca di Zoom, Google Meet, Discord, serta OBS.',
    problemStatement:
      'Banyak aplikasi webcam HP membatasi kualitas video, menempelkan watermark di versi gratis, dan memaksa kita install aplikasi tambahan di HP.',
    highlights: [
      'Tanpa watermark dan bebas pilih kualitas (720p, 1080p, sampai 4K) langsung dari browser HP.',
      'Langsung terbaca sebagai kamera di Zoom, Google Meet, Discord, dan OBS.',
      'Punya 5 gaya tampilan yang bisa diganti cepat serta tombol update satu klik.',
    ],
    features: [
      { title: 'Kamera & Mikrofon Tanpa Watermark', description: 'Scan QR dari iPhone atau Android untuk langsung mengirim video jernih dan suara mikrofon lewat Wi-Fi rumah.' },
      { title: 'Siap di Semua Aplikasi Meeting', description: 'Sekali daftar di awal, Aerocam Virtual Camera langsung muncul di daftar kamera Zoom, Meet, Discord, dan OBS.' },
      { title: '5 Gaya Tampilan', description: 'Pilih tampilan Continuity, Compact HUD, Bento Grid, Hybrid OLED, atau Glass Aurora dengan tombol Ctrl+1 sampai Ctrl+5.' },
      { title: 'Update Satu Klik & Lancar', description: 'Otomatis mengecek versi baru dan tetap lancar dipasang meski browser atau OBS sedang terbuka.' },
    ],
    architectureSteps: [
      { stage: '01 · Buka PC', title: 'Jalankan Aerocam', detail: 'Aktifkan Virtual Camera sekali saja saat pertama kali pakai.' },
      { stage: '02 · Scan QR', title: 'Buka di HP', detail: 'Scan QR pakai kamera HP, lalu izinkan akses kamera dan mikrofon.' },
      { stage: '03 · Sambung', title: 'Otomatis Terhubung', detail: 'Gambar HP langsung tampil jernih di PC lewat Wi-Fi lokal.' },
      { stage: '04 · Meeting', title: 'Pilih di Aplikasi', detail: 'Pilih Aerocam Virtual Camera di Zoom, Meet, Discord, atau OBS.' },
    ],
    specs: [
      { label: 'Versi Terbaru', value: 'v1.0.6 (21 Des 2026)' },
      { label: 'Ukuran Installer', value: '5,76 MB (Aerocam_1.0.6_x64-setup.exe)' },
      { label: 'Kualitas Video', value: '720p / 1080p / 4K · 30/60fps (tanpa watermark)' },
      { label: 'Dukungan HP', value: 'Safari (iPhone) & Chrome (Android)' },
      { label: 'Aplikasi Meeting', value: 'Zoom, Google Meet, Discord, OBS' },
      { label: 'Lisensi', value: 'MIT (Gratis & terbuka)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Installer Windows (.exe)',
        command: 'Get-FileHash .\\Aerocam_1.0.6_x64-setup.exe -Algorithm SHA256',
        fileSize: '5,76 MB (Aerocam_1.0.6_x64-setup.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '8c0e823bda96021b0ec236166d9e629d501582e89f34b96341e93e567b884308',
        notes: 'Setelah terpasang, klik Install pada bagian Aerocam Virtual Camera sekali saja.',
      },
      {
        id: 'powershell',
        platform: 'Unduh via PowerShell',
        command:
          'Invoke-WebRequest -Uri "https://github.com/asdofficial/aerocam/releases/latest/download/Aerocam_1.0.6_x64-setup.exe" -OutFile "Aerocam_1.0.6_x64-setup.exe"\nGet-FileHash .\\Aerocam_1.0.6_x64-setup.exe -Algorithm SHA256',
        fileSize: '5,76 MB (unduh langsung)',
        requirement: 'Windows PowerShell',
        sha256: '8c0e823bda96021b0ec236166d9e629d501582e89f34b96341e93e567b884308',
        notes: 'Aman diperbarui meski aplikasi browser atau OBS masih aktif.',
      },
      {
        id: 'source',
        platform: 'Lihat Kode Sumber',
        command: 'git clone https://github.com/asdofficial/aerocam.git\ncd aerocam && npm install && npm run tauri build',
        fileSize: 'Kode sumber',
        requirement: 'Rust, Node.js 20+, Windows 10/11',
        sha256: 'Cek rilis v1.0.6 di GitHub',
        notes: 'Tekan Ctrl+1 sampai Ctrl+5 untuk mengganti gaya tampilan.',
      },
    ],
    shortcuts: [
      { keys: ['Ctrl', '1..5'], action: 'Ganti gaya tampilan aplikasi', group: 'Tampilan' },
      { keys: ['Ctrl', 'M'], action: 'Matikan atau nyalakan mikrofon HP', group: 'Suara' },
      { keys: ['Ctrl', 'F'], action: 'Balik arah kamera kiri-kanan', group: 'Kamera' },
      { keys: ['Ctrl', 'G'], action: 'Tampilkan garis bantu komposisi', group: 'Kamera' },
      { keys: ['Ctrl', 'Q'], action: 'Buka atau tutup layar scan QR', group: 'Koneksi' },
    ],
    releases: [
      {
        version: 'v1.0.6',
        date: '21 Desember 2026',
        summary: 'Peningkatan keamanan sambungan, tampilan lebih rapi di layar kecil, dan kamera lebih mulus.',
        changes: [
          { type: 'Ditingkatkan', text: 'Keamanan kode sambungan QR/USB dan cek keaslian file sebelum update otomatis dipasang.' },
          { type: 'Ditingkatkan', text: 'Aliran video ke kamera virtual lebih lancar, plus tombol lampu kilat, layar gelap, dan suara kini aktif penuh.' },
          { type: 'Diperbaiki', text: 'Tampilan di jendela kecil dan layar HP (tegak maupun miring) lebih rapi dengan pesan error yang mudah dibaca.' },
        ],
      },
      {
        version: 'v1.0.5',
        date: '21 Desember 2026',
        summary: 'Perbaikan koneksi iPhone kabel dan Wi-Fi yang sempat putus-nyambung.',
        changes: [
          { type: 'Diperbaiki', text: 'Koneksi iPhone kabel (USB) dan Wi-Fi kini lebih stabil tanpa loop reconnect.' },
          { type: 'Ditambahkan', text: 'Izin firewall Windows otomatis supaya HP lebih mudah tersambung.' },
        ],
      },
      {
        version: 'v1.0.3',
        date: '21 Desember 2026',
        summary: 'Perbaikan proses update saat kamera masih dipakai browser atau OBS.',
        changes: [{ type: 'Diperbaiki', text: 'Update kini berjalan lancar tanpa pesan error file sedang dipakai.' }],
      },
    ],
    faqs: [
      { question: 'Perlu install aplikasi di HP?', answer: 'Tidak. Cukup scan QR code dan buka di Safari (iPhone) atau Chrome (Android).' },
      { question: 'Kenapa saat pertama kali diminta izin Admin?', answer: 'Hanya sekali untuk mendaftarkan kamera virtual Aerocam supaya terbaca di Zoom, Meet, Discord, dan OBS.' },
    ],
  },
  {
    slug: 'aeronote',
    name: 'AeroNote',
    tagline: 'Rekam suara rapat di HP meski layar mati, lalu ubah jadi teks dan ringkasan.',
    category: 'mobile',
    categoryLabel: 'HP (iOS & Android)',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v1.0.0',
    releaseDate: '20 Desember 2026',
    license: 'MIT',
    platforms: ['iPhone (iOS)', 'Android'],
    stackSummary: 'Aplikasi rekam & ringkas suara untuk HP',
    repoUrl: 'https://github.com/asdofficial/AeroNote',
    summary:
      'Aplikasi HP ringan untuk merekam rapat atau obrolan penting meski kamu mengunci layar. Setelah selesai, rekaman bisa langsung diubah jadi teks dan ringkasan poin penting menggunakan AI dari Gemini atau Groq.',
    problemStatement:
      'Banyak perekam suara di HP langsung berhenti saat layar mati, atau membatasi fitur rangkuman di balik biaya langganan bulanan.',
    highlights: [
      'Tetap merekam dengan stabil meski layar HP terkunci atau kamu pindah ke aplikasi lain.',
      'Ubah suara jadi teks dan ringkasan otomatis memakai kunci Gemini atau Groq milikmu sendiri.',
      'Bisa dipasang di iPhone tanpa butuh Mac menggunakan panduan sederhana di GitHub.',
    ],
    features: [
      { title: 'Rekam Saat Layar Mati', description: 'Cocok untuk rapat panjang atau kelas. Rekaman tetap berjalan rapi walau HP kamu kantongi.' },
      { title: 'Ringkasan Otomatis dengan AI', description: 'Pakai kunci Gemini atau Groq gratis milikmu sendiri untuk membuat transkrip dan poin keputusan rapat.' },
      { title: 'Kunci Tersimpan Aman di HP', description: 'Kunci API disimpan hanya di perangkat kamu, bukan di server kami.' },
      { title: 'Bisa Pasang di iPhone Tanpa Mac', description: 'Tersedia panduan praktis untuk membuat file iPhone dan Android langsung lewat GitHub.' },
    ],
    architectureSteps: [
      { stage: '01 · Rekam', title: 'Tekan Mulai Rekam', detail: 'Tetap jalan mulus meski layar HP mati atau pindah aplikasi.' },
      { stage: '02 · Atur Kunci', title: 'Masukkan API Key', detail: 'Tempel kunci Gemini atau Groq di menu pengaturan sekali saja.' },
      { stage: '03 · Ringkas', title: 'Proses Otomatis', detail: 'Suara diubah jadi transkrip teks dan ringkasan poin penting.' },
      { stage: '04 · Simpan', title: 'Salin & Bagikan', detail: 'Catatan tersimpan di HP dan siap kamu salin kapan saja.' },
    ],
    specs: [
      { label: 'Versi Terbaru', value: 'v1.0.0 (20 Des 2026)' },
      { label: 'Perangkat', value: 'iPhone (iOS) & Android' },
      { label: 'Mode Rekam', value: 'Tetap jalan saat layar mati' },
      { label: 'Pilihan AI', value: 'Gemini atau Groq (pakai kunci sendiri)' },
      { label: 'Cara Pasang', value: 'File .ipa (Sideloadly/SideStore) & .apk' },
      { label: 'Lisensi', value: 'MIT (Gratis & terbuka)' },
    ],
    installMethods: [
      {
        id: 'actions',
        platform: 'Pasang di iPhone / Android',
        command: 'git clone https://github.com/asdofficial/AeroNote.git\n# Buka tab Actions di GitHub -> Build AeroNote',
        fileSize: 'File .ipa & .apk',
        requirement: 'Akun GitHub gratis (tanpa Mac)',
        sha256: 'Tersedia setelah build selesai di GitHub Actions',
        notes: 'Langkah lengkap pasang di iPhone ada di file PANDUAN_INSTALL_IPHONE.md.',
      },
      {
        id: 'dev',
        platform: 'Jalankan di Komputer',
        command: 'cd AeroNote && npm install\nnpx expo start',
        fileSize: 'Kode sumber',
        requirement: 'Node.js 20+',
        sha256: 'Cek halaman utama repositori AeroNote',
        notes: 'Kunci Gemini gratis bisa dibuat lewat aistudio.google.com.',
      },
    ],
    shortcuts: [
      { keys: ['Layar', 'Mati'], action: 'Rekaman tetap berjalan saat HP dikunci', group: 'Rekaman' },
      { keys: ['Gemini', 'Groq'], action: 'Pilih layanan AI sesuai kunci yang kamu punya', group: 'AI' },
      { keys: ['Salin'], action: 'Salin hasil ringkasan dengan satu ketukan', group: 'Catatan' },
    ],
    releases: [
      {
        version: 'v1.0.0',
        date: '20 Desember 2026',
        summary: 'Rilis perdana perekam suara latar belakang iOS dan Android dengan ringkasan AI.',
        changes: [
          { type: 'Ditambahkan', text: 'Rekam suara saat layar mati dengan ringkasan Gemini atau Groq.' },
          { type: 'Ditambahkan', text: 'Panduan lengkap pasang di iPhone tanpa Mac.' },
        ],
      },
    ],
    faqs: [
      { question: 'Harus punya Mac untuk pasang di iPhone?', answer: 'Tidak. Kamu bisa membuat file instalasinya lewat GitHub lalu memasangnya dari Windows memakai Sideloadly atau SideStore.' },
      { question: 'Apakah ada biaya langganan?', answer: 'Tidak ada langganan dari AeroNote. Kamu cukup memakai kunci Gemini atau Groq milikmu sendiri.' },
    ],
  },
  {
    slug: 'layarkata',
    name: 'LayarKata',
    tagline: 'Bantu jawab pertanyaan interview lebih tenang lewat layar baca di dekat kamera.',
    category: 'web',
    categoryLabel: 'Web App',
    visibilityLabel: 'Live Web · Kode Privat',
    isPrivate: true,
    version: 'v1.5.1',
    releaseDate: '07 Desember 2026',
    license: 'Privat',
    platforms: ['layarkata.web.id', 'Browser Komputer'],
    stackSummary: 'Langsung jalan di browser tanpa install',
    liveUrl: 'https://layarkata.web.id',
    summary:
      'LayarKata mendengarkan pertanyaan pewawancara secara langsung, mengubahnya jadi teks, lalu menampilkan poin jawaban natural yang sesuai dengan CV kamu. Ada juga mode latihan interview lengkap dengan evaluasi.',
    problemStatement:
      'Waktu interview online, bolak-balik membaca catatan panjang bikin pandangan sering lepas dari kamera dan jawaban terdengar seperti membaca teks.',
    highlights: [
      'Menampilkan poin jawaban pendek dan natural langsung di dekat kamera saat interview berlangsung.',
      'Ada mode Latihan Interview lengkap dengan evaluasi akhir, bisa dicoba juga di paket gratis.',
      'Bisa unggah CV supaya saran jawaban nyambung dengan pengalaman kerja kamu.',
    ],
    features: [
      { title: 'Layar Baca Real-Time', description: 'Pertanyaan pewawancara langsung diterjemahkan jadi teks, diikuti poin jawaban ringkas supaya kamu tetap tenang bicara.' },
      { title: 'Mode Latihan Interview', description: 'Latihan tanya-jawab sebelum interview asli, lengkap dengan masukan singkat di akhir sesi.' },
      { title: 'Sesuai CV & Posisi', description: 'Simpan profil pekerjaan atau unggah CV agar jawaban yang muncul cocok dengan latar belakangmu.' },
      { title: 'Langsung Pakai di Browser', description: 'Cukup masuk dengan akun Google di layarkata.web.id tanpa perlu install aplikasi tambahan.' },
    ],
    architectureSteps: [
      { stage: '01 · Masuk', title: 'Login Google', detail: 'Buka layarkata.web.id lalu masuk dengan akun Google kamu.' },
      { stage: '02 · Profil', title: 'Pilih atau Unggah CV', detail: 'Siapkan profil posisi kerja yang ingin kamu lamar.' },
      { stage: '03 · Dengarkan', title: 'Tangkap Pertanyaan', detail: 'Mikrofon atau audio meeting membaca pertanyaan secara langsung.' },
      { stage: '04 · Jawab', title: 'Baca Poin Jawaban', detail: 'Poin jawaban tampil rapi di layar dekat kamera.' },
    ],
    specs: [
      { label: 'Alamat Web', value: 'https://layarkata.web.id' },
      { label: 'Versi Aktif', value: 'v1.5.1 (07 Des 2026)' },
      { label: 'Cara Pakai', value: 'Buka di browser komputer & login Google' },
      { label: 'Pilihan Paket', value: 'Basic (gratis), Go, Profesional' },
      { label: 'Kode Sumber', value: 'Privat (tidak dibuka ke publik)' },
    ],
    installMethods: [
      {
        id: 'web',
        platform: 'Buka di Browser',
        command: 'https://layarkata.web.id',
        fileSize: 'Tanpa install',
        requirement: 'Browser komputer + mikrofon + akun Google',
        sha256: 'Aman dengan HTTPS aktif',
        notes: 'Cukup buka alamatnya, masuk dengan Google, lalu pilih profil atau mulai mode latihan.',
      },
    ],
    shortcuts: [
      { keys: ['Mic', 'Start'], action: 'Mulai atau hentikan pendengaran pertanyaan', group: 'Suara' },
      { keys: ['Latihan'], action: 'Masuk ke simulasi interview dengan evaluasi akhir', group: 'Mode' },
      { keys: ['Profil', 'CV'], action: 'Pilih posisi kerja atau unggah ringkasan CV', group: 'Persiapan' },
    ],
    releases: [
      {
        version: 'v1.5.1',
        date: '07 Desember 2026',
        summary: 'Mode Latihan Interview dibuka untuk paket gratis dan tampilan layar diperbaiki.',
        changes: [
          { type: 'Ditambahkan', text: 'Pengguna paket Basic kini bisa mencoba mode Latihan Interview.' },
          { type: 'Ditingkatkan', text: 'Perhitungan kuota mingguan dirapikan supaya lebih akurat dan aman.' },
          { type: 'Ditingkatkan', text: 'Jarak dan ukuran panel lebih pas di layar laptop 1280×800.' },
        ],
      },
      {
        version: 'v1.4.0',
        date: '06 Desember 2026',
        summary: 'Peningkatan keamanan akun dan kestabilan layanan.',
        changes: [
          { type: 'Ditingkatkan', text: 'Pembatasan kuota dan perlindungan akun diperkuat.' },
        ],
      },
    ],
    faqs: [
      { question: 'Di mana saya bisa mencoba LayarKata?', answer: 'Buka https://layarkata.web.id di browser komputer dan masuk dengan akun Google.' },
      { question: 'Kenapa kodenya tidak ada di GitHub?', answer: 'Karena LayarKata adalah layanan web aktif, kode sumbernya kami simpan secara privat.' },
      { question: 'Apakah paket gratis bisa ikut latihan?', answer: 'Bisa. Mode Latihan Interview sudah tersedia di paket Basic dengan kuota mingguan.' },
    ],
  },
];

const PROJECTS_EN: SoftwareProject[] = [
  {
    ...PROJECTS_ID[0],
    tagline: 'Keep your PC smooth while gaming, with a safe on-screen FPS counter.',
    categoryLabel: 'Windows',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 07, 2026',
    stackSummary: 'Portable app for Windows 10 & 11',
    summary:
      'A single AeroBoost.exe file you open with no install. Check your FPS, temps, and RAM while playing, and apply light Windows tweaks that go back to normal when you close the app.',
    problemStatement:
      'Many FPS overlays hook into games and risk triggering anti-cheat. Other tweak scripts permanently change Windows settings with no easy way back.',
    highlights: [
      'Safe for online games because it never modifies or injects files into your game.',
      'Includes a slim Mini HUD, one-click RAM cleanup, and temperature monitoring.',
      'Every setting returns to normal automatically when you turn boost off or exit.',
    ],
    features: [
      { title: 'Safe FPS Counter', description: 'See live FPS and smoothness without upsetting online game anti-cheat.' },
      { title: 'Auto-Restore on Exit', description: 'Your original Windows settings are saved first and put back automatically when you stop.' },
      { title: 'Mini HUD & 3 Themes', description: 'Pick a slim top bar with 5 screen positions, plus Minimal, Performance, and Dashboard themes.' },
      { title: 'Gentle RAM Cleanup', description: 'Frees idle memory in the background without closing the apps you are using.' },
    ],
    architectureSteps: [
      { stage: '01 · Save', title: 'Back Up Settings', detail: 'Saves your normal Windows setup before boost starts.' },
      { stage: '02 · Monitor', title: 'Track FPS & Temps', detail: 'Shows live FPS, CPU, GPU, and RAM right on screen.' },
      { stage: '03 · Display', title: 'Choose Your HUD', detail: 'Switch between full themes or a slim corner bar.' },
      { stage: '04 · Restore', title: 'Back to Normal', detail: 'Settings revert automatically when you close the app.' },
    ],
    specs: [
      { label: 'Latest Version', value: 'v2.3.1 (Dec 07, 2026)' },
      { label: 'File Size', value: '17.92 MB (AeroBoost.exe)' },
      { label: 'Setup', value: 'Open and run (no install)' },
      { label: 'Game Safety', value: 'Safe for online games' },
      { label: 'Permissions', value: 'Standard user (Admin optional)' },
      { label: 'License', value: 'MIT (Free & open source)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Portable File (.exe)',
        command: 'Get-FileHash .\\AeroBoost.exe -Algorithm SHA256',
        fileSize: '17.92 MB (AeroBoost.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '5feaa7204c5031860bc8209741a6146e9ffe124d5ceb33869ad0a3d8ef94c1f5',
        notes: 'Download AeroBoost.exe from GitHub Releases and open it right away. The command above is optional to verify the file.',
      },
      {
        id: 'powershell',
        platform: 'Download via PowerShell',
        command:
          'Invoke-WebRequest -Uri "https://github.com/asdofficial/aeroboost/releases/latest/download/AeroBoost.exe" -OutFile "AeroBoost.exe"\nGet-FileHash .\\AeroBoost.exe -Algorithm SHA256',
        fileSize: '17.92 MB (direct download)',
        requirement: 'Windows PowerShell',
        sha256: '5feaa7204c5031860bc8209741a6146e9ffe124d5ceb33869ad0a3d8ef94c1f5',
        notes: 'Downloads the latest build from your terminal and prints its checksum.',
      },
      {
        id: 'source',
        platform: 'View Source Code',
        command: 'git clone https://github.com/asdofficial/aeroboost.git\ncd aeroboost',
        fileSize: 'Source code',
        requirement: 'Python 3.11+, Windows 10/11',
        sha256: 'See v2.3.1 release on GitHub',
        notes: 'Full setup steps are in the AeroBoost repository.',
      },
    ],
    shortcuts: [
      { keys: ['Mode', 'Minimal'], action: 'Small corner view while playing', group: 'Theme' },
      { keys: ['Mode', 'Performance'], action: 'Frame smoothness graph and lowest FPS', group: 'Theme' },
      { keys: ['Mode', 'Dashboard'], action: 'Full PC status summary in one screen', group: 'Theme' },
      { keys: ['Mini', 'HUD'], action: 'Slim top bar with 5 saved positions', group: 'Screen' },
      { keys: ['Boost', 'Toggle'], action: 'Turn boost on or restore normal settings', group: 'Control' },
      { keys: ['Trim', 'RAM'], action: 'Free idle RAM without closing apps', group: 'Control' },
    ],
    releases: [
      {
        version: 'v2.3.1',
        date: 'Dec 07, 2026',
        summary: 'Smoother FPS tracking and cleaner settings restore on exit.',
        changes: [
          { type: 'Improved', text: 'More reliable FPS reading and automatic settings restore.' },
          { type: 'Added', text: 'Cleaner release info and download verification files.' },
        ],
      },
      {
        version: 'v2.3.0',
        date: 'Dec 07, 2026',
        summary: 'Added 3 visual themes (Minimal, Performance, Dashboard).',
        changes: [
          { type: 'Added', text: 'Minimal, Performance, and Dashboard themes.' },
          { type: 'Improved', text: 'Works smoothly even without Administrator rights.' },
        ],
      },
    ],
    faqs: [
      { question: 'Is it safe for Valorant or Genshin Impact?', answer: 'Yes. AeroBoost never touches game files, so it plays nicely with online anti-cheat.' },
      { question: 'Do I have to run it as Administrator?', answer: 'No, it works fine as a normal user.' },
      { question: 'How do I undo the changes?', answer: 'Just switch boost off or close the app. Everything restores automatically.' },
    ],
  },
  {
    ...PROJECTS_ID[1],
    tagline: 'See what fills up your drive, clean junk safely, and check PC health.',
    categoryLabel: 'Windows',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 20, 2026',
    stackSummary: 'Fast, safe, and fully offline on Windows',
    summary:
      'A Windows app that shows which folders take up the most space, clears out junk safely, checks for suspicious background programs, and helps you read recent PC crash logs.',
    problemStatement:
      'It is hard to tell why the C: drive suddenly fills up. Many cleaners remove things they should not or accidentally download cloud-only OneDrive files.',
    highlights: [
      'Visual color map highlights your biggest folders right away with no rescanning.',
      'Checks for suspicious background apps and moves junk safely to the Recycle Bin.',
      '4 light/dark themes, 8 reversible tweaks, and plain-language crash history.',
    ],
    features: [
      { title: 'Visual Storage Map', description: 'Spot huge folders and files instantly without pulling down cloud-only OneDrive files.' },
      { title: 'Offline Safety Check', description: 'Flags odd background programs and offers one-click Windows Defender scanning.' },
      { title: 'Safe Tweaks with Backups', description: '8 light optimizations backed up first and automatically blocked on low-RAM PCs.' },
      { title: 'Crash History & Fixes', description: 'Shows 30 days of crash events plus built-in Windows repair shortcuts.' },
    ],
    architectureSteps: [
      { stage: '01 · Pick Drive', title: 'Quick Scan', detail: 'Choose drive C: or any other drive you want to inspect.' },
      { stage: '02 · View Map', title: 'Find Big Folders', detail: 'Click colored blocks to browse inside right away.' },
      { stage: '03 · Clean Up', title: 'Remove Junk', detail: 'Send safe-to-clean files straight to the Recycle Bin.' },
      { stage: '04 · Check PC', title: 'Safety & Crashes', detail: 'Review background apps or recent Windows errors.' },
    ],
    specs: [
      { label: 'Latest Version', value: 'v1.1.0 (Dec 20, 2026)' },
      { label: 'File Size', value: '11.77 MB (portable) / 3.08 MB (setup)' },
      { label: 'Setup', value: 'Portable or installer' },
      { label: 'Themes', value: '4 light and dark themes' },
      { label: 'Internet Needed', value: 'No (100% offline)' },
      { label: 'License', value: 'MIT (Free & open source)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Portable File (.exe)',
        command: 'Get-FileHash .\\AeroDisk.exe -Algorithm SHA256',
        fileSize: '11.77 MB (AeroDisk.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: 'dd6c0878c863328adbb8c6eb10d41ba7f55b45e046667cfe5a82570ee673f384',
        notes: 'Download AeroDisk.exe from GitHub Releases and run it with no install.',
      },
      {
        id: 'installer',
        platform: 'Windows Installer (.exe)',
        command: 'Get-FileHash .\\AeroDisk_1.1.0_x64-setup.exe -Algorithm SHA256',
        fileSize: '3.08 MB (AeroDisk_1.1.0_x64-setup.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '77609a9ec775b1a7885cd1180d75209b5ef1a52553d3058c184c49d695a59cb7',
        notes: 'Small installer that adds a Start Menu shortcut automatically.',
      },
      {
        id: 'source',
        platform: 'View Source Code',
        command: 'git clone https://github.com/asdofficial/aerodisk.git\ncd aerodisk && npm install && npm run tauri build',
        fileSize: 'Source code',
        requirement: 'Rust, Node.js 20+, Windows 10/11',
        sha256: 'See SHA256SUMS.txt in release v1.1.0',
        notes: 'Full source code and build instructions are open on GitHub.',
      },
    ],
    shortcuts: [
      { keys: ['Scan', 'Drive'], action: 'Start scanning the selected drive', group: 'Main' },
      { keys: ['Theme', '4 Modes'], action: 'Switch between light and dark themes', group: 'Look' },
      { keys: ['Security', 'Guard'], action: 'Check background apps and run Defender scan', group: 'Safety' },
      { keys: ['System', 'Repair'], action: 'See 30-day crash history and repair tools', group: 'Care' },
    ],
    releases: [
      {
        version: 'v1.1.0',
        date: 'Dec 20, 2026',
        summary: 'Added 4 themes, offline safety checks, reversible tweaks, and crash history.',
        changes: [
          { type: 'Added', text: 'Offline safety check for running apps and Windows Defender scans.' },
          { type: 'Added', text: '8 backed-up optimizations and 30-day crash log viewer.' },
          { type: 'Added', text: '4 light and dark themes.' },
        ],
      },
      {
        version: 'v1.0.1',
        date: 'Dec 14, 2026',
        summary: 'Added manual update check inside About.',
        changes: [{ type: 'Added', text: 'Optional update check button.' }],
      },
    ],
    faqs: [
      { question: 'Will it download my cloud-only OneDrive files?', answer: 'No. It skips cloud placeholders so your data and disk space stay untouched.' },
      { question: 'Are the tweaks safe for laptops?', answer: 'Yes. Everything is backed up first, with extra safeguards for laptops and low-RAM PCs.' },
    ],
  },
  {
    ...PROJECTS_ID[2],
    tagline: 'View and control your PC from a phone or laptop browser with no app install.',
    categoryLabel: 'Windows',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 17, 2026',
    platforms: ['Windows 10 / 11 (Host)', 'Phone / Laptop Browser'],
    stackSummary: 'Scan a QR code straight from your browser',
    summary:
      'Turn your Windows PC into a screen you can view and control from a phone or another laptop browser. Scan the QR code, enter the 6-digit PIN, and use touch, mouse, keyboard, and PC audio.',
    problemStatement:
      'Controlling a PC from a phone usually means installing apps on both devices and fighting clunky touch controls.',
    highlights: [
      'Smooth up to 60 FPS right inside your phone browser with zero client install.',
      'Fresh random 6-digit PIN every session and instant reconnect after sleep.',
      'Works on home Wi-Fi or away from home, with PC audio streamed to your phone.',
    ],
    features: [
      { title: 'Smooth on Phone & Laptop', description: 'Pick 15, 30, 45, or 60 FPS to match your connection speed.' },
      { title: 'Random 6-Digit PIN', description: 'A brand new PIN is generated each session to keep access private.' },
      { title: 'Touch-Friendly Controls', description: 'Clean phone controls, pinch to zoom, and instant reconnect after locking your phone.' },
      { title: 'PC Audio Included', description: 'Hear your PC sound right in the browser while keeping your host screen awake.' },
    ],
    architectureSteps: [
      { stage: '01 · Open PC', title: 'Start AeroCast', detail: 'Your PC shows a QR code and a 6-digit PIN.' },
      { stage: '02 · Scan QR', title: 'Open on Phone', detail: 'Scan with your camera to open in Safari or Chrome.' },
      { stage: '03 · Enter PIN', title: 'Sign In Safely', detail: 'Type the 6-digit PIN shown on your PC.' },
      { stage: '04 · Control', title: 'Ready to Use', detail: 'Move the cursor, type, zoom, and hear PC audio.' },
    ],
    specs: [
      { label: 'Latest Version', value: 'v0.1.7 (Dec 17, 2026)' },
      { label: 'Installer Size', value: '61.45 MB (Setup_AeroCast.exe)' },
      { label: 'Frame Rate', value: '15 / 30 / 45 / 60 FPS options' },
      { label: 'Security', value: 'Fresh 6-digit PIN every session' },
      { label: 'Audio & Input', value: 'PC audio to phone, touch, mouse, keyboard' },
      { label: 'License', value: 'MIT (Free & open source)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Installer (.exe)',
        command: 'Get-FileHash .\\Setup_AeroCast.exe -Algorithm SHA256',
        fileSize: '61.45 MB (Setup_AeroCast.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: 'd83d6d7145bcc75f004b942a269b5d3b47cac9fcf6aa5cab7ce813996c5ab22d',
        notes: 'Download Setup_AeroCast.exe and install it like any regular Windows app.',
      },
      {
        id: 'launcher',
        platform: 'Run via .bat Launcher',
        command: 'git clone https://github.com/asdofficial/aerocast.git\ncd aerocast && .\\Run` AeroCast.bat',
        fileSize: 'Source code',
        requirement: 'Python 3.10+, Windows 10/11',
        sha256: 'See Setup_AeroCast.exe.sha256 in release v0.1.7',
        notes: 'Run AeroCast.bat sets up what it needs automatically on first launch.',
      },
      {
        id: 'source',
        platform: 'View Source Code',
        command: 'npm install && npm run build\npip install -r requirements.txt && python app.py',
        fileSize: 'Source code',
        requirement: 'Node.js 20+, Python 3.10+',
        sha256: 'See release v0.1.7 on GitHub',
        notes: 'An Indonesian usage guide is included in PANDUAN_PAKAI.md.',
      },
    ],
    shortcuts: [
      { keys: ['PIN', '6-Digit'], action: 'Fresh random code for each session', group: 'Safety' },
      { keys: ['FPS', '15-60'], action: 'Adjust smoothness right from the bottom bar', group: 'Screen' },
      { keys: ['Reconnect'], action: 'Links right back after your phone wakes up', group: 'Connection' },
      { keys: ['Audio'], action: 'Turn PC sound on or off on your phone', group: 'Audio' },
    ],
    releases: [
      {
        version: 'v0.1.7',
        date: 'Dec 17, 2026',
        summary: 'Fixed Start Menu and Desktop shortcut icons.',
        changes: [{ type: 'Fixed', text: 'Sharp app icon on Start Menu and Desktop, including OneDrive.' }],
      },
      {
        version: 'v0.1.6',
        date: 'Dec 17, 2026',
        summary: 'Faster screen streaming, cleaner phone layout, and safer PINs.',
        changes: [
          { type: 'Added', text: 'Smooth 15 / 30 / 45 / 60 FPS options for laptop and phone.' },
          { type: 'Improved', text: 'Cleaner phone buttons and instant reconnect after sleep.' },
          { type: 'Improved', text: 'New random 6-digit PIN every session.' },
        ],
      },
    ],
    faqs: [
      { question: 'Do I need an app on my phone?', answer: 'No. Just scan the QR code and open it in Safari or Chrome.' },
      { question: 'Is the PIN always the same?', answer: 'No. Every session creates a fresh random 6-digit PIN.' },
    ],
  },
  {
    ...PROJECTS_ID[3],
    tagline: 'Use your phone camera and mic as a Windows webcam with no watermark.',
    categoryLabel: 'Windows',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 21, 2026',
    stackSummary: 'Pair your phone camera via QR code',
    summary:
      'Turn your iPhone (Safari) or Android (Chrome) into a crisp Windows webcam and microphone with a quick QR scan. Supports up to 4K 60fps with no watermark, ready for Zoom, Google Meet, Discord, and OBS.',
    problemStatement:
      'Many phone webcam apps cap video quality, stamp a watermark on free plans, and ask you to install an extra app on your phone.',
    highlights: [
      'No watermark and free choice of quality (720p, 1080p, up to 4K) right from your phone browser.',
      'Shows up natively as a webcam in Zoom, Google Meet, Discord, and OBS.',
      '5 layout styles you can switch anytime plus one-click updates.',
    ],
    features: [
      { title: 'Clean Video & Mic', description: 'Scan a QR code from iPhone or Android to send sharp video and clear mic audio over local Wi-Fi.' },
      { title: 'Works in Meeting Apps', description: 'Set up once and Aerocam appears in Zoom, Meet, Discord, and OBS.' },
      { title: '5 Layout Styles', description: 'Pick Continuity, Compact HUD, Bento Grid, Hybrid OLED, or Glass Aurora using Ctrl+1 to Ctrl+5.' },
      { title: 'Smooth One-Click Updates', description: 'Checks for updates on launch and upgrades cleanly even when a browser or OBS is open.' },
    ],
    architectureSteps: [
      { stage: '01 · Open PC', title: 'Launch Aerocam', detail: 'Turn on the virtual camera once on first launch.' },
      { stage: '02 · Scan QR', title: 'Open on Phone', detail: 'Scan with your camera and allow camera/mic access.' },
      { stage: '03 · Connect', title: 'Links Automatically', detail: 'Video streams straight over your home Wi-Fi.' },
      { stage: '04 · Meeting', title: 'Pick in Your App', detail: 'Choose Aerocam Virtual Camera in Zoom, Meet, Discord, or OBS.' },
    ],
    specs: [
      { label: 'Latest Version', value: 'v1.0.6 (Dec 21, 2026)' },
      { label: 'Installer Size', value: '5.76 MB (Aerocam_1.0.6_x64-setup.exe)' },
      { label: 'Video Quality', value: '720p / 1080p / 4K · 30/60fps (no watermark)' },
      { label: 'Phone Support', value: 'Safari (iPhone) & Chrome (Android)' },
      { label: 'Meeting Apps', value: 'Zoom, Google Meet, Discord, OBS' },
      { label: 'License', value: 'MIT (Free & open source)' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Installer (.exe)',
        command: 'Get-FileHash .\\Aerocam_1.0.6_x64-setup.exe -Algorithm SHA256',
        fileSize: '5.76 MB (Aerocam_1.0.6_x64-setup.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '8c0e823bda96021b0ec236166d9e629d501582e89f34b96341e93e567b884308',
        notes: 'After installing, click Install on Aerocam Virtual Camera once.',
      },
      {
        id: 'powershell',
        platform: 'Download via PowerShell',
        command:
          'Invoke-WebRequest -Uri "https://github.com/asdofficial/aerocam/releases/latest/download/Aerocam_1.0.6_x64-setup.exe" -OutFile "Aerocam_1.0.6_x64-setup.exe"\nGet-FileHash .\\Aerocam_1.0.6_x64-setup.exe -Algorithm SHA256',
        fileSize: '5.76 MB (direct download)',
        requirement: 'Windows PowerShell',
        sha256: '8c0e823bda96021b0ec236166d9e629d501582e89f34b96341e93e567b884308',
        notes: 'Upgrades safely even while a browser or OBS is open.',
      },
      {
        id: 'source',
        platform: 'View Source Code',
        command: 'git clone https://github.com/asdofficial/aerocam.git\ncd aerocam && npm install && npm run tauri build',
        fileSize: 'Source code',
        requirement: 'Rust, Node.js 20+, Windows 10/11',
        sha256: 'See release v1.0.6 on GitHub',
        notes: 'Press Ctrl+1 through Ctrl+5 to switch layout styles.',
      },
    ],
    shortcuts: [
      { keys: ['Ctrl', '1..5'], action: 'Switch layout style', group: 'Look' },
      { keys: ['Ctrl', 'M'], action: 'Mute or unmute phone mic', group: 'Audio' },
      { keys: ['Ctrl', 'F'], action: 'Flip camera left-right', group: 'Camera' },
      { keys: ['Ctrl', 'G'], action: 'Show framing grid lines', group: 'Camera' },
      { keys: ['Ctrl', 'Q'], action: 'Open or close QR scan screen', group: 'Connection' },
    ],
    releases: [
      {
        version: 'v1.0.6',
        date: 'Dec 21, 2026',
        summary: 'Safer pairing, cleaner layout on small screens, and smoother video transfer.',
        changes: [
          { type: 'Improved', text: 'Stronger pairing security across QR/USB and automatic update verification before install.' },
          { type: 'Improved', text: 'Smoother virtual camera video, plus working flashlight, blackout, and audio controls.' },
          { type: 'Fixed', text: 'Cleaner layout on small windows and phones (portrait and landscape) with clearer error messages.' },
        ],
      },
      {
        version: 'v1.0.5',
        date: 'Dec 21, 2026',
        summary: 'Fixed wired iPhone and Wi-Fi reconnect loops.',
        changes: [
          { type: 'Fixed', text: 'Wired iPhone (USB) and Wi-Fi connections now stay stable without reconnect loops.' },
          { type: 'Added', text: 'Automatic Windows Firewall rule so phones connect reliably.' },
        ],
      },
      {
        version: 'v1.0.3',
        date: 'Dec 21, 2026',
        summary: 'Smoother updates even while a browser or OBS is using the camera.',
        changes: [{ type: 'Fixed', text: 'Upgrades cleanly without file-in-use errors.' }],
      },
    ],
    faqs: [
      { question: 'Do I need to install an app on my phone?', answer: 'No. Scan the QR code and open the link in Safari or Chrome.' },
      { question: 'Why does it ask for Admin once?', answer: 'Only once so Windows registers the Aerocam camera for Zoom, Meet, Discord, and OBS.' },
    ],
  },
  {
    ...PROJECTS_ID[4],
    tagline: 'Record meetings on your phone with the screen off, then get transcripts and summaries.',
    categoryLabel: 'Phone (iOS & Android)',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 20, 2026',
    stackSummary: 'Background voice recorder for phones',
    summary:
      'A lightweight phone app for recording meetings or conversations even with your screen locked. When you finish, turn the recording into a transcript and key summary using Gemini or Groq.',
    problemStatement:
      'Many phone voice recorders stop when the screen locks, or put transcripts and summaries behind monthly fees.',
    highlights: [
      'Keeps recording reliably while the screen is locked or you switch apps.',
      'Auto-transcribes and summarizes using your own Gemini or Groq key.',
      'Installable on iPhone without a Mac using our simple GitHub guide.',
    ],
    features: [
      { title: 'Records with Screen Off', description: 'Built for long meetings and classes. Recording keeps going in your pocket.' },
      { title: 'AI Summaries', description: 'Use your own free Gemini or Groq key for clean transcripts and bullet points.' },
      { title: 'Keys Stay on Your Phone', description: 'Your API key lives safely on your device, never on our servers.' },
      { title: 'No Mac Needed for iPhone', description: 'Includes a simple guide to build iPhone and Android files right on GitHub.' },
    ],
    architectureSteps: [
      { stage: '01 · Record', title: 'Tap Start', detail: 'Keeps running smoothly even when locked.' },
      { stage: '02 · Add Key', title: 'Paste API Key', detail: 'Set up your Gemini or Groq key once in settings.' },
      { stage: '03 · Summarize', title: 'Auto Processing', detail: 'Audio turns into text and key takeaways.' },
      { stage: '04 · Save', title: 'Copy & Share', detail: 'Saved on your phone and ready to copy anytime.' },
    ],
    specs: [
      { label: 'Latest Version', value: 'v1.0.0 (Dec 20, 2026)' },
      { label: 'Devices', value: 'iPhone (iOS) & Android' },
      { label: 'Recording Mode', value: 'Keeps going with screen off' },
      { label: 'AI Options', value: 'Gemini or Groq (your own key)' },
      { label: 'Install Files', value: '.ipa (Sideloadly/SideStore) & .apk' },
      { label: 'License', value: 'MIT (Free & open source)' },
    ],
    installMethods: [
      {
        id: 'actions',
        platform: 'Install on iPhone / Android',
        command: 'git clone https://github.com/asdofficial/AeroNote.git\n# Open Actions tab on GitHub -> Build AeroNote',
        fileSize: '.ipa & .apk files',
        requirement: 'Free GitHub account (no Mac needed)',
        sha256: 'Shown after the GitHub Actions build finishes',
        notes: 'Full iPhone installation steps are in PANDUAN_INSTALL_IPHONE.md.',
      },
      {
        id: 'dev',
        platform: 'Run on Computer',
        command: 'cd AeroNote && npm install\nnpx expo start',
        fileSize: 'Source code',
        requirement: 'Node.js 20+',
        sha256: 'Check the main AeroNote repository page',
        notes: 'You can get a free Gemini API key at aistudio.google.com.',
      },
    ],
    shortcuts: [
      { keys: ['Screen', 'Off'], action: 'Keeps recording while locked', group: 'Recording' },
      { keys: ['Gemini', 'Groq'], action: 'Pick whichever AI key you use', group: 'AI' },
      { keys: ['Copy'], action: 'Copy the summary in one tap', group: 'Notes' },
    ],
    releases: [
      {
        version: 'v1.0.0',
        date: 'Dec 20, 2026',
        summary: 'First release of the iOS and Android background recorder with AI summaries.',
        changes: [
          { type: 'Added', text: 'Screen-off recording with Gemini or Groq summaries.' },
          { type: 'Added', text: 'Step-by-step guide to install on iPhone without a Mac.' },
        ],
      },
    ],
    faqs: [
      { question: 'Do I need a Mac for iPhone?', answer: 'No. Build the app file on GitHub and install it from Windows using Sideloadly or SideStore.' },
      { question: 'Is there a subscription fee?', answer: 'No subscription from AeroNote. Just use your own Gemini or Groq key.' },
    ],
  },
  {
    ...PROJECTS_ID[5],
    tagline: 'Answer interview questions more calmly with short cues right near your camera.',
    categoryLabel: 'Web App',
    visibilityLabel: 'Live Web · Private Code',
    releaseDate: 'Dec 07, 2026',
    license: 'Private',
    platforms: ['layarkata.web.id', 'Desktop Browser'],
    stackSummary: 'Runs straight in your browser',
    summary:
      'LayarKata listens to interviewer questions live, shows the text on screen, and displays short, natural talking points tailored to your CV. Also includes mock interview practice with quick feedback.',
    problemStatement:
      'Reading long notes in another document during a video interview pulls your eyes off the camera and makes answers sound stiff.',
    highlights: [
      'Short, natural talking points displayed right near your camera during live calls.',
      'Mock interview practice with end-of-session feedback, now included on the free tier.',
      'Upload your CV so suggestions fit your real experience.',
    ],
    features: [
      { title: 'Live Reading Window', description: 'Turns spoken questions into text and shows concise answer cues so you stay calm.' },
      { title: 'Mock Interview Practice', description: 'Warm up before a real interview with quick feedback at the end.' },
      { title: 'Matched to Your CV', description: 'Save job profiles or upload your CV so cues match your background.' },
      { title: 'Ready in Your Browser', description: 'Sign in with Google at layarkata.web.id with nothing to install.' },
    ],
    architectureSteps: [
      { stage: '01 · Sign In', title: 'Google Login', detail: 'Open layarkata.web.id and sign in with Google.' },
      { stage: '02 · Profile', title: 'Pick or Upload CV', detail: 'Set up the role you are interviewing for.' },
      { stage: '03 · Listen', title: 'Hear Questions', detail: 'Your mic or meeting audio captures each question live.' },
      { stage: '04 · Answer', title: 'Read Short Cues', detail: 'Natural talking points appear cleanly near your camera.' },
    ],
    specs: [
      { label: 'Web Address', value: 'https://layarkata.web.id' },
      { label: 'Active Version', value: 'v1.5.1 (Dec 07, 2026)' },
      { label: 'How to Use', value: 'Open in a desktop browser & sign in' },
      { label: 'Plans', value: 'Basic (free), Go, Professional' },
      { label: 'Source Code', value: 'Private (not public)' },
    ],
    installMethods: [
      {
        id: 'web',
        platform: 'Open in Browser',
        command: 'https://layarkata.web.id',
        fileSize: 'No install needed',
        requirement: 'Desktop browser + microphone + Google account',
        sha256: 'Protected by active HTTPS',
        notes: 'Open the site, sign in with Google, then pick a role profile or try practice mode.',
      },
    ],
    shortcuts: [
      { keys: ['Mic', 'Start'], action: 'Start or stop listening for questions', group: 'Audio' },
      { keys: ['Practice'], action: 'Open mock interview with feedback', group: 'Mode' },
      { keys: ['Profile', 'CV'], action: 'Pick a job role or upload your CV', group: 'Setup' },
    ],
    releases: [
      {
        version: 'v1.5.1',
        date: 'Dec 07, 2026',
        summary: 'Mock interview practice unlocked on the free tier plus layout cleanup.',
        changes: [
          { type: 'Added', text: 'Free Basic users can now try Mock Interview Practice.' },
          { type: 'Improved', text: 'More accurate weekly usage tracking and cleaner laptop spacing.' },
        ],
      },
      {
        version: 'v1.4.0',
        date: 'Dec 06, 2026',
        summary: 'Stronger account protection and smoother reliability.',
        changes: [{ type: 'Improved', text: 'Safer usage limits and account checks.' }],
      },
    ],
    faqs: [
      { question: 'Where can I try LayarKata?', answer: 'Open https://layarkata.web.id on a desktop browser and sign in with Google.' },
      { question: 'Why is the code not on GitHub?', answer: 'LayarKata is a live web service, so we keep its source code private.' },
      { question: 'Can free users try practice mode?', answer: 'Yes. Mock interview practice is included in the free Basic plan.' },
    ],
  },
];

export function getSoftwareProjects(lang: Lang): SoftwareProject[] {
  return lang === 'en' ? PROJECTS_EN : PROJECTS_ID;
}

export function getProjectBySlug(slug: string, lang: Lang = 'id'): SoftwareProject | undefined {
  return getSoftwareProjects(lang).find((project) => project.slug === slug);
}

export const SOFTWARE_PROJECTS = PROJECTS_ID;
