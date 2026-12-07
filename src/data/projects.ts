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
    tagline: 'Asisten teleprompter interview real-time dengan transkripsi suara dan jendela mengambang.',
    category: 'web',
    categoryLabel: 'Aplikasi Web',
    visibilityLabel: 'Aplikasi Web · Privat',
    isPrivate: true,
    version: 'Build Aktif',
    releaseDate: 'Desember 2026',
    license: 'Privat',
    platforms: ['Browser Modern (Desktop)', 'Web Audio API'],
    stackSummary: 'TypeScript · React · Web Audio API',
    summary:
      'Aplikasi web teleprompter untuk membantu sesi interview secara real-time. Sistem menangkap suara pertanyaan pewawancara, menyusun transkrip langsung, dan menampilkan draf poin jawaban yang natural di jendela mengambang yang bersih.',
    problemStatement:
      'Saat wawancara teknis atau HR secara daring, membuka catatan panjang di dokumen terpisah sering memecah fokus mata dari kamera dan memperlambat alur bicara.',
    highlights: [
      'Transkripsi pertanyaan pewawancara secara real-time dengan latensi rendah.',
      'Penyusunan poin jawaban ringkas agar penyampaian tetap natural dan tidak kaku seperti membaca skrip.',
      'Jendela mengambang berkontras tinggi yang nyaman dibaca sekilas di dekat kamera.',
    ],
    features: [
      {
        title: 'Transkripsi Suara Real-Time',
        description:
          'Menangkap audio pewawancara dan mengubah pertanyaan lisan menjadi teks terstruktur di layar secara bertahap.',
      },
      {
        title: 'Draf Poin Jawaban Natural',
        description:
          'Menampilkan inti jawaban dalam kalimat pendek dan terarah supaya tetap enak diucapkan dengan gaya bicara sendiri.',
      },
      {
        title: 'Jendela Mengambang Ringkas',
        description:
          'Panel baca dirancang hemat ruang dengan tipografi lega agar bisa diletakkan tepat di bawah webcam.',
      },
      {
        title: 'Repositori & Akses Privat',
        description:
          'Kode sumber LayarKata disimpan di repositori privat dan tidak dipublikasikan ke GitHub umum.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Audio Input',
        title: 'Tangkap Suara',
        detail: 'Mengambil aliran audio mikrofon atau sistem lewat antarmuka browser.',
      },
      {
        stage: '02 · Transkrip',
        title: 'Deteksi Pertanyaan',
        detail: 'Mengubah ucapan pewawancara menjadi teks bersih secara real-time.',
      },
      {
        stage: '03 · Sintesis',
        title: 'Susun Poin Jawaban',
        detail: 'Menghasilkan ringkasan jawaban natural sesuai konteks pertanyaan.',
      },
      {
        stage: '04 · Teleprompter',
        title: 'Tampil Mengambang',
        detail: 'Menampilkan teks siap baca di jendela ringkas dekat area kamera.',
      },
    ],
    specs: [
      { label: 'Status Proyek', value: 'Privat (Kode sumber tidak dipublikasikan)' },
      { label: 'Antarmuka', value: 'React + TypeScript + Tailwind CSS' },
      { label: 'Pemrosesan Audio', value: 'Web Audio API / Browser Media Stream' },
      { label: 'Fokus Desain', value: 'Keterbacaan cepat dan jendela mengambang' },
    ],
    installMethods: [
      {
        id: 'private',
        platform: 'Status Akses (Privat)',
        command: '# LayarKata dikelola di repositori privat.\n# Tidak ada rilis publik atau tautan clone terbuka.',
        fileSize: 'Aplikasi Web',
        requirement: 'Browser modern dengan izin audio/mikrofon',
        sha256: 'Tidak dipublikasikan untuk umum',
        notes: 'Halaman ini mendokumentasikan konsep dan arsitektur LayarKata tanpa membuka repositori privatnya.',
      },
    ],
    shortcuts: [
      { keys: ['Mic', 'Toggle'], action: 'Mulai atau jeda penangkapan suara pertanyaan', group: 'Audio' },
      { keys: ['Clear'], action: 'Bersihkan transkrip dan mulai sesi pertanyaan baru', group: 'Sesi' },
      { keys: ['Float', 'Window'], action: 'Posisikan panel teleprompter di dekat kamera', group: 'Tampilan' },
    ],
    releases: [
      {
        version: 'Build Aktif',
        date: 'Desember 2026',
        summary: 'Penyempurnaan alur transkripsi real-time dan keterbacaan jendela mengambang.',
        changes: [
          { type: 'Ditingkatkan', text: 'Penyusunan poin jawaban dibuat lebih ringkas agar mudah dipindai sekilas.' },
          { type: 'Ditingkatkan', text: 'Kontras teks dan jarak baris disesuaikan untuk pembacaan cepat.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Kenapa tidak ada tombol unduh atau link GitHub untuk LayarKata?',
        answer:
          'Karena kode sumber dan konfigurasi LayarKata disimpan di repositori privat. Di situs ini saya hanya menampilkan ringkasan fungsi dan pratinjau antarmukanya.',
      },
      {
        question: 'Apakah LayarKata menggantikan seluruh ucapan saat interview?',
        answer:
          'Tidak. Tujuannya memberi pegangan struktur poin agar jawaban tetap runtut dan tidak blank saat ditanya mendadak, sementara penyampaiannya tetap dari Anda sendiri.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): SoftwareProject | undefined {
  return SOFTWARE_PROJECTS.find((project) => project.slug === slug);
}
