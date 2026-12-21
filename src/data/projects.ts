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
      { stage: '01 · Snapshot', title: 'Simpan Kondisi Awal', detail: 'Mencatat power plan aktif dan setelan TCP sebelum tweak diterapkan.' },
      { stage: '02 · ETW Listener', title: 'Pantau Event Kernel', detail: 'Membaca event DXGI dan DxgKrnl (atau RTSS v2) tanpa menyentuh memori game.' },
      { stage: '03 · HUD Overlay', title: 'Render di WebView2', detail: 'Menampilkan FPS, frame time, dan 1% Low sesuai tema atau Mini HUD.' },
      { stage: '04 · Restore', title: 'Pulihkan Otomatis', detail: 'Mengembalikan seluruh setelan Windows saat boost berhenti atau keluar.' },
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
        answer: 'Ya. AeroBoost tidak menyuntikkan DLL atau hook ke proses game. Pembacaan FPS diambil dari Windows ETW di level OS atau RTSS Shared Memory v2.',
      },
      {
        question: 'Apakah harus selalu dijalankan sebagai Administrator?',
        answer: 'Tidak wajib. Aplikasi tetap berjalan sebagai pengguna standar, sedangkan hak Administrator hanya diperlukan untuk pembacaan kernel ETW dan penyesuaian TCP tertentu.',
      },
      {
        question: 'Bagaimana kalau saya ingin mengembalikan setelan Windows seperti semula?',
        answer: 'Matikan tombol boost atau tutup aplikasi AeroBoost. Snapshot power plan dan setelan jaringan awal akan dipulihkan otomatis.',
      },
    ],
  },
  {
    slug: 'aerodisk',
    name: 'AeroDisk',
    tagline: 'Penganalisis penyimpanan Windows, Security Guard offline, optimizer aman, dan diagnostik crash.',
    category: 'windows',
    categoryLabel: 'Utilitas Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v1.1.0',
    releaseDate: '20 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 (64-bit)', 'Windows 11 (64-bit)'],
    stackSummary: 'Tauri 2 · Rust · React · TypeScript',
    repoUrl: 'https://github.com/asdofficial/aerodisk',
    downloadUrl: 'https://github.com/asdofficial/aerodisk/releases/latest/download/AeroDisk.exe',
    downloadFilename: 'AeroDisk.exe',
    manifestUrl: 'https://raw.githubusercontent.com/asdofficial/aerodisk/main/docs/product.json',
    summary:
      'Aplikasi desktop lokal-pertama berbasis Tauri 2 dan Rust untuk memetakan isi drive Windows dengan treemap interaktif, membersihkan cache aman, mengaudit proses lewat Security Guard offline, menerapkan 8 optimasi reversible, dan membaca diagnostik crash 30 hari terakhir.',
    problemStatement:
      'Banyak pembersih disk lambat di folder bersarang, salah menghitung hard-link atau file cloud OneDrive, dan belum menyediakan audit keamanan serta diagnostik error Windows di satu tempat.',
    highlights: [
      'Deep Scan Rust native (long-path, deduplikasi NTFS hard-link, tanpa hidrasi cloud) dengan treemap tanpa rescan.',
      'Security Guard offline: audit proses, LOLBin, persistensi startup, hash SHA-256, dan scan Windows Defender.',
      'Safe System Optimizer (8 tweak reversible + SQLite backup) dan diagnostik Event Log/BSOD 30 hari plus 4 tema UI.',
    ],
    features: [
      {
        title: 'Native Deep Scan & Treemap',
        description: 'Memindai drive secara paralel dengan dukungan long-path (\\\\?\\), proteksi loop reparse-point, dan ukuran terkompresi via GetCompressedFileSizeW.',
      },
      {
        title: 'Security Guard (Offline Auditor)',
        description: 'Memeriksa proses aktif, indikasi cryptominer, skrip terobfuskasi (LOLBin), serta entri Run/Startup/Scheduled Tasks berdampingan dengan scan MpCmdRun.exe.',
      },
      {
        title: 'Safe System Optimizer',
        description: '8 optimasi Windows yang bisa dibalikkan dengan cadangan SQLite (tweak_backups) dan pagar perangkat (misalnya memblokir tweak RAM pada perangkat di bawah 8 GB).',
      },
      {
        title: 'System Repair & Crash Diagnostics',
        description: 'Membaca Event Log 30 hari (BugCheck 1001, Kernel-Power 41, Disk 55/7/51), mendekode kode BSOD offline, serta menyediakan pintasan DISM, SFC, CHKDSK, dan Reboot-to-UEFI.',
      },
    ],
    architectureSteps: [
      { stage: '01 · Rust Scan', title: 'Deep Scan Paralel', detail: 'Memetakan volume NTFS tanpa memicu hidrasi cloud atau loop symlink.' },
      { stage: '02 · Security Guard', title: 'Audit Heuristik Offline', detail: 'Memeriksa proses aktif, persistensi, dan hash SHA-256 secara read-only.' },
      { stage: '03 · Optimizer', title: 'Tweak & Cleanup Aman', detail: 'Mencadangkan setelan ke SQLite dan memvalidasi checksum sebelum eksekusi.' },
      { stage: '04 · Diagnostics', title: 'Log Crash & Perbaikan', detail: 'Menampilkan riwayat Event Log 30 hari dan decoder BSOD offline.' },
    ],
    specs: [
      { label: 'Versi Rilis', value: 'v1.1.0 (20 Des 2026)' },
      { label: 'Ukuran Biner', value: '11,77 MB (AeroDisk.exe) / 3,08 MB Setup' },
      { label: 'Runtime Antarmuka', value: 'Tauri 2 + Microsoft Edge WebView2' },
      { label: 'Tema Tampilan', value: 'Nordic Light, Graphite Dark, Telemetry Deck, Obsidian Carbon' },
      { label: 'Privasi & Jaringan', value: '100% Offline (cek update opsional)' },
      { label: 'Lisensi', value: 'MIT' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Portable (.exe)',
        command: 'Get-FileHash .\\AeroDisk.exe -Algorithm SHA256',
        fileSize: '11,77 MB (AeroDisk.exe)',
        requirement: 'Windows 10 / 11 64-bit, Edge WebView2',
        sha256: 'dd6c0878c863328adbb8c6eb10d41ba7f55b45e046667cfe5a82570ee673f384',
        notes: 'Unduh AeroDisk.exe dari GitHub Releases v1.1.0 lalu verifikasi SHA-256 di PowerShell.',
      },
      {
        id: 'installer',
        platform: 'Windows Installer (.exe)',
        command: 'Get-FileHash .\\AeroDisk_1.1.0_x64-setup.exe -Algorithm SHA256',
        fileSize: '3,08 MB (AeroDisk_1.1.0_x64-setup.exe)',
        requirement: 'Windows 10 / 11 64-bit, Edge WebView2',
        sha256: '77609a9ec775b1a7885cd1180d75209b5ef1a52553d3058c184c49d695a59cb7',
        notes: 'Versi installer ringkas dengan shortcut otomatis di Start Menu.',
      },
      {
        id: 'source',
        platform: 'Build dari Sumber',
        command: 'git clone https://github.com/asdofficial/aerodisk.git\ncd aerodisk && npm install && npm run tauri build',
        fileSize: 'Repositori sumber',
        requirement: 'Rust toolchain, Node.js 20+, Windows 10/11',
        sha256: 'Cek berkas SHA256SUMS.txt pada rilis v1.1.0 di GitHub',
        notes: 'Manifest product.json dan catatan perubahan lengkap tersedia di repositori.',
      },
    ],
    shortcuts: [
      { keys: ['Scan', 'Drive'], action: 'Memulai pemindaian mendalam paralel pada drive terpilih', group: 'Pemindaian' },
      { keys: ['Theme', '4 Mode'], action: 'Ganti tema Nordic Light, Graphite Dark, Telemetry Deck, atau Obsidian Carbon', group: 'Tampilan' },
      { keys: ['Security', 'Guard'], action: 'Audit heuristik proses aktif, persistensi, dan scan Defender', group: 'Keamanan' },
      { keys: ['System', 'Repair'], action: 'Cek Event Log 30 hari, decoder BSOD, DISM, SFC, dan CHKDSK', group: 'Diagnostik' },
    ],
    releases: [
      {
        version: 'v1.1.0',
        date: '20 Desember 2026',
        summary: 'Pembaruan besar dengan 4 tema baru, Security Guard offline, Safe System Optimizer, dan diagnostik crash.',
        changes: [
          { type: 'Ditambahkan', text: 'Security Guard (read-only) untuk audit proses, LOLBin, persistensi, dan scan Windows Defender.' },
          { type: 'Ditambahkan', text: 'Safe System Optimizer (8 tweak reversible dengan SQLite tweak_backups) dan System Repair & Crash Diagnostics.' },
          { type: 'Ditambahkan', text: '4 tema tampilan: Nordic Light, Graphite Dark, Telemetry Deck, dan Obsidian Carbon.' },
        ],
      },
      {
        version: 'v1.0.1',
        date: '14 Desember 2026',
        summary: 'Penambahan pemeriksa pembaruan manual opt-in di halaman About.',
        changes: [{ type: 'Ditambahkan', text: 'Fitur Check for Updates manual dengan fallback VERSION.txt dan pratinjau catatan rilis.' }],
      },
    ],
    faqs: [
      {
        question: 'Apakah AeroDisk akan mengunduh file OneDrive atau iCloud yang masih online-only?',
        answer: 'Tidak. Scanner Rust membaca atribut file dan melewati hidrasi cloud placeholder sehingga kuota internet maupun ruang disk Anda tidak terpakai.',
      },
      {
        question: 'Apakah modul Optimizer di v1.1.0 aman untuk laptop?',
        answer: 'Ya. Setiap tweak dicadangkan ke SQLite sebelum diterapkan dan dilengkapi penjaga perangkat, misalnya peringatan khusus laptop dan pemblokiran tweak memori di bawah 8 GB RAM.',
      },
    ],
  },
  {
    slug: 'aerocast',
    name: 'AeroCast',
    tagline: 'Mirroring dan kontrol layar Windows 81+ FPS langsung dari browser tanpa aplikasi client.',
    category: 'windows',
    categoryLabel: 'Utilitas Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v0.1.7',
    releaseDate: '17 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 / 11 (Host)', 'Browser Modern (HP / Desktop Client)'],
    stackSummary: 'Python · FastAPI · DXGI (dxcam) · React',
    repoUrl: 'https://github.com/asdofficial/aerocast',
    downloadUrl: 'https://github.com/asdofficial/aerocast/releases/latest/download/Setup_AeroCast.exe',
    downloadFilename: 'Setup_AeroCast.exe',
    summary:
      'Mengubah PC Windows menjadi host remote desktop berkecepatan tinggi berbasis DXGI GPU (dxcam + simplejpeg, hingga 81+ FPS) yang bisa diakses dari browser HP atau laptop lewat QR code, lengkap dengan PIN 6 digit acak per sesi dan streaming audio WASAPI.',
    problemStatement:
      'Mengakses PC dari HP biasanya mengharuskan pemasangan aplikasi client khusus di kedua sisi dan sering terasa patah-patah saat dipakai di layar sentuh.',
    highlights: [
      'Streaming cepat DXGI GPU (dxcam + simplejpeg, 81+ FPS) dengan pilihan 15 / 30 / 45 / 60 FPS di laptop dan HP.',
      'PIN 6 digit acak per sesi, proteksi CSWSH WebSocket, rate-limit, dan verifikasi SHA-256 pada auto-updater.',
      'Auto-reconnect instan setelah HP tidur, audio WASAPI loopback, serta perbaikan ikon Start Menu/OneDrive Desktop.',
    ],
    features: [
      { title: 'DXGI GPU Streaming (81+ FPS)', description: 'Menangkap frame langsung dari GPU lewat dxcam dan kompresi cepat simplejpeg dengan pilihan target 15, 30, 45, atau 60 FPS.' },
      { title: 'Keamanan Sesi & Auto-Updater SHA-256', description: 'Setiap sesi memakai PIN 6 digit acak, dilindungi proteksi CSWSH WebSocket dan rate-limit, serta pembaruan otomatis diverifikasi SHA-256.' },
      { title: 'UI Mobile & Auto-Reconnect Instan', description: 'Dock sentuh simetris, dukungan safe-area, badge FPS/RTT real-time, dan penyambungan ulang otomatis setelah HP bangun dari sleep.' },
      { title: 'WASAPI Audio & Anti-Sleep Host', description: 'Mengalirkan audio sistem Windows langsung ke browser client dan menjaga layar host tetap terjaga selama sesi aktif.' },
    ],
    architectureSteps: [
      { stage: '01 · Host UI', title: 'Start Host & PIN 6-Digit', detail: 'Jendela pywebview DWM Acrylic membuat PIN acak dan kode QR koneksi.' },
      { stage: '02 · DXGI Capture', title: 'dxcam + simplejpeg', detail: 'Menangkap frame dari GPU dan audio WASAPI loopback berlatensi rendah.' },
      { stage: '03 · WebSocket', title: 'Stream Aman ke Browser', detail: 'Koneksi LAN atau tunnel dengan proteksi CSWSH dan rate-limit.' },
      { stage: '04 · Touch Input', title: 'Kontrol Balik ke PC', detail: 'Meneruskan gestur sentuh, mouse, dan keyboard dari browser ke Windows.' },
    ],
    specs: [
      { label: 'Versi Rilis', value: 'v0.1.7 (17 Des 2026)' },
      { label: 'Ukuran Installer', value: '61,45 MB (Setup_AeroCast.exe)' },
      { label: 'Capture Engine', value: 'DXGI GPU (dxcam) + simplejpeg (81+ FPS)' },
      { label: 'Keamanan', value: 'PIN 6 digit acak · CSWSH Guard · SHA-256 Updater' },
      { label: 'Audio & Input', value: 'WASAPI Loopback · Touch / Mouse / Keyboard' },
      { label: 'Lisensi', value: 'MIT' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Installer (.exe)',
        command: 'Get-FileHash .\\Setup_AeroCast.exe -Algorithm SHA256',
        fileSize: '61,45 MB (Setup_AeroCast.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: 'd83d6d7145bcc75f004b942a269b5d3b47cac9fcf6aa5cab7ce813996c5ab22d',
        notes: 'Unduh Setup_AeroCast.exe dari GitHub Releases v0.1.7 lalu verifikasi checksum di PowerShell.',
      },
      {
        id: 'launcher',
        platform: 'Launcher Portabel (.bat)',
        command: 'git clone https://github.com/asdofficial/aerocast.git\ncd aerocast && .\\Run` AeroCast.bat',
        fileSize: 'Repositori sumber',
        requirement: 'Python 3.10+, Windows 10/11',
        sha256: 'Cek berkas Setup_AeroCast.exe.sha256 pada rilis v0.1.7',
        notes: 'Run AeroCast.bat otomatis memasang paket Python dari requirements.txt pada pemakaian pertama.',
      },
      {
        id: 'source',
        platform: 'Build dari Sumber',
        command: 'npm install && npm run build\npip install -r requirements.txt && python app.py',
        fileSize: 'Repositori sumber',
        requirement: 'Node.js 20+, Python 3.10+',
        sha256: 'Cek tag rilis v0.1.7 di repositori asdofficial/aerocast',
        notes: 'Panduan lengkap berbahasa Indonesia tersedia di berkas PANDUAN_PAKAI.md.',
      },
    ],
    shortcuts: [
      { keys: ['PIN', '6-Digit'], action: 'PIN acak baru dibuat setiap kali sesi host dimulai', group: 'Keamanan' },
      { keys: ['FPS', '15–60'], action: 'Pilih target frame rate langsung dari dock laptop maupun HP', group: 'Performa' },
      { keys: ['Auto', 'Reconnect'], action: 'Tombol Sambung Ulang otomatis aktif setelah perangkat bangun dari sleep', group: 'Koneksi' },
      { keys: ['Audio', 'WASAPI'], action: 'Aktifkan atau bisukan streaming audio sistem ke browser', group: 'Audio' },
    ],
    releases: [
      {
        version: 'v0.1.7',
        date: '17 Desember 2026',
        summary: 'Perbaikan logo shortcut Start Menu dan Desktop pada installer.',
        changes: [{ type: 'Diperbaiki', text: 'Menggunakan ikon HD tertanam di AeroCast.exe dan deteksi otomatis folder OneDrive Desktop.' }],
      },
      {
        version: 'v0.1.6',
        date: '17 Desember 2026',
        summary: 'Mesin streaming DXGI GPU 81+ FPS, perbaikan UI mobile, auto-reconnect, dan penguatan keamanan.',
        changes: [
          { type: 'Ditambahkan', text: 'Streaming cepat DXGI GPU (dxcam) + simplejpeg dengan pilihan 15 / 30 / 45 / 60 FPS.' },
          { type: 'Ditingkatkan', text: 'Dock mobile simetris, badge FPS/RTT real-time, dan auto-reconnect instan setelah HP tidur.' },
          { type: 'Ditingkatkan', text: 'PIN 6 digit acak per sesi, verifikasi SHA-256 auto-updater, proteksi CSWSH WebSocket, dan rate-limit.' },
        ],
      },
    ],
    faqs: [
      { question: 'Apakah saya harus menginstal aplikasi di HP untuk memakai AeroCast?', answer: 'Tidak. Client berjalan sepenuhnya di browser modern (Safari, Chrome, Edge) dengan memindai QR code dari aplikasi host di Windows.' },
      { question: 'Apakah PIN koneksi sekarang masih statis?', answer: 'Tidak. Sejak v0.1.6 AeroCast membuat PIN 6 digit acak baru di setiap sesi host untuk keamanan lebih baik.' },
    ],
  },
  {
    slug: 'aerocam',
    name: 'Aerocam',
    tagline: 'Webcam dan mikrofon nirkabel ringan tanpa watermark untuk Windows 11 lewat WebRTC P2P.',
    category: 'windows',
    categoryLabel: 'Utilitas Windows',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v1.0.3',
    releaseDate: '21 Desember 2026',
    license: 'MIT',
    platforms: ['Windows 10 / 11 (Host)', 'iPhone Safari / Android Chrome'],
    stackSummary: 'Tauri 2 · Rust · React 19 · WebRTC P2P · AerocamVcam.dll',
    repoUrl: 'https://github.com/asdofficial/aerocam',
    downloadUrl: 'https://github.com/asdofficial/aerocam/releases/latest/download/Aerocam_1.0.3_x64-setup.exe',
    downloadFilename: 'Aerocam_1.0.3_x64-setup.exe',
    summary:
      'Menghubungkan kamera iPhone (Safari) dan Android (Chrome) ke PC Windows 11 lewat QR code WebRTC P2P di jaringan lokal tanpa watermark dan tanpa batas resolusi (720p, 1080p, hingga 4K @ 30/60fps), lengkap dengan Virtual Camera untuk Zoom, Google Meet, Discord, dan OBS Studio.',
    problemStatement:
      'Aplikasi webcam HP populer sering membatasi resolusi, menempelkan watermark di versi gratis, dan mewajibkan instalasi aplikasi pendamping di HP.',
    highlights: [
      'WebRTC P2P LAN tanpa watermark dan tanpa batas resolusi (720p, 1080p, 4K @ 30/60fps) langsung dari browser HP.',
      'Virtual Camera (AerocamVcam.dll) siap dipilih di Zoom, Google Meet, Discord, dan OBS Studio.',
      '5 preset tampilan UI (Continuity, Compact HUD, Bento Grid, Hybrid OLED, Glass Aurora) dan 1-Click Auto Update.',
    ],
    features: [
      { title: 'Kamera & Mikrofon Nirkabel Tanpa Watermark', description: 'Pindai QR code dari kamera iPhone (Safari) atau Android (Chrome) untuk langsung mengirim video 720p/1080p/4K 30/60fps dan audio mikrofon lewat WebRTC P2P.' },
      { title: 'Aerocam Virtual Camera (DLL)', description: 'Registrasi sekali klik (memerlukan izin Administrator sekali saja) agar kamera HP langsung terbaca di Zoom, Meet, Discord, dan OBS.' },
      { title: '5 Preset UI & Kontrol Cepat', description: 'Beralih cepat antara #01 Continuity, #03 Compact HUD, #06 Bento Grid, #07 Hybrid OLED, dan #09 Glass Aurora lewat pintasan Ctrl+1..5.' },
      { title: 'Auto-Update 1-Klik & Upgrade Aman', description: 'Pengecekan pembaruan otomatis di latar belakang serta penanganan khusus jika AerocamVcam.dll sedang dipakai oleh browser atau OBS saat upgrade.' },
    ],
    architectureSteps: [
      { stage: '01 · QR Pairing', title: 'Pindai dari HP', detail: 'Buka tautan QR di Safari (iOS) atau Chrome (Android) tanpa install aplikasi.' },
      { stage: '02 · WebRTC P2P', title: 'Koneksi LAN Langsung', detail: 'Video hingga 4K 60fps dan audio mengalir langsung di jaringan lokal.' },
      { stage: '03 · Virtual Cam', title: 'AerocamVcam.dll', detail: 'Tauri host meneruskan frame ke driver virtual camera Windows.' },
      { stage: '04 · Meeting Apps', title: 'Zoom / Meet / OBS', detail: 'Pilih Aerocam Virtual Camera di aplikasi panggilan atau streaming.' },
    ],
    specs: [
      { label: 'Versi Rilis', value: 'v1.0.3 (21 Des 2026)' },
      { label: 'Ukuran Installer', value: '5,70 MB (Aerocam_1.0.3_x64-setup.exe)' },
      { label: 'Resolusi & FPS', value: '720p / 1080p / 4K @ 30/60fps (tanpa watermark)' },
      { label: 'Protokol', value: 'WebRTC P2P LAN (Safari / Chrome)' },
      { label: 'Virtual Camera', value: 'AerocamVcam.dll (Zoom, Meet, Discord, OBS)' },
      { label: 'Lisensi', value: 'MIT' },
    ],
    installMethods: [
      {
        id: 'exe',
        platform: 'Windows Installer (.exe)',
        command: 'Get-FileHash .\\Aerocam_1.0.3_x64-setup.exe -Algorithm SHA256',
        fileSize: '5,70 MB (Aerocam_1.0.3_x64-setup.exe)',
        requirement: 'Windows 10 / 11 64-bit',
        sha256: '1a07a431535d8a831d3ff208327abd5ccdb584eac5f4ebda1413b6677f0af5f6',
        notes: 'Setelah terpasang, klik Install pada bagian Aerocam Virtual Camera sekali saja untuk mendaftarkan DLL.',
      },
      {
        id: 'powershell',
        platform: 'PowerShell Download',
        command:
          'Invoke-WebRequest -Uri "https://github.com/asdofficial/aerocam/releases/latest/download/Aerocam_1.0.3_x64-setup.exe" -OutFile "Aerocam_1.0.3_x64-setup.exe"\nGet-FileHash .\\Aerocam_1.0.3_x64-setup.exe -Algorithm SHA256',
        fileSize: '5,70 MB (unduh langsung)',
        requirement: 'Windows PowerShell 5.1+ / PowerShell 7',
        sha256: '1a07a431535d8a831d3ff208327abd5ccdb584eac5f4ebda1413b6677f0af5f6',
        notes: 'Upgrade otomatis menangani AerocamVcam.dll yang masih ditahan browser atau OBS.',
      },
      {
        id: 'source',
        platform: 'Build dari Sumber',
        command: 'git clone https://github.com/asdofficial/aerocam.git\ncd aerocam && npm install && npm run tauri build',
        fileSize: 'Repositori sumber',
        requirement: 'Rust toolchain, Node.js 20+, Windows 10/11',
        sha256: 'Cek tag rilis v1.0.3 di repositori asdofficial/aerocam',
        notes: 'Gunakan pintasan Ctrl+1 sampai Ctrl+5 untuk mengganti preset tampilan UI.',
      },
    ],
    shortcuts: [
      { keys: ['Ctrl', '1..5'], action: 'Ganti preset tampilan UI (Continuity, Compact HUD, Bento, OLED, Aurora)', group: 'Tampilan' },
      { keys: ['Ctrl', 'M'], action: 'Mute atau Unmute mikrofon nirkabel', group: 'Audio' },
      { keys: ['Ctrl', 'F'], action: 'Balik kamera secara horizontal (Mirror)', group: 'Kamera' },
      { keys: ['Ctrl', 'G'], action: 'Tampilkan atau sembunyikan garis bantu Rule of Thirds', group: 'Kamera' },
      { keys: ['Ctrl', 'Q'], action: 'Buka atau tutup layar QR Pairing', group: 'Koneksi' },
    ],
    releases: [
      {
        version: 'v1.0.3',
        date: '21 Desember 2026',
        summary: 'Perbaikan installer saat memperbarui ketika AerocamVcam.dll masih dibuka oleh aplikasi lain.',
        changes: [{ type: 'Diperbaiki', text: 'Menghilangkan error "Can\'t write: AerocamVcam.dll" dengan memindahkan DLL terkunci dan menjadwalkan pembersihan saat reboot.' }],
      },
      {
        version: 'v1.0.2',
        date: '21 Desember 2026',
        summary: 'Penambahan auto-update check dan tombol 1-Click Update di seluruh 5 preset UI.',
        changes: [{ type: 'Ditambahkan', text: 'Pengecekan pembaruan otomatis saat startup dan pengunduhan installer terverifikasi dari GitHub Releases.' }],
      },
    ],
    faqs: [
      { question: 'Apakah Aerocam perlu menginstal aplikasi di iPhone atau Android?', answer: 'Tidak. Cukup pindai QR code dari aplikasi desktop dan buka tautannya di Safari (iPhone) atau Chrome (Android).' },
      { question: 'Kenapa perlu izin Administrator sekali saat pertama kali dipakai?', answer: 'Izin Administrator hanya diminta saat menekan Install pada bagian Aerocam Virtual Camera untuk mendaftarkan AerocamVcam.dll ke Windows.' },
    ],
  },
  {
    slug: 'aeronote',
    name: 'AeroNote',
    tagline: 'Perekam suara latar belakang iOS dan Android dengan transkripsi dan ringkasan AI.',
    category: 'mobile',
    categoryLabel: 'Aplikasi Mobile',
    visibilityLabel: 'Publik · MIT',
    isPrivate: false,
    version: 'v1.0.0',
    releaseDate: '20 Desember 2026',
    license: 'MIT',
    platforms: ['iOS (Sideloadly / SideStore .ipa)', 'Android (.apk)'],
    stackSummary: 'React Native · Expo · TypeScript · Gemini / Groq AI',
    repoUrl: 'https://github.com/asdofficial/AeroNote',
    summary:
      'Aplikasi mobile ringan berbasis Expo dan React Native untuk merekam rapat maupun percakapan di latar belakang di iOS dan Android, lalu mengubah rekaman menjadi transkrip serta ringkasan otomatis lewat API Gemini atau Groq.',
    problemStatement:
      'Banyak perekam suara mobile berhenti saat layar mati atau membatasi durasi transkripsi di balik langganan bulanan.',
    highlights: [
      'Perekaman latar belakang di iOS (UIBackgroundModes audio) dan Android (Foreground Service mikrofon).',
      'Transkripsi dan ringkasan AI memakai API key sendiri (Gemini atau Groq) yang disimpan aman lewat expo-secure-store.',
      'Build otomatis file .ipa (iPhone tanpa Mac) dan .apk (Android) lewat workflow GitHub Actions.',
    ],
    features: [
      { title: 'Perekaman Latar Belakang Stabil', description: 'Tetap merekam suara rapat saat aplikasi diminimize atau layar terkunci menggunakan expo-audio dengan konfigurasi background mode iOS dan foreground service Android.' },
      { title: 'Transkripsi & Ringkasan Gemini / Groq', description: 'Ubah rekaman menjadi teks transkrip dan ringkasan poin penting menggunakan API key Gemini atau Groq milik sendiri tanpa biaya langganan perantara.' },
      { title: 'Penyimpanan Key Aman di Perangkat', description: 'Kunci API disimpan secara terenkripsi di perangkat memakai expo-secure-store dan tidak dikirim ke server pihak ketiga selain penyedia AI yang dipilih.' },
      { title: 'Build Gratis Tanpa Mac', description: 'Dilengkapi workflow GitHub Actions untuk menghasilkan AeroNote-iOS-unsigned.ipa (dipasang via Sideloadly/SideStore) dan AeroNote-Android.apk.' },
    ],
    architectureSteps: [
      { stage: '01 · Audio Capture', title: 'Rekam di Latar Belakang', detail: 'expo-audio menangkap suara saat layar terkunci atau berpindah aplikasi.' },
      { stage: '02 · Secure Store', title: 'Baca API Key Lokal', detail: 'Mengambil API key Gemini atau Groq dari penyimpanan terenkripsi perangkat.' },
      { stage: '03 · AI Process', title: 'Transkrip & Ringkas', detail: 'Menyusun transkrip teks dan poin ringkasan langsung dari layanan AI.' },
      { stage: '04 · Local Notes', title: 'Simpan & Salin Cepat', detail: 'Hasil catatan disimpan lokal dan siap disalin lewat clipboard.' },
    ],
    specs: [
      { label: 'Versi Rilis', value: 'v1.0.0 (20 Des 2026)' },
      { label: 'Framework', value: 'React Native 0.88 + Expo ~58' },
      { label: 'Audio & Storage', value: 'expo-audio · expo-secure-store · AsyncStorage' },
      { label: 'Penyedia AI', value: 'Gemini API / Groq API (BYO API Key)' },
      { label: 'Distribusi', value: 'Artifact GitHub Actions (.ipa unsigned & .apk)' },
      { label: 'Lisensi', value: 'MIT' },
    ],
    installMethods: [
      {
        id: 'actions',
        platform: 'Build via GitHub Actions',
        command: 'git clone https://github.com/asdofficial/AeroNote.git\n# Jalankan tab Actions -> Build AeroNote (iOS & Android)',
        fileSize: 'Artifact .ipa & .apk',
        requirement: 'Akun GitHub (gratis, tanpa perlu Mac)',
        sha256: 'Tersedia di artifact GitHub Actions setelah build selesai',
        notes: 'Panduan lengkap pemasangan iPhone dengan Sideloadly atau SideStore tersedia di PANDUAN_INSTALL_IPHONE.md.',
      },
      {
        id: 'dev',
        platform: 'Jalankan Lokal (Expo)',
        command: 'cd AeroNote && npm install\nnpx expo start',
        fileSize: 'Repositori sumber',
        requirement: 'Node.js 20+, Expo CLI',
        sha256: 'Cek branch main di repositori asdofficial/AeroNote',
        notes: 'Masukkan API key Gemini gratis dari aistudio.google.com langsung di pengaturan aplikasi.',
      },
    ],
    shortcuts: [
      { keys: ['Background', 'Audio'], action: 'Tetap merekam saat layar terkunci atau pindah aplikasi', group: 'Rekaman' },
      { keys: ['Gemini', 'Groq'], action: 'Pilih mesin transkripsi dan ringkasan AI dengan API key sendiri', group: 'AI' },
      { keys: ['Copy', 'Summary'], action: 'Salin transkrip atau ringkasan langsung ke clipboard', group: 'Catatan' },
    ],
    releases: [
      {
        version: 'v1.0.0',
        date: '20 Desember 2026',
        summary: 'Rilis awal perekam suara latar belakang iOS dan Android berbasis Expo dengan transkripsi AI.',
        changes: [
          { type: 'Ditambahkan', text: 'Perekaman latar belakang iOS dan Android dengan dukungan Gemini/Groq AI dan expo-secure-store.' },
          { type: 'Ditambahkan', text: 'Panduan build dan instalasi iPhone tanpa Mac (Sideloadly/SideStore) lewat GitHub Actions.' },
        ],
      },
    ],
    faqs: [
      { question: 'Apakah harus punya Mac untuk memasang AeroNote di iPhone?', answer: 'Tidak. File AeroNote-iOS-unsigned.ipa bisa di-build gratis lewat GitHub Actions lalu dipasang dari Windows memakai Sideloadly atau SideStore.' },
      { question: 'Apakah ada biaya langganan untuk transkripsi AI?', answer: 'Tidak ada biaya langganan dari AeroNote. Aplikasi memakai API key Gemini atau Groq milik Anda sendiri.' },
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
      { title: 'Teleprompter Interview Real-Time', description: 'Merekam audio pertanyaan pewawancara, mentranskripsikan ucapan, lalu mengalirkan draf poin jawaban natural di jendela baca yang ringkas.' },
      { title: 'Latihan Interview AI & Evaluasi', description: 'Simulasi tanya-jawab interaktif yang kini juga dibuka untuk paket Basic agar pengguna bisa berlatih sebelum wawancara asli.' },
      { title: 'Profil & Ekstraksi CV', description: 'Menyimpan beberapa profil posisi kerja atau mengekstrak ringkasan CV sehingga saran jawaban nyambung dengan pengalaman pengguna.' },
      { title: 'Keamanan & Kuota Server-Side', description: 'Pembatasan kuota mingguan, batas profil per paket, dan rate limit seluruhnya divalidasi di worker Node.js serta aturan Firestore.' },
    ],
    architectureSteps: [
      { stage: '01 · Audio & Auth', title: 'Login & Tangkap Suara', detail: 'Sesi diverifikasi lewat Firebase Auth sebelum mikrofon menangkap pertanyaan.' },
      { stage: '02 · Worker API', title: 'Cek Kuota & Rate Limit', detail: 'Worker Node.js memeriksa batas kuota mingguan dan profil di Firestore.' },
      { stage: '03 · Streaming SSE', title: 'Susun Jawaban Natural', detail: 'Server mengalirkan poin jawaban sesuai konteks CV dan profil posisi.' },
      { stage: '04 · Stage UI', title: 'Tampil di Teleprompter', detail: 'Teks ditampilkan di panel baca kontras tinggi yang nyaman di layar 1280×800 ke atas.' },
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
      { question: 'Di mana saya bisa mencoba LayarKata?', answer: 'LayarKata sudah aktif dan bisa langsung diakses melalui browser di https://layarkata.web.id menggunakan login Google.' },
      { question: 'Kenapa kode sumber LayarKata tidak ada di GitHub publik?', answer: 'Karena LayarKata adalah layanan web aktif dengan autentikasi, kuota paket, dan integrasi API server-side sehingga repositorinya dijaga privat.' },
      { question: 'Apakah paket gratis (Basic) bisa mencoba fitur latihan?', answer: 'Ya, sejak rilis v1.5.1 mode Latihan Interview AI sudah dibuka untuk paket Basic dengan kuota pertanyaan mingguan tersendiri.' },
    ],
  },
];

