export type ProjectSlug = 'aeroboost' | 'aerodisk' | 'aerocast' | 'layarkata';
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
    manifestUrl: 'https://raw.githubusercontent.com/asdofficial/aeroboost/main/docs/product.json',
    summary:
      'Utilitas tunggal berbentuk satu berkas .exe tanpa instalasi untuk memantau FPS, frame time, dan 1% Low langsung dari Windows ETW tanpa injeksi DLL, sekaligus menerapkan penyesuaian sistem yang otomatis pulih saat aplikasi ditutup.',
    problemStatement:
      'Banyak overlay FPS mengandalkan injeksi DLL yang rawan ditolak anti-cheat, sementara skrip optimizer sering mengubah setelan Windows secara permanen tanpa cadangan.',
    highlights: [
      'Nol injeksi DLL: membaca metrik frame dari Microsoft-Windows-DXGI / DxgKrnl (dengan cadangan RTSS Shared Memory v2).',
      'Compact Mini HUD (400×28) dengan 5 posisi layar, Safe RAM Optimizer (EmptyWorkingSet), dan pemantauan multi-GPU/CPU.',
      'Aman bersama anti-cheat: sudah diuji pada Wuthering Waves, Genshin Impact, eFootball, dan Valorant.',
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
          'Power plan, fast timer 1.0ms, dan parameter jaringan dicadangkan sebelum mode boost aktif, lalu dipulihkan otomatis saat boost dimatikan atau aplikasi ditutup.',
      },
      {
        title: 'Compact Mini HUD & 3 Tema',
        description:
          'Tersedia overlay tipis 400×28 always-on-top dengan 5 posisi tetap, serta tema Minimal, Performance, dan Dashboard.',
      },
      {
        title: 'Safe RAM Optimizer & Sensor Lengkap',
        description:
          'Memakai Windows EmptyWorkingSet API untuk memangkas memori latar belakang tanpa menutup aplikasi, plus memantau multi-GPU, disk, dan suhu CPU.',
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
        detail: 'Menampilkan FPS, frame time, dan 1% Low sesuai tema atau Mini HUD.',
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
      { keys: ['Mini', 'HUD'], action: 'Overlay always-on-top 400×28 dengan 5 posisi tetap', group: 'Overlay' },
      { keys: ['Boost', 'Toggle'], action: 'Mengaktifkan atau mengembalikan power plan dan setelan TCP', group: 'Kontrol' },
      { keys: ['Trim', 'RAM'], action: 'Membersihkan working set memori latar belakang via EmptyWorkingSet', group: 'Kontrol' },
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
    slug: 'aerodisk',
    name: 'AeroDisk',
    tagline: 'Penganalisis penyimpanan Windows dan manajer pembersihan aman berbasis Tauri 2 dan Rust.',
    category: 'windows',
    categoryLabel: 'Utilitas Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v1.0.1',
    releaseDate: '14 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 (64-bit)', 'Windows 11 (64-bit)'],
    stackSummary: 'Tauri 2 · Rust · React · TypeScript',
    repoUrl: 'https://github.com/asdofficial/aerodisk',
    downloadUrl: 'https://github.com/asdofficial/aerodisk/releases/latest/download/AeroDisk.exe',
    downloadFilename: 'AeroDisk.exe',
    manifestUrl: 'https://raw.githubusercontent.com/asdofficial/aerodisk/main/docs/product.json',
    summary:
      'Aplikasi desktop lokal-pertama untuk memetakan isi drive Windows dengan scanner Rust berkecepatan tinggi, menelusuri folder terdalam tanpa pemindaian ulang, dan membersihkan cache aman dengan verifikasi checksum SHA-256.',
    problemStatement:
      'Banyak pembersih disk berjalan lambat di folder bersarang, salah menghitung hard-link atau file cloud OneDrive, dan menghapus berkas tanpa batas keamanan yang jelas.',
    highlights: [
      'Scanner Rust native dengan dukungan long-path (\\\\?\\), proteksi loop reparse-point, dan deduplikasi hard-link NTFS.',
      'Treemap interaktif dan Storage Explorer tervirtualisasi tanpa rescan ulang saat berpindah folder.',
      'Safe Cleanup Engine 4 tingkat keamanan dengan checksum rencana SHA-256, Recycle Bin, dan log audit SQLite lokal.',
    ],
    features: [
      {
        title: 'Native Deep Scan Engine',
        description:
          'Memindai drive secara paralel dengan batas konkurensi terkontrol, menghindari hidrasi file cloud placeholder, serta menghitung ukuran terkompresi via GetCompressedFileSizeW.',
      },
      {
        title: 'Storage Breakdown & Treemap',
        description:
          'Memisahkan porsi file pengguna, ruang sistem/terproteksi, dan ruang kosong dengan peta treemap interaktif.',
      },
      {
        title: 'Virtualized Storage Explorer',
        description:
          'Menjelajahi folder besar dan daftar file terbesar secara instan tanpa memindai ulang, lengkap dengan filter ekstensi dan integrasi Windows Explorer.',
      },
      {
        title: 'Safe Cleanup Engine',
        description:
          'Mengelompokkan item ke 4 tingkat keamanan (Safe, Review, Caution, Protected) dengan revalidasi disk sebelum eksekusi dan log audit SQLite lokal.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Discovery',
        title: 'Deteksi Drive & Batas',
        detail: 'Memetakan volume NTFS dan memisahkan area sistem sebelum pemindaian.',
      },
      {
        stage: '02 · Rust Scan',
        title: 'Deep Scan Paralel',
        detail: 'Menghitung ukuran riil tanpa memicu unduhan file cloud atau loop symlink.',
      },
      {
        stage: '03 · Treemap UI',
        title: 'Eksplorasi Tanpa Rescan',
        detail: 'Menampilkan treemap dan daftar folder virtualized di WebView2.',
      },
      {
        stage: '04 · Safe Clean',
        title: 'Verifikasi SHA-256',
        detail: 'Memvalidasi ulang target, memindah ke Recycle Bin, dan mencatat ke SQLite.',
      },
    ],
    specs: [
      { label: 'Versi Rilis', value: 'v1.0.1 (14 Des 2026)' },
      { label: 'Ukuran Biner', value: '24,64 MB (AeroDisk.exe)' },
      { label: 'Runtime Antarmuka', value: 'Tauri 2 + Microsoft Edge WebView2' },
      { label: 'Mesin Pemindai', value: 'Rust Native (Win32 API & NTFS)' },
      { label: 'Privasi & Jaringan', value: '100% Offline (cek update opsional)' },
      { label: 'Lisensi', value: 'MIT' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Portable (.exe)',
        command: 'Get-FileHash .\\AeroDisk.exe -Algorithm SHA256',
        fileSize: '24,64 MB (AeroDisk.exe)',
        requirement: 'Windows 10 / 11 64-bit, Edge WebView2',
        sha256: '134d71ce5d21fd51bc5ae97dfbc19338f0cddafb9fa05e7162d5ec511a838b52',
        notes: 'Unduh AeroDisk.exe dari GitHub Releases lalu jalankan verifikasi SHA-256 di PowerShell.',
      },
      {
        id: 'powershell',
        platform: 'PowerShell Download',
        command:
          'Invoke-WebRequest -Uri "https://github.com/asdofficial/aerodisk/releases/latest/download/AeroDisk.exe" -OutFile "AeroDisk.exe"\nGet-FileHash .\\AeroDisk.exe -Algorithm SHA256',
        fileSize: '24,64 MB (unduh langsung)',
        requirement: 'Windows PowerShell 5.1+ / PowerShell 7',
        sha256: '134d71ce5d21fd51bc5ae97dfbc19338f0cddafb9fa05e7162d5ec511a838b52',
        notes: 'Cocok untuk mengunduh versi terbaru dan langsung memeriksa integritas biner.',
      },
      {
        id: 'source',
        platform: 'Build dari Sumber',
        command: 'git clone https://github.com/asdofficial/aerodisk.git\ncd aerodisk && npm install && npm run tauri build',
        fileSize: 'Repositori sumber',
        requirement: 'Rust toolchain, Node.js 20+, Windows 10/11',
        sha256: 'Cek tag rilis v1.0.1 di repositori asdofficial/aerodisk',
        notes: 'Dokumentasi dan manifest product.json tersedia di folder docs/.',
      },
    ],
    shortcuts: [
      { keys: ['Scan', 'Drive'], action: 'Memulai pemindaian mendalam paralel pada drive terpilih', group: 'Pemindaian' },
      { keys: ['Treemap'], action: 'Klik blok folder untuk drill-down tanpa rescan ulang', group: 'Navigasi' },
      { keys: ['Cleanup', 'Plan'], action: 'Tinjau 4 tingkat keamanan sebelum memindahkan ke Recycle Bin', group: 'Pembersihan' },
      { keys: ['About', 'Update'], action: 'Cek pembaruan manual opt-in lewat GitHub Releases', group: 'Pembaruan' },
    ],
    releases: [
      {
        version: 'v1.0.1',
        date: '14 Desember 2026',
        summary: 'Penambahan pemeriksa pembaruan manual opt-in di halaman About.',
        changes: [
          { type: 'Ditambahkan', text: 'Fitur Check for Updates manual (check_for_updates) dengan fallback VERSION.txt dan pratinjau catatan rilis.' },
        ],
      },
      {
        version: 'v1.0.0',
        date: '14 Desember 2026',
        summary: 'Rilis perdana mesin scan Rust, treemap interaktif, explorer tervirtualisasi, dan pembersihan aman.',
        changes: [
          { type: 'Ditambahkan', text: 'Deep Scan Engine dengan dukungan long-path, proteksi reparse-point, dan deduplikasi hard-link NTFS.' },
          { type: 'Ditambahkan', text: 'Safe Cleanup Engine 4 tingkat keamanan dengan checksum SHA-256 dan log audit SQLite lokal.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah AeroDisk akan mengunduh file OneDrive atau iCloud yang masih online-only?',
        answer:
          'Tidak. Scanner Rust membaca atribut file dan melewati hidrasi cloud placeholder sehingga kuota internet maupun ruang disk Anda tidak terpakai.',
      },
      {
        question: 'Apakah file yang dibersihkan langsung hilang permanen?',
        answer:
          'Secara default pembersihan memisahkan opsi Recycle Bin dan hapus permanen, serta selalu memvalidasi ulang target dan mencatatnya ke log SQLite lokal.',
      },
    ],
  },
  {
    slug: 'aerocast',
    name: 'AeroCast',
    tagline: 'Mirroring dan kontrol layar Windows jarak jauh langsung dari browser tanpa aplikasi client.',
    category: 'windows',
    categoryLabel: 'Utilitas Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v0.1.3',
    releaseDate: '13 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 / 11 (Host)', 'Browser Modern (HP / Desktop Client)'],
    stackSummary: 'Python · FastAPI · React · pywebview (DWM Acrylic)',
    repoUrl: 'https://github.com/asdofficial/aerocast',
    downloadUrl: 'https://github.com/asdofficial/aerocast/releases/latest/download/Setup_AeroCast.exe',
    downloadFilename: 'Setup_AeroCast.exe',
    summary:
      'Mengubah PC Windows menjadi host remote desktop yang bisa diakses dari browser HP atau laptop lain lewat QR code. Mendukung routing otomatis Wi-Fi LAN maupun tunnel luar jaringan, streaming audio WASAPI, multi-monitor, serta kontrol sentuh.',
    problemStatement:
      'Mengakses PC dari HP atau perangkat lain biasanya mengharuskan pemasangan aplikasi client khusus di kedua sisi dan konfigurasi jaringan yang merepotkan.',
    highlights: [
      'Tanpa aplikasi client: cukup pindai QR code atau buka tautan di Safari/Chrome lalu masukkan PIN.',
      'Smart routing: satu tautan bekerja di Wi-Fi lokal maupun lewat tunnel saat berada di luar jaringan.',
      'Tampilan host Windows 11 Liquid Glass (pywebview + DWM Acrylic), anti-sleep otomatis, dan audio WASAPI loopback.',
    ],
    features: [
      {
        title: 'Smart Connection Routing & QR Code',
        description:
          'Menghasilkan satu tautan dan QR code untuk koneksi cepat via Wi-Fi lokal maupun tunnel eksternal saat Anda sedang di luar.',
      },
      {
        title: 'DPI-Aware Capture & Multi-Monitor',
        description:
          'Menangani scaling layar Windows (100%, 125%, 150%) tanpa terpotong, mendukung perpindahan antar monitor, pinch-to-zoom, dan virtual pointer.',
      },
      {
        title: 'WASAPI Loopback Audio Streaming',
        description:
          'Mengalirkan audio sistem Windows secara langsung ke browser client lewat WebSocket.',
      },
      {
        title: 'Anti-Sleep & Proteksi PIN',
        description:
          'Menjaga layar host tetap terjaga selama sesi aktif via SetThreadExecutionState dan mewajibkan PIN sebelum kendali dibuka.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Host UI',
        title: 'Start Host & PIN',
        detail: 'Jendela pywebview DWM Acrylic menyiapkan PIN dan kode QR koneksi.',
      },
      {
        stage: '02 · Capture',
        title: 'Tangkap Layar & Audio',
        detail: 'FastAPI mengambil frame DPI-aware (mss) dan audio WASAPI loopback.',
      },
      {
        stage: '03 · WebSocket',
        title: 'Stream ke Browser',
        detail: 'Mengirim aliran gambar dan audio lewat LAN atau tunnel ke client.',
      },
      {
        stage: '04 · Input',
        title: 'Kontrol Balik ke PC',
        detail: 'Meneruskan gestur sentuh, mouse, dan keyboard dari browser ke Windows.',
      },
    ],
    specs: [
      { label: 'Versi Rilis', value: 'v0.1.3 (13 Des 2026)' },
      { label: 'Ukuran Installer', value: '76,84 MB (Setup_AeroCast.exe)' },
      { label: 'Host Desktop', value: 'Python · FastAPI · pywebview (DWM Acrylic)' },
      { label: 'Web Client', value: 'React · TypeScript · Tailwind (singlefile)' },
      { label: 'Audio & Input', value: 'WASAPI Loopback · Touch / Mouse / Keyboard' },
      { label: 'Lisensi', value: 'MIT' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Installer (.exe)',
        command: 'Get-FileHash .\\Setup_AeroCast.exe -Algorithm SHA256',
        fileSize: '76,84 MB (Setup_AeroCast.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '55245231405ba010bbb462314a2da4584acdc8cb0299badb3026f086d276d72c',
        notes: 'Unduh Setup_AeroCast.exe dari GitHub Releases lalu verifikasi checksum di PowerShell.',
      },
      {
        id: 'launcher',
        platform: 'Launcher Portabel (.bat)',
        command: 'git clone https://github.com/asdofficial/aerocast.git\ncd aerocast && .\\Run` AeroCast.bat',
        fileSize: 'Repositori sumber',
        requirement: 'Python 3.10+, Windows 10/11',
        sha256: 'Cek tag rilis v0.1.3 di repositori asdofficial/aerocast',
        notes: 'Run AeroCast.bat otomatis memasang paket Python dari requirements.txt pada pemakaian pertama.',
      },
      {
        id: 'source',
        platform: 'Build dari Sumber',
        command: 'npm install && npm run build\npip install -r requirements.txt && python app.py',
        fileSize: 'Repositori sumber',
        requirement: 'Node.js 20+, Python 3.10+',
        sha256: 'Cek tag rilis v0.1.3 di repositori asdofficial/aerocast',
        notes: 'Panduan lengkap berbahasa Indonesia tersedia di berkas PANDUAN_PAKAI.md.',
      },
    ],
    shortcuts: [
      { keys: ['PIN', '1234'], action: 'PIN bawaan saat membuka sesi di browser (bisa diubah di host)', group: 'Keamanan' },
      { keys: ['Pinch', 'Zoom'], action: 'Perbesar atau perkecil area layar dari browser sentuh', group: 'Kontrol' },
      { keys: ['Monitor', 'Switch'], action: 'Pindah antar monitor individu atau tampilan gabungan', group: 'Tampilan' },
      { keys: ['Audio', 'WASAPI'], action: 'Aktifkan atau bisukan streaming audio sistem ke browser', group: 'Audio' },
    ],
    releases: [
      {
        version: 'v0.1.3',
        date: '13 Desember 2026',
        summary: 'Pembaruan antarmuka host dengan efek Windows 11 Liquid Glass (pywebview + DWM Acrylic).',
        changes: [
          { type: 'Ditingkatkan', text: 'Jendela frameless dengan sudut membulat, efek tembus DWM Acrylic, dan ikon taskbar HD.' },
        ],
      },
      {
        version: 'v0.1.2',
        date: '13 Desember 2026',
        summary: 'Penyempurnaan koneksi routing dan stabilitas streaming.',
        changes: [
          { type: 'Ditingkatkan', text: 'Perbaikan alur koneksi QR code dan kestabilan stream WebSocket.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah saya harus menginstal aplikasi di HP untuk memakai AeroCast?',
        answer:
          'Tidak. Client berjalan sepenuhnya di browser modern (Safari, Chrome, Edge) dengan memindai QR code dari aplikasi host di Windows.',
      },
      {
        question: 'Apakah AeroCast bisa dipakai di luar jaringan Wi-Fi rumah?',
        answer:
          'Bisa. AeroCast mendukung routing pintar yang menggabungkan akses Wi-Fi lokal dan tunnel eksternal.',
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
