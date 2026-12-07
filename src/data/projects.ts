export type ProjectSlug = 'aeroboost' | 'layarkata';
export type ProjectCategory = 'windows' | 'web';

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
  changes: { type: 'Ditambahkan' | 'Ditingkatkan' | 'Diperbaiki'; text: string }[];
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

export const SOFTWARE_PROJECTS: SoftwareProject[] = [
  {
    slug: 'aeroboost',
    name: 'AeroBoost',
    tagline: 'Game optimizer portabel yang bisa dibalikkan dan HUD FPS native berbasis Windows ETW.',
    category: 'windows',
    categoryLabel: 'Utilitas Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v2.3.1',
    releaseDate: '07 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 (64-bit)', 'Windows 11 (64-bit)'],
    stackSummary: 'Python · Windows ETW · Edge WebView2',
    repoUrl: 'https://github.com/asdofficial/aeroboost',
    downloadUrl: 'https://github.com/asdofficial/aeroboost/releases/latest/download/AeroBoost.exe',
    downloadFilename: 'AeroBoost.exe',
    summary:
      'Utilitas tunggal berbentuk satu berkas .exe tanpa instalasi untuk memantau FPS, frame time, dan 1% Low langsung dari Windows ETW tanpa injeksi DLL, sekaligus menerapkan penyesuaian sistem yang otomatis pulih saat aplikasi ditutup.',
    problemStatement:
      'Banyak overlay FPS mengandalkan injeksi DLL yang rawan ditolak anti-cheat, sementara skrip optimizer sering mengubah setelan Windows secara permanen tanpa cadangan.',
    highlights: [
      'Nol injeksi DLL: membaca metrik frame dari Microsoft-Windows-DXGI / DxgKrnl (dengan cadangan RTSS Shared Memory v2).',
      'Aman bersama anti-cheat: sudah diuji pada Wuthering Waves, Genshin Impact, eFootball, dan Valorant.',
      'Tiga tema tampilan siap pilih: Minimal, Performance, dan Dashboard.',
    ],
    features: [
      {
        title: 'Telemetri FPS & 1% Low Native',
        description:
          'Mengukur FPS rata-rata, frame time (ms), dan 1% Low secara langsung lewat Event Tracing for Windows tanpa menempelkan hook ke proses game.',
      },
      {
        title: 'Penyesuaian 100% Bisa Dibalikkan',
        description:
          'Power plan dan parameter jaringan dicadangkan sebelum mode boost aktif, lalu dipulihkan otomatis saat boost dimatikan atau aplikasi ditutup.',
      },
      {
        title: 'Tiga Mode Tema HUD',
        description:
          'Tersedia tampilan Minimal untuk overlay tipis di pojok layar, Performance untuk grafik frame time, dan Dashboard untuk ringkasan metrik.',
      },
      {
        title: 'Portabel Satu Berkas .exe',
        description:
          'Ukuran rilis 17,92 MB dan memakai Microsoft Edge WebView2 yang sudah terpasang di Windows 11 tanpa installer tambahan.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Snapshot',
        title: 'Simpan Kondisi Awal',
        detail: 'Mencatat power plan aktif dan setelan TCP sebelum tweak diterapkan.',
      },
      {
        stage: '02 · ETW Listener',
        title: 'Pantau Event Kernel',
        detail: 'Membaca event DXGI dan DxgKrnl (atau RTSS v2) tanpa menyentuh memori game.',
      },
      {
        stage: '03 · HUD Overlay',
        title: 'Render di WebView2',
        detail: 'Menampilkan FPS, frame time, dan 1% Low sesuai tema yang dipilih.',
      },
      {
        stage: '04 · Restore',
        title: 'Pulihkan Otomatis',
        detail: 'Mengembalikan seluruh setelan Windows saat boost berhenti atau keluar.',
      },
    ],
    specs: [
      { label: 'Versi Rilis', value: 'v2.3.1 (07 Des 2026)' },
      { label: 'Ukuran Biner', value: '17,92 MB (AeroBoost.exe)' },
      { label: 'Runtime Antarmuka', value: 'Microsoft Edge WebView2' },
      { label: 'Sumber Telemetri', value: 'Windows ETW (DXGI/DxgKrnl) + RTSS v2' },
      { label: 'Hak Akses', value: 'Standard User (Admin opsional untuk ETW & TCP)' },
      { label: 'Lisensi', value: 'MIT' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Portable (.exe)',
        command: 'Get-FileHash .\\AeroBoost.exe -Algorithm SHA256',
        fileSize: '17,92 MB (AeroBoost.exe)',
        requirement: 'Windows 10 / 11 64-bit, Edge WebView2',
        sha256: '5feaa7204c5031860bc8209741a6146e9ffe124d5ceb33869ad0a3d8ef94c1f5',
        notes: 'Unduh AeroBoost.exe dari GitHub Releases lalu jalankan verifikasi SHA-256 di PowerShell.',
      },
      {
        id: 'powershell',
        platform: 'PowerShell Download',
        command:
          'Invoke-WebRequest -Uri "https://github.com/asdofficial/aeroboost/releases/latest/download/AeroBoost.exe" -OutFile "AeroBoost.exe"\nGet-FileHash .\\AeroBoost.exe -Algorithm SHA256',
        fileSize: '17,92 MB (unduh langsung)',
        requirement: 'Windows PowerShell 5.1+ / PowerShell 7',
        sha256: '5feaa7204c5031860bc8209741a6146e9ffe124d5ceb33869ad0a3d8ef94c1f5',
        notes: 'Cocok untuk mengunduh versi rilis terbaru dan langsung memeriksa checksum di terminal.',
      },
      {
        id: 'source',
        platform: 'Jalankan dari Sumber',
        command: 'git clone https://github.com/asdofficial/aeroboost.git\ncd aeroboost',
        fileSize: 'Repositori sumber',
        requirement: 'Python 3.11+, Windows 10/11',
        sha256: 'Cek tag rilis v2.3.1 di repositori asdofficial/aeroboost',
        notes: 'Dokumentasi lengkap dan manifest product.json tersedia di folder docs/.',
      },
    ],
    shortcuts: [
      { keys: ['Mode', 'Minimal'], action: 'Tampilan HUD ringkas untuk pojok layar saat bermain', group: 'Tema' },
      { keys: ['Mode', 'Performance'], action: 'Menampilkan grafik frame time dan metrik 1% Low', group: 'Tema' },
      { keys: ['Mode', 'Dashboard'], action: 'Ringkasan status optimasi sistem dan telemetri', group: 'Tema' },
      { keys: ['Boost', 'Toggle'], action: 'Mengaktifkan atau mengembalikan power plan dan setelan TCP', group: 'Kontrol' },
      { keys: ['Admin', 'Opsional'], action: 'Mengaktifkan pembacaan ETW kernel dan tweak jaringan penuh', group: 'Izin' },
    ],
    releases: [
      {
        version: 'v2.3.1',
        date: '07 Desember 2026',
        summary: 'Pembaruan stabilitas rilis terbaru dengan manifest product.json dan paket AeroBoost.exe 17,92 MB.',
        changes: [
          { type: 'Ditingkatkan', text: 'Penyempurnaan pembacaan telemetri frame time dan pemulihan setelan saat keluar.' },
          { type: 'Ditambahkan', text: 'Manifest docs/product.json dan dokumentasi terstruktur untuk pengecekan versi.' },
        ],
      },
      {
        version: 'v2.3.0',
        date: '07 Desember 2026',
        summary: 'Peningkatan dukungan tiga tema HUD (Minimal, Performance, Dashboard) dan fallback RTSS v2.',
        changes: [
          { type: 'Ditambahkan', text: 'Pilihan tema Minimal, Performance, dan Dashboard dengan pratinjau terpisah.' },
          { type: 'Ditingkatkan', text: 'Fallback RTSS Shared Memory v2 ketika sesi dijalankan tanpa hak administrator.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah AeroBoost aman untuk game dengan anti-cheat?',
        answer:
          'Ya. AeroBoost tidak menyuntikkan DLL atau hook ke proses game. Pembacaan FPS diambil dari Windows ETW di level OS atau RTSS Shared Memory v2.',
      },
      {
        question: 'Apakah harus selalu dijalankan sebagai Administrator?',
        answer:
          'Tidak wajib. Aplikasi tetap berjalan sebagai pengguna standar, sedangkan hak Administrator hanya diperlukan untuk pembacaan kernel ETW dan penyesuaian TCP tertentu.',
      },
      {
        question: 'Bagaimana kalau saya ingin mengembalikan setelan Windows seperti semula?',
        answer:
          'Matikan tombol boost atau tutup aplikasi AeroBoost. Snapshot power plan dan setelan jaringan awal akan dipulihkan otomatis.',
      },
    ],
  },
  {
    slug: 'layarkata',
    name: 'LayarKata',
    tagline: 'Asisten teleprompter interview real-time dengan transkripsi suara, mode latihan AI, dan jendela mengambang.',
    category: 'web',
    categoryLabel: 'Aplikasi Web',
    visibilityLabel: 'Live Web · Repo Privat',
    isPrivate: true,
    version: 'v1.5.1',
    releaseDate: '07 Desember 2026',
    license: 'Privat',
    platforms: ['Web App (layarkata.web.id)', 'Browser Desktop Modern'],
    stackSummary: 'React 19 · TypeScript · Node.js Worker · Firebase',
    liveUrl: 'https://layarkata.web.id',
    summary:
      'Aplikasi web asisten teleprompter interview real-time yang sudah berjalan di layarkata.web.id. LayarKata menangkap suara pertanyaan pewawancara, menyusun transkrip dan poin jawaban natural lewat streaming SSE, serta menyediakan mode Latihan Interview AI dan manajemen profil berbasis CV.',
    problemStatement:
      'Saat wawancara daring berlangsung, membuka catatan panjang di dokumen terpisah sering memecah fokus mata dari kamera dan membuat penyampaian terdengar kaku.',
    highlights: [
      'Teleprompter real-time dengan streaming jawaban bertahap (SSE) dan mode Latihan Interview AI plus evaluasi akhir.',
      'Profil karier dan ekstraksi CV yang disesuaikan dengan posisi yang dilamar (Basic, Go, dan Profesional).',
      'Login Google dengan validasi token, rate limit, dan pencatatan kuota mingguan di server Node.js.',
    ],
    features: [
      {
        title: 'Teleprompter Interview Real-Time',
        description:
          'Merekam audio pertanyaan pewawancara, mentranskripsikan ucapan, lalu mengalirkan draf poin jawaban natural di jendela baca yang ringkas.',
      },
      {
        title: 'Latihan Interview AI & Evaluasi',
        description:
          'Simulasi tanya-jawab interaktif yang kini juga dibuka untuk paket Basic agar pengguna bisa berlatih sebelum wawancara asli.',
      },
      {
        title: 'Profil & Ekstraksi CV',
        description:
          'Menyimpan beberapa profil posisi kerja atau mengekstrak ringkasan CV sehingga saran jawaban nyambung dengan pengalaman pengguna.',
      },
      {
        title: 'Keamanan & Kuota Server-Side',
        description:
          'Pembatasan kuota mingguan, batas profil per paket, dan rate limit seluruhnya divalidasi di worker Node.js serta aturan Firestore.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Audio & Auth',
        title: 'Login & Tangkap Suara',
        detail: 'Sesi diverifikasi lewat Firebase Auth sebelum mikrofon menangkap pertanyaan.',
      },
      {
        stage: '02 · Worker API',
        title: 'Cek Kuota & Rate Limit',
        detail: 'Worker Node.js memeriksa batas kuota mingguan dan profil di Firestore.',
      },
      {
        stage: '03 · Streaming SSE',
        title: 'Susun Jawaban Natural',
        detail: 'Server mengalirkan poin jawaban sesuai konteks CV dan profil posisi.',
      },
      {
        stage: '04 · Stage UI',
        title: 'Tampil di Teleprompter',
        detail: 'Teks ditampilkan di panel baca kontras tinggi yang nyaman di layar 1280×800 ke atas.',
      },
    ],
    specs: [
      { label: 'Alamat Live', value: 'https://layarkata.web.id' },
      { label: 'Versi Aktif', value: 'v1.5.1 (07 Des 2026)' },
      { label: 'Frontend', value: 'React 19 + TypeScript + Tailwind CSS' },
      { label: 'Backend & Auth', value: 'Node.js Worker + Firebase Auth + Firestore' },
      { label: 'Paket Layanan', value: 'Basic (gratis), Go, Profesional' },
      { label: 'Status Kode Sumber', value: 'Repositori Privat (tidak dipublikasikan)' },
    ],
    installMethods: [
      {
        id: 'web',
        platform: 'Akses Web Langsung',
        command: 'https://layarkata.web.id',
        fileSize: 'Aplikasi Web (tanpa instalasi)',
        requirement: 'Browser desktop modern + izin mikrofon + akun Google',
        sha256: 'Berjalan di HTTPS dengan sertifikat SSL aktif',
        notes: 'Cukup buka layarkata.web.id, masuk dengan akun Google, dan pilih profil atau mulai mode latihan.',
      },
    ],
    shortcuts: [
      { keys: ['Mic', 'Start'], action: 'Mulai atau hentikan pendengaran pertanyaan pewawancara', group: 'Audio' },
      { keys: ['Latihan', 'AI'], action: 'Masuk ke simulasi interview dengan evaluasi akhir', group: 'Mode' },
      { keys: ['Profil', 'CV'], action: 'Pilih profil posisi kerja atau unggah ringkasan CV', group: 'Persiapan' },
    ],
    releases: [
      {
        version: 'v1.5.1',
        date: '07 Desember 2026',
        summary: 'Pemindahan metering kuota ke server, pembukaan Latihan Interview AI untuk Basic, dan penyempurnaan tata letak.',
        changes: [
          { type: 'Ditingkatkan', text: 'Metering kuota mingguan, batas profil, dan daftar presence dipindah penuh ke worker server.' },
          { type: 'Ditambahkan', text: 'Fitur Latihan Interview AI dibuka untuk paket Basic dengan kuota pertanyaan mingguan terpisah.' },
          { type: 'Ditingkatkan', text: 'Jarak vertikal dan padding panel audio dirapikan untuk layar 1280×800.' },
        ],
      },
      {
        version: 'v1.4.0',
        date: '06 Desember 2026',
        summary: 'Penguatan keamanan Firestore rules, fail-closed quota check, dan rate limit per IP/UID.',
        changes: [
          { type: 'Ditingkatkan', text: 'Penolakan otomatis (fail-closed) ketika data kuota akun tidak dapat dibaca.' },
          { type: 'Ditambahkan', text: 'Rate limit sliding window untuk endpoint stream, latihan, ekstraksi CV, dan redeem.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Di mana saya bisa mencoba LayarKata?',
        answer:
          'LayarKata sudah aktif dan bisa langsung diakses melalui browser di https://layarkata.web.id menggunakan login Google.',
      },
      {
        question: 'Kenapa kode sumber LayarKata tidak ada di GitHub publik?',
        answer:
          'Karena LayarKata adalah layanan web aktif dengan autentikasi, kuota paket, dan integrasi API server-side sehingga repositorinya dijaga privat.',
      },
      {
        question: 'Apakah paket gratis (Basic) bisa mencoba fitur latihan?',
        answer:
          'Ya, sejak rilis v1.5.1 mode Latihan Interview AI sudah dibuka untuk paket Basic dengan kuota pertanyaan mingguan tersendiri.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): SoftwareProject | undefined {
  return SOFTWARE_PROJECTS.find((project) => project.slug === slug);
}