const PROJECTS_EN: SoftwareProject[] = [
  {
    ...PROJECTS_ID[0],
    tagline: 'Portable, reversible Windows game optimizer and native ETW FPS HUD.',
    categoryLabel: 'Windows Utility',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 07, 2026',
    summary:
      'A standalone single-file .exe with no installation required. Reads live FPS, frame time, and 1% Low directly from Windows ETW with zero DLL injection, and automatically restores all system settings when disabled or closed.',
    problemStatement:
      'Many FPS overlays inject DLLs that risk anti-cheat conflicts, while optimizer scripts frequently alter Windows settings permanently without backups.',
    highlights: [
      'Zero DLL injection: reads frame metrics from Microsoft-Windows-DXGI / DxgKrnl (with RTSS Shared Memory v2 fallback).',
      'Compact Mini HUD (400×28) with 5 screen positions, Safe RAM Optimizer (EmptyWorkingSet), and multi-GPU/CPU monitoring.',
      'Anti-cheat safe: tested on Wuthering Waves, Genshin Impact, eFootball, and Valorant.',
    ],
    features: [
      { title: 'Native FPS & 1% Low Telemetry', description: 'Measures average FPS, frame time (ms), and 1% Low via Event Tracing for Windows without hooking into game processes.' },
      { title: '100% Reversible Tuning', description: 'Power plan, 1.0ms fast timer, and network tweaks are backed up before boost starts and restored automatically on stop or exit.' },
      { title: 'Compact Mini HUD & 3 Themes', description: 'Includes an ultra-slim 400×28 always-on-top overlay with 5 persistent positions plus Minimal, Performance, and Dashboard themes.' },
      { title: 'Safe RAM Optimizer & Sensors', description: 'Uses Windows EmptyWorkingSet API to trim idle background memory without closing apps, alongside multi-GPU, disk, and CPU thermal readouts.' },
    ],
    architectureSteps: [
      { stage: '01 · Snapshot', title: 'Save Initial State', detail: 'Records the active power plan and TCP settings before applying tweaks.' },
      { stage: '02 · ETW Listener', title: 'Read Kernel Events', detail: 'Subscribes to DXGI and DxgKrnl (or RTSS v2) without touching game memory.' },
      { stage: '03 · HUD Overlay', title: 'Render in WebView2', detail: 'Displays FPS, frame time, and 1% Low in the selected theme or Mini HUD.' },
      { stage: '04 · Restore', title: 'Auto-Restore', detail: 'Restores original Windows settings when boost stops or the app exits.' },
    ],
    specs: [
      { label: 'Release Version', value: 'v2.3.1 (Dec 07, 2026)' },
      { label: 'Binary Size', value: '17.92 MB (AeroBoost.exe)' },
      { label: 'UI Runtime', value: 'Microsoft Edge WebView2' },
      { label: 'Telemetry Source', value: 'Windows ETW (DXGI/DxgKrnl) + RTSS v2' },
      { label: 'Privileges', value: 'Standard User (Admin optional for ETW & TCP)' },
      { label: 'License', value: 'MIT' },
    ],
    shortcuts: [
      { keys: ['Mode', 'Minimal'], action: 'Compact corner HUD for active gameplay', group: 'Theme' },
      { keys: ['Mode', 'Performance'], action: 'Frame time graph and 1% Low telemetry view', group: 'Theme' },
      { keys: ['Mode', 'Dashboard'], action: 'System optimization status and live metrics summary', group: 'Theme' },
      { keys: ['Mini', 'HUD'], action: '400×28 always-on-top overlay with 5 persistent positions', group: 'Overlay' },
      { keys: ['Boost', 'Toggle'], action: 'Enable or restore power plan and TCP settings', group: 'Control' },
      { keys: ['Trim', 'RAM'], action: 'Trim idle background memory via EmptyWorkingSet', group: 'Control' },
    ],
    releases: [
      {
        version: 'v2.3.1',
        date: 'Dec 07, 2026',
        summary: 'Stability release with product.json manifest and 17.92 MB AeroBoost.exe.',
        changes: [
          { type: 'Improved', text: 'Refined frame time telemetry reading and settings restoration on exit.' },
          { type: 'Added', text: 'Structured docs/product.json manifest and documentation.' },
        ],
      },
      {
        version: 'v2.3.0',
        date: 'Dec 07, 2026',
        summary: 'Three HUD themes (Minimal, Performance, Dashboard) and RTSS v2 fallback.',
        changes: [
          { type: 'Added', text: 'Minimal, Performance, and Dashboard theme previews.' },
          { type: 'Improved', text: 'RTSS Shared Memory v2 fallback when running without administrator rights.' },
        ],
      },
    ],
    faqs: [
      { question: 'Is AeroBoost safe with anti-cheat games?', answer: 'Yes. AeroBoost performs zero DLL injection or game hooks. FPS data is read from Windows ETW or RTSS Shared Memory v2.' },
      { question: 'Do I always need Administrator rights?', answer: 'No. AeroBoost runs as a standard user; Administrator rights are only optional for kernel ETW telemetry and TCP tuning.' },
      { question: 'How do I restore my original Windows settings?', answer: 'Toggle boost off or close AeroBoost. Your original power plan and network snapshot are restored automatically.' },
    ],
  },
  {
    ...PROJECTS_ID[1],
    tagline: 'Windows storage analyzer, offline Security Guard, safe optimizer, and crash diagnostics.',
    categoryLabel: 'Windows Utility',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 20, 2026',
    summary:
      'A local-first Tauri 2 and Rust desktop app to map Windows drives with an interactive treemap, clean safe caches, audit running processes with an offline Security Guard, apply 8 reversible optimizations, and read 30-day crash diagnostics.',
    problemStatement:
      'Many disk cleaners stall on deep folders, miscount hard links or OneDrive placeholders, and lack offline security auditing and crash diagnostics in one place.',
    highlights: [
      'Native Rust deep scan (long-path, NTFS hard-link deduplication, no cloud hydration) with zero-rescan treemap.',
      'Offline Security Guard: audits running processes, LOLBins, startup persistence, SHA-256 hashes, and Windows Defender scans.',
      'Safe System Optimizer (8 reversible tweaks + SQLite backups) and 30-day Event Log/BSOD diagnostics across 4 UI themes.',
    ],
    features: [
      { title: 'Native Deep Scan & Treemap', description: 'Scans drives concurrently with long-path (\\\\?\\) support, reparse-point cycle protection, and GetCompressedFileSizeW accuracy.' },
      { title: 'Security Guard (Offline Auditor)', description: 'Checks active processes, cryptominer signs, obfuscated LOLBin scripts, and Run/Startup/Scheduled Tasks alongside MpCmdRun.exe scans.' },
      { title: 'Safe System Optimizer', description: '8 reversible Windows optimizations with SQLite tweak_backups and device guards (such as blocking RAM tweaks under 8 GB).' },
      { title: 'System Repair & Crash Diagnostics', description: 'Reads 30-day Event Logs (BugCheck 1001, Kernel-Power 41, Disk 55/7/51), decodes BSOD stop codes offline, and wraps DISM/SFC/CHKDSK.' },
    ],
    architectureSteps: [
      { stage: '01 · Rust Scan', title: 'Parallel Deep Scan', detail: 'Maps NTFS volumes without hydrating cloud files or looping symlinks.' },
      { stage: '02 · Security Guard', title: 'Offline Heuristic Audit', detail: 'Inspects processes, persistence entries, and SHA-256 hashes read-only.' },
      { stage: '03 · Optimizer', title: 'Safe Cleanup & Tweaks', detail: 'Backs up settings to SQLite and revalidates checksums before acting.' },
      { stage: '04 · Diagnostics', title: 'Crash Logs & Repair', detail: 'Displays 30-day Event Log history and offline BSOD stop code decoder.' },
    ],
    specs: [
      { label: 'Release Version', value: 'v1.1.0 (Dec 20, 2026)' },
      { label: 'Binary Size', value: '11.77 MB (AeroDisk.exe) / 3.08 MB Setup' },
      { label: 'UI Runtime', value: 'Tauri 2 + Microsoft Edge WebView2' },
      { label: 'UI Themes', value: 'Nordic Light, Graphite Dark, Telemetry Deck, Obsidian Carbon' },
      { label: 'Privacy & Network', value: '100% Offline (opt-in update check)' },
      { label: 'License', value: 'MIT' },
    ],
    shortcuts: [
      { keys: ['Scan', 'Drive'], action: 'Start parallel deep scan on the selected drive', group: 'Scan' },
      { keys: ['Theme', '4 Modes'], action: 'Switch between Nordic Light, Graphite Dark, Telemetry Deck, or Obsidian Carbon', group: 'Appearance' },
      { keys: ['Security', 'Guard'], action: 'Audit active processes, persistence, and run Defender scan', group: 'Security' },
      { keys: ['System', 'Repair'], action: 'Inspect 30-day Event Logs, BSOD decoder, DISM, SFC, and CHKDSK', group: 'Diagnostics' },
    ],
    releases: [
      {
        version: 'v1.1.0',
        date: 'Dec 20, 2026',
        summary: 'Major update with 4 UI themes, offline Security Guard, Safe System Optimizer, and crash diagnostics.',
        changes: [
          { type: 'Added', text: 'Read-only Security Guard for process, LOLBin, persistence auditing, and Windows Defender scans.' },
          { type: 'Added', text: 'Safe System Optimizer (8 reversible tweaks with SQLite backups) and System Repair & Crash Diagnostics.' },
          { type: 'Added', text: '4 curated themes: Nordic Light, Graphite Dark, Telemetry Deck, and Obsidian Carbon.' },
        ],
      },
      {
        version: 'v1.0.1',
        date: 'Dec 14, 2026',
        summary: 'Added manual opt-in update checker on the About page.',
        changes: [{ type: 'Added', text: 'Check for Updates with VERSION.txt fallback and release notes preview.' }],
      },
    ],
    faqs: [
      { question: 'Will AeroDisk download online-only OneDrive or iCloud files?', answer: 'No. The Rust scanner skips cloud placeholder hydration so your bandwidth and disk space stay untouched.' },
      { question: 'Is the v1.1.0 Optimizer safe for laptops?', answer: 'Yes. Every tweak is backed up to SQLite and guarded by device checks, including laptop warnings and RAM limits under 8 GB.' },
    ],
  },
  {
    ...PROJECTS_ID[2],
    tagline: '81+ FPS remote Windows screen mirroring and control from any browser with no client app.',
    categoryLabel: 'Windows Utility',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 17, 2026',
    summary:
      'Turns a Windows PC into a high-speed DXGI GPU remote desktop host (dxcam + simplejpeg, 81+ FPS) accessible from any mobile or desktop browser via QR code, with random 6-digit session PINs and WASAPI loopback audio.',
    problemStatement:
      'Accessing a PC from a phone usually requires installing dedicated client apps on both sides and often lags under touch controls.',
    highlights: [
      'Fast DXGI GPU streaming (dxcam + simplejpeg, 81+ FPS) with selectable 15 / 30 / 45 / 60 FPS on laptop and phone.',
      'Random 6-digit session PIN, CSWSH WebSocket protection, rate limiting, and SHA-256 verified auto-updater.',
      'Instant auto-reconnect after phone sleep, WASAPI loopback audio, and fixed Start Menu/OneDrive Desktop icons.',
    ],
    features: [
      { title: 'DXGI GPU Streaming (81+ FPS)', description: 'Captures frames straight from the GPU via dxcam and simplejpeg with selectable 15, 30, 45, or 60 FPS targets.' },
      { title: 'Session Security & SHA-256 Updater', description: 'Each session generates a random 6-digit PIN protected by CSWSH WebSocket checks, rate limits, and SHA-256 update verification.' },
      { title: 'Mobile UI & Instant Reconnect', description: 'Symmetrical touch dock, safe-area support, live FPS/RTT badge, and automatic reconnection after phone sleep.' },
      { title: 'WASAPI Audio & Anti-Sleep Host', description: 'Streams Windows system audio straight to the browser client and keeps the host screen awake during active sessions.' },
    ],
    architectureSteps: [
      { stage: '01 · Host UI', title: 'Start Host & 6-Digit PIN', detail: 'pywebview DWM Acrylic window generates a random PIN and pairing QR code.' },
      { stage: '02 · DXGI Capture', title: 'dxcam + simplejpeg', detail: 'Captures GPU frames and low-latency WASAPI loopback audio.' },
      { stage: '03 · WebSocket', title: 'Secure Browser Stream', detail: 'Streams over LAN or tunnel with CSWSH protection and rate limiting.' },
      { stage: '04 · Touch Input', title: 'Control Back to PC', detail: 'Forwards touch gestures, mouse, and keyboard input from the browser.' },
    ],
    specs: [
      { label: 'Release Version', value: 'v0.1.7 (Dec 17, 2026)' },
      { label: 'Installer Size', value: '61.45 MB (Setup_AeroCast.exe)' },
      { label: 'Capture Engine', value: 'DXGI GPU (dxcam) + simplejpeg (81+ FPS)' },
      { label: 'Security', value: 'Random 6-digit PIN · CSWSH Guard · SHA-256 Updater' },
      { label: 'Audio & Input', value: 'WASAPI Loopback · Touch / Mouse / Keyboard' },
      { label: 'License', value: 'MIT' },
    ],
    shortcuts: [
      { keys: ['PIN', '6-Digit'], action: 'A new random PIN is generated for every host session', group: 'Security' },
      { keys: ['FPS', '15–60'], action: 'Switch target frame rate directly from the laptop or phone dock', group: 'Performance' },
      { keys: ['Auto', 'Reconnect'], action: 'Reconnects automatically when the mobile device wakes from sleep', group: 'Connection' },
      { keys: ['Audio', 'WASAPI'], action: 'Toggle system audio streaming to the browser', group: 'Audio' },
    ],
    releases: [
      {
        version: 'v0.1.7',
        date: 'Dec 17, 2026',
        summary: 'Fixed Start Menu and Desktop shortcut icons in the Windows installer.',
        changes: [{ type: 'Fixed', text: 'Uses embedded HD icon from AeroCast.exe with automatic OneDrive Desktop detection.' }],
      },
      {
        version: 'v0.1.6',
        date: 'Dec 17, 2026',
        summary: '81+ FPS DXGI GPU streaming engine, mobile UI fixes, auto-reconnect, and security hardening.',
        changes: [
          { type: 'Added', text: 'Fast DXGI GPU streaming (dxcam + simplejpeg) with 15 / 30 / 45 / 60 FPS options.' },
          { type: 'Improved', text: 'Symmetrical mobile dock, real-time FPS/RTT badge, and instant reconnect after sleep.' },
          { type: 'Improved', text: 'Random 6-digit session PIN, SHA-256 auto-updater verification, CSWSH protection, and rate limits.' },
        ],
      },
    ],
    faqs: [
      { question: 'Do I need to install an app on my phone?', answer: 'No. The client runs completely inside Safari, Chrome, or Edge by scanning the host QR code.' },
      { question: 'Is the connection PIN still static?', answer: 'No. Starting in v0.1.6, AeroCast generates a random 6-digit PIN for every session.' },
    ],
  },
  {
    ...PROJECTS_ID[3],
    tagline: 'Lightweight zero-watermark wireless phone webcam and mic bridge for Windows 11 via WebRTC P2P.',
    categoryLabel: 'Windows Utility',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 21, 2026',
    summary:
      'Connects iPhone (Safari) and Android (Chrome) cameras to Windows 11 over QR-paired WebRTC P2P LAN with zero watermarks and unrestricted resolution (720p, 1080p, up to 4K @ 30/60fps), exposing a Virtual Camera for Zoom, Google Meet, Discord, and OBS Studio.',
    problemStatement:
      'Popular phone webcam apps often cap resolution, add watermarks on free tiers, and require installing a companion app on the phone.',
    highlights: [
      'Zero-watermark WebRTC P2P LAN streaming at 720p, 1080p, or 4K @ 30/60fps directly from mobile browsers.',
      'Virtual Camera (AerocamVcam.dll) ready for Zoom, Google Meet, Discord, and OBS Studio.',
      '5 UI layout presets (Continuity, Compact HUD, Bento Grid, Hybrid OLED, Glass Aurora) and 1-Click Auto Update.',
    ],
    features: [
      { title: 'Wireless Camera & Mic, Zero Watermark', description: 'Scan a QR code from iPhone (Safari) or Android (Chrome) to stream 720p/1080p/4K 30/60fps video and mic audio over WebRTC P2P.' },
      { title: 'Aerocam Virtual Camera (DLL)', description: 'One-time Administrator registration so your phone camera appears natively inside Zoom, Meet, Discord, and OBS.' },
      { title: '5 UI Presets & Fast Shortcuts', description: 'Switch between #01 Continuity, #03 Compact HUD, #06 Bento Grid, #07 Hybrid OLED, and #09 Glass Aurora with Ctrl+1..5.' },
      { title: '1-Click Auto Update & Safe Upgrades', description: 'Checks for updates on startup and safely handles locked AerocamVcam.dll files held open by browsers or OBS.' },
    ],
    architectureSteps: [
      { stage: '01 · QR Pairing', title: 'Scan from Phone', detail: 'Open the pairing URL in Safari (iOS) or Chrome (Android) with no app install.' },
      { stage: '02 · WebRTC P2P', title: 'Direct LAN Stream', detail: 'Up to 4K 60fps video and audio flow directly over your local network.' },
      { stage: '03 · Virtual Cam', title: 'AerocamVcam.dll', detail: 'The Tauri host forwards frames to the Windows virtual camera driver.' },
      { stage: '04 · Meeting Apps', title: 'Zoom / Meet / OBS', detail: 'Select Aerocam Virtual Camera inside any meeting or streaming app.' },
    ],
    specs: [
      { label: 'Release Version', value: 'v1.0.3 (Dec 21, 2026)' },
      { label: 'Installer Size', value: '5.70 MB (Aerocam_1.0.3_x64-setup.exe)' },
      { label: 'Resolution & FPS', value: '720p / 1080p / 4K @ 30/60fps (no watermark)' },
      { label: 'Protocol', value: 'WebRTC P2P LAN (Safari / Chrome)' },
      { label: 'Virtual Camera', value: 'AerocamVcam.dll (Zoom, Meet, Discord, OBS)' },
      { label: 'License', value: 'MIT' },
    ],
    shortcuts: [
      { keys: ['Ctrl', '1..5'], action: 'Switch UI preset (Continuity, Compact HUD, Bento, OLED, Aurora)', group: 'Appearance' },
      { keys: ['Ctrl', 'M'], action: 'Mute or unmute wireless microphone', group: 'Audio' },
      { keys: ['Ctrl', 'F'], action: 'Toggle horizontal mirror flip', group: 'Camera' },
      { keys: ['Ctrl', 'G'], action: 'Toggle Rule of Thirds guide lines', group: 'Camera' },
      { keys: ['Ctrl', 'Q'], action: 'Open or close QR Pairing screen', group: 'Connection' },
    ],
    releases: [
      {
        version: 'v1.0.3',
        date: 'Dec 21, 2026',
        summary: 'Fixed installer error when upgrading while AerocamVcam.dll is held open by another app.',
        changes: [{ type: 'Fixed', text: 'Resolves "Can\'t write: AerocamVcam.dll" by moving the locked DLL aside and scheduling cleanup on reboot.' }],
      },
      {
        version: 'v1.0.2',
        date: 'Dec 21, 2026',
        summary: 'Added startup update check and 1-Click Update across all 5 UI presets.',
        changes: [{ type: 'Added', text: 'Automatic update check on launch and verified installer download from GitHub Releases.' }],
      },
    ],
    faqs: [
      { question: 'Does Aerocam require a mobile app on iPhone or Android?', answer: 'No. Simply scan the QR code from the desktop app and open the link in Safari (iPhone) or Chrome (Android).' },
      { question: 'Why does Virtual Camera registration ask for Administrator rights?', answer: 'Admin rights are only needed once when clicking Install to register AerocamVcam.dll with Windows.' },
    ],
  },
  {
    ...PROJECTS_ID[4],
    tagline: 'Lightweight iOS and Android background voice recorder with AI transcription and summaries.',
    categoryLabel: 'Mobile App',
    visibilityLabel: 'Public · MIT',
    releaseDate: 'Dec 20, 2026',
    summary:
      'A lightweight Expo and React Native mobile app for recording meetings and conversations in the background on iOS and Android, then transcribing and summarizing them automatically with Gemini or Groq AI.',
    problemStatement:
      'Many mobile voice recorders stop when the screen locks or lock transcription behind recurring monthly subscriptions.',
    highlights: [
      'Background recording on iOS (UIBackgroundModes audio) and Android (Microphone Foreground Service).',
      'AI transcription and summaries using your own Gemini or Groq API key stored safely with expo-secure-store.',
      'Automated .ipa (iPhone without a Mac) and .apk builds via GitHub Actions.',
    ],
    features: [
      { title: 'Reliable Background Recording', description: 'Keeps recording when minimized or screen-locked using expo-audio with iOS background audio and Android foreground service.' },
      { title: 'Gemini / Groq AI Transcription', description: 'Turns audio into transcripts and concise bullet summaries using your own Gemini or Groq API key with no middleman subscription.' },
      { title: 'Encrypted On-Device Key Storage', description: 'API keys are stored securely with expo-secure-store and sent only to the AI provider you pick.' },
      { title: 'Free Builds Without a Mac', description: 'Ships with a GitHub Actions workflow producing AeroNote-iOS-unsigned.ipa (for Sideloadly/SideStore) and AeroNote-Android.apk.' },
    ],
    architectureSteps: [
      { stage: '01 · Audio Capture', title: 'Background Recording', detail: 'expo-audio captures speech while the screen is locked or app is backgrounded.' },
      { stage: '02 · Secure Store', title: 'Read Local API Key', detail: 'Loads your Gemini or Groq API key from encrypted device storage.' },
      { stage: '03 · AI Process', title: 'Transcribe & Summarize', detail: 'Generates transcript text and key summary points directly from the AI API.' },
      { stage: '04 · Local Notes', title: 'Save & Copy Fast', detail: 'Stores notes locally for quick copying to the clipboard.' },
    ],
    specs: [
      { label: 'Release Version', value: 'v1.0.0 (Dec 20, 2026)' },
      { label: 'Framework', value: 'React Native 0.88 + Expo ~58' },
      { label: 'Audio & Storage', value: 'expo-audio · expo-secure-store · AsyncStorage' },
      { label: 'AI Providers', value: 'Gemini API / Groq API (BYO API Key)' },
      { label: 'Distribution', value: 'GitHub Actions Artifacts (.ipa & .apk)' },
      { label: 'License', value: 'MIT' },
    ],
    shortcuts: [
      { keys: ['Background', 'Audio'], action: 'Continues recording when locked or switching apps', group: 'Recording' },
      { keys: ['Gemini', 'Groq'], action: 'Choose your AI transcription engine with your own API key', group: 'AI' },
      { keys: ['Copy', 'Summary'], action: 'Copy transcripts or summaries straight to clipboard', group: 'Notes' },
    ],
    releases: [
      {
        version: 'v1.0.0',
        date: 'Dec 20, 2026',
        summary: 'Initial release of the Expo-based iOS and Android background voice recorder with AI summaries.',
        changes: [
          { type: 'Added', text: 'iOS and Android background recording with Gemini/Groq AI and expo-secure-store.' },
          { type: 'Added', text: 'No-Mac iPhone sideloading guide (Sideloadly/SideStore) via GitHub Actions.' },
        ],
      },
    ],
    faqs: [
      { question: 'Do I need a Mac to install AeroNote on iPhone?', answer: 'No. Build AeroNote-iOS-unsigned.ipa for free via GitHub Actions and install it from Windows using Sideloadly or SideStore.' },
      { question: 'Does AI transcription cost a subscription fee?', answer: 'No subscription from AeroNote. It uses your own Gemini or Groq API key directly.' },
    ],
  },
  {
    ...PROJECTS_ID[5],
    tagline: 'Real-time interview teleprompter assistant with voice transcription, AI practice mode, and floating window.',
    categoryLabel: 'Web App',
    visibilityLabel: 'Live Web · Private Repo',
    releaseDate: 'Dec 07, 2026',
    summary:
      'A real-time interview teleprompter web app running live at layarkata.web.id. Captures interviewer questions, streams natural talking points via SSE, and includes AI Interview Practice mode and CV-backed profiles.',
    problemStatement:
      'During live video interviews, reading long notes from a separate document pulls focus away from the camera and makes answers sound scripted.',
    highlights: [
      'Real-time teleprompter with SSE answer streaming plus AI Interview Practice mode and final evaluation.',
      'Career profiles and CV extraction tailored to the target role (Basic, Go, and Professional tiers).',
      'Google sign-in with token verification, rate limiting, and server-side weekly quotas on Node.js.',
    ],
    features: [
      { title: 'Real-Time Interview Teleprompter', description: 'Listens to interviewer questions, transcribes speech, and streams concise natural talking points in a compact floating panel.' },
      { title: 'AI Interview Practice & Feedback', description: 'Interactive mock interview sessions now also unlocked on the Basic tier for practice before real calls.' },
      { title: 'Profiles & CV Extraction', description: 'Stores role-specific profiles and extracts CV summaries so suggestions match your real experience.' },
      { title: 'Server-Side Security & Quotas', description: 'Weekly quotas, profile limits, and rate limits are enforced inside the Node.js worker and Firestore rules.' },
    ],
    architectureSteps: [
      { stage: '01 · Audio & Auth', title: 'Sign In & Capture', detail: 'Sessions are verified with Firebase Auth before the mic listens.' },
      { stage: '02 · Worker API', title: 'Quota & Rate Check', detail: 'Node.js worker checks weekly limits and profiles in Firestore.' },
      { stage: '03 · Streaming SSE', title: 'Generate Cues', detail: 'Server streams concise answer points tailored to your CV profile.' },
      { stage: '04 · Stage UI', title: 'Teleprompter View', detail: 'High-contrast reading panel tuned for 1280×800 screens and larger.' },
    ],
    specs: [
      { label: 'Live URL', value: 'https://layarkata.web.id' },
      { label: 'Active Version', value: 'v1.5.1 (Dec 07, 2026)' },
      { label: 'Frontend', value: 'React 19 + TypeScript + Tailwind CSS' },
      { label: 'Backend & Auth', value: 'Node.js Worker + Firebase Auth + Firestore' },
      { label: 'Plans', value: 'Basic (free), Go, Professional' },
      { label: 'Source Code', value: 'Private Repository' },
    ],
    shortcuts: [
      { keys: ['Mic', 'Start'], action: 'Start or stop listening to interviewer questions', group: 'Audio' },
      { keys: ['Practice', 'AI'], action: 'Enter mock interview mode with end-of-session feedback', group: 'Mode' },
      { keys: ['Profile', 'CV'], action: 'Pick a target role profile or upload a CV summary', group: 'Setup' },
    ],
    releases: [
      {
        version: 'v1.5.1',
        date: 'Dec 07, 2026',
        summary: 'Moved quota metering server-side, unlocked AI Practice for Basic, and refined spacing.',
        changes: [
          { type: 'Improved', text: 'Weekly quota metering, profile limits, and presence count moved fully to the server worker.' },
          { type: 'Added', text: 'AI Interview Practice unlocked for Basic tier with separate weekly question quotas.' },
          { type: 'Improved', text: 'Refined audio panel vertical spacing for 1280×800 viewports.' },
        ],
      },
      {
        version: 'v1.4.0',
        date: 'Dec 06, 2026',
        summary: 'Hardened Firestore security rules, fail-closed quota checks, and IP/UID rate limiting.',
        changes: [
          { type: 'Improved', text: 'Fail-closed rejection when account quota data cannot be read.' },
          { type: 'Added', text: 'Sliding-window rate limits for stream, practice, CV extraction, and redeem routes.' },
        ],
      },
    ],
    faqs: [
      { question: 'Where can I try LayarKata?', answer: 'LayarKata is live at https://layarkata.web.id and accessible via Google sign-in.' },
      { question: 'Why is LayarKata source code private?', answer: 'LayarKata is an active web service with auth, plan quotas, and server-side API integrations, so its repository remains private.' },
      { question: 'Can free (Basic) users try Practice mode?', answer: 'Yes, since v1.5.1 AI Interview Practice is unlocked on the Basic tier with its own weekly quota.' },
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
