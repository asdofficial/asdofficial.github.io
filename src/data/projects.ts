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
        description:
          'Memindai drive secara paralel dengan dukungan long-path (\\\\?\\), proteksi loop reparse-point, dan ukuran terkompresi via GetCompressedFileSizeW.',
      },
      {
        title: 'Security Guard (Offline Auditor)',
        description:
          'Memeriksa proses aktif, indikasi cryptominer, skrip terobfuskasi (LOLBin), serta entri Run/Startup/Scheduled Tasks berdampingan dengan scan MpCmdRun.exe.',
      },
      {
        title: 'Safe System Optimizer',
        description:
          '8 optimasi Windows yang bisa dibalikkan dengan cadangan SQLite (tweak_backups) dan pagar perangkat (misalnya memblokir tweak RAM pada perangkat di bawah 8 GB).',
      },
      {
        title: 'System Repair & Crash Diagnostics',
        description:
          'Membaca Event Log 30 hari (BugCheck 1001, Kernel-Power 41, Disk 55/7/51), mendekode kode BSOD offline, serta menyediakan pintasan DISM, SFC, CHKDSK, dan Reboot-to-UEFI.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Rust Scan',
        title: 'Deep Scan Paralel',
        detail: 'Memetakan volume NTFS tanpa memicu hidrasi cloud atau loop symlink.',
      },
      {
        stage: '02 · Security Guard',
        title: 'Audit Heuristik Offline',
        detail: 'Memeriksa proses aktif, persistensi, dan hash SHA-256 secara read-only.',
      },
      {
        stage: '03 · Optimizer',
        title: 'Tweak & Cleanup Aman',
        detail: 'Mencadangkan setelan ke SQLite dan memvalidasi checksum sebelum eksekusi.',
      },
      {
        stage: '04 · Diagnostics',
        title: 'Log Crash & Perbaikan',
        detail: 'Menampilkan riwayat Event Log 30 hari dan decoder BSOD offline.',
      },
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
        changes: [
          { type: 'Ditambahkan', text: 'Fitur Check for Updates manual dengan fallback VERSION.txt dan pratinjau catatan rilis.' },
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
        question: 'Apakah modul Optimizer di v1.1.0 aman untuk laptop?',
        answer:
          'Ya. Setiap tweak dicadangkan ke SQLite sebelum diterapkan dan dilengkapi penjaga perangkat, misalnya peringatan khusus laptop dan pemblokiran tweak memori di bawah 8 GB RAM.',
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
      {
        title: 'DXGI GPU Streaming (81+ FPS)',
        description:
          'Menangkap frame langsung dari GPU lewat dxcam dan kompresi cepat simplejpeg dengan pilihan target 15, 30, 45, atau 60 FPS.',
      },
      {
        title: 'Keamanan Sesi & Auto-Updater SHA-256',
        description:
          'Setiap sesi memakai PIN 6 digit acak, dilindungi proteksi CSWSH WebSocket dan rate-limit, serta pembaruan otomatis diverifikasi SHA-256.',
      },
      {
        title: 'UI Mobile & Auto-Reconnect Instan',
        description:
          'Dock sentuh simetris, dukungan safe-area, badge FPS/RTT real-time, dan penyambungan ulang otomatis setelah HP bangun dari sleep.',
      },
      {
        title: 'WASAPI Audio & Anti-Sleep Host',
        description:
          'Mengalirkan audio sistem Windows langsung ke browser client dan menjaga layar host tetap terjaga selama sesi aktif.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Host UI',
        title: 'Start Host & PIN 6-Digit',
        detail: 'Jendela pywebview DWM Acrylic membuat PIN acak dan kode QR koneksi.',
      },
      {
        stage: '02 · DXGI Capture',
        title: 'dxcam + simplejpeg',
        detail: 'Menangkap frame dari GPU dan audio WASAPI loopback berlatensi rendah.',
      },
      {
        stage: '03 · WebSocket',
        title: 'Stream Aman ke Browser',
        detail: 'Koneksi LAN atau tunnel dengan proteksi CSWSH dan rate-limit.',
      },
      {
        stage: '04 · Touch Input',
        title: 'Kontrol Balik ke PC',
        detail: 'Meneruskan gestur sentuh, mouse, dan keyboard dari browser ke Windows.',
      },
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
        changes: [
          { type: 'Diperbaiki', text: 'Menggunakan ikon HD tertanam di AeroCast.exe dan deteksi otomatis folder OneDrive Desktop.' },
        ],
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
      {
        question: 'Apakah saya harus menginstal aplikasi di HP untuk memakai AeroCast?',
        answer:
          'Tidak. Client berjalan sepenuhnya di browser modern (Safari, Chrome, Edge) dengan memindai QR code dari aplikasi host di Windows.',
      },
      {
        question: 'Apakah PIN koneksi sekarang masih statis?',
        answer:
          'Tidak. Sejak v0.1.6 AeroCast membuat PIN 6 digit acak baru di setiap sesi host untuk keamanan lebih baik.',
      },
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
      {
        title: 'Kamera & Mikrofon Nirkabel Tanpa Watermark',
        description:
          'Pindai QR code dari kamera iPhone (Safari) atau Android (Chrome) untuk langsung mengirim video 720p/1080p/4K 30/60fps dan audio mikrofon lewat WebRTC P2P.',
      },
      {
        title: 'Aerocam Virtual Camera (DLL)',
        description:
          'Registrasi sekali klik (memerlukan izin Administrator sekali saja) agar kamera HP langsung terbaca di Zoom, Meet, Discord, dan OBS.',
      },
      {
        title: '5 Preset UI & Kontrol Cepat',
        description:
          'Beralih cepat antara #01 Continuity, #03 Compact HUD, #06 Bento Grid, #07 Hybrid OLED, dan #09 Glass Aurora lewat pintasan Ctrl+1..5.',
      },
      {
        title: 'Auto-Update 1-Klik & Upgrade Aman',
        description:
          'Pengecekan pembaruan otomatis di latar belakang serta penanganan khusus jika AerocamVcam.dll sedang dipakai oleh browser atau OBS saat upgrade.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · QR Pairing',
        title: 'Pindai dari HP',
        detail: 'Buka tautan QR di Safari (iOS) atau Chrome (Android) tanpa install aplikasi.',
      },
      {
        stage: '02 · WebRTC P2P',
        title: 'Koneksi LAN Langsung',
        detail: 'Video hingga 4K 60fps dan audio mengalir langsung di jaringan lokal.',
      },
      {
        stage: '03 · Virtual Cam',
        title: 'AerocamVcam.dll',
        detail: 'Tauri host meneruskan frame ke driver virtual camera Windows.',
      },
      {
        stage: '04 · Meeting Apps',
        title: 'Zoom / Meet / OBS',
        detail: 'Pilih Aerocam Virtual Camera di aplikasi panggilan atau streaming.',
      },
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
        changes: [
          { type: 'Diperbaiki', text: 'Menghilangkan error "Can\'t write: AerocamVcam.dll" dengan memindahkan DLL terkunci dan menjadwalkan pembersihan saat reboot.' },
        ],
      },
      {
        version: 'v1.0.2',
        date: '21 Desember 2026',
        summary: 'Penambahan auto-update check dan tombol 1-Click Update di seluruh 5 preset UI.',
        changes: [
          { type: 'Ditambahkan', text: 'Pengecekan pembaruan otomatis saat startup dan pengunduhan installer terverifikasi dari GitHub Releases.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Apakah Aerocam perlu menginstal aplikasi di iPhone atau Android?',
        answer:
          'Tidak. Cukup pindai QR code dari aplikasi desktop dan buka tautannya di Safari (iPhone) atau Chrome (Android).',
      },
      {
        question: 'Kenapa perlu izin Administrator sekali saat pertama kali dipakai?',
        answer:
          'Izin Administrator hanya diminta saat menekan Install pada bagian Aerocam Virtual Camera untuk mendaftarkan AerocamVcam.dll ke Windows.',
      },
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
      {
        title: 'Perekaman Latar Belakang Stabil',
        description:
          'Tetap merekam suara rapat saat aplikasi diminimize atau layar terkunci menggunakan expo-audio dengan konfigurasi background mode iOS dan foreground service Android.',
      },
      {
        title: 'Transkripsi & Ringkasan Gemini / Groq',
        description:
          'Ubah rekaman menjadi teks transkrip dan ringkasan poin penting menggunakan API key Gemini atau Groq milik sendiri tanpa biaya langganan perantara.',
      },
      {
        title: 'Penyimpanan Key Aman di Perangkat',
        description:
          'Kunci API disimpan secara terenkripsi di perangkat memakai expo-secure-store dan tidak dikirim ke server pihak ketiga selain penyedia AI yang dipilih.',
      },
      {
        title: 'Build Gratis Tanpa Mac',
        description:
          'Dilengkapi workflow GitHub Actions untuk menghasilkan AeroNote-iOS-unsigned.ipa (dipasang via Sideloadly/SideStore) dan AeroNote-Android.apk.',
      },
    ],
    architectureSteps: [
      {
        stage: '01 · Audio Capture',
        title: 'Rekam di Latar Belakang',
        detail: 'expo-audio menangkap suara saat layar terkunci atau berpindah aplikasi.',
      },
      {
        stage: '02 · Secure Store',
        title: 'Baca API Key Lokal',
        detail: 'Mengambil API key Gemini atau Groq dari penyimpanan terenkripsi perangkat.',
      },
      {
        stage: '03 · AI Process',
        title: 'Transkrip & Ringkas',
        detail: 'Menyusun transkrip teks dan poin ringkasan langsung dari layanan AI.',
      },
      {
        stage: '04 · Local Notes',
        title: 'Simpan & Salin Cepat',
        detail: 'Hasil catatan disimpan lokal dan siap disalin lewat clipboard.',
      },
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
      {
        question: 'Apakah harus punya Mac untuk memasang AeroNote di iPhone?',
        answer:
          'Tidak. File AeroNote-iOS-unsigned.ipa bisa di-build gratis lewat GitHub Actions lalu dipasang dari Windows memakai Sideloadly atau SideStore.',
      },
      {
        question: 'Apakah ada biaya langganan untuk transkripsi AI?',
        answer:
          'Tidak ada biaya langganan dari AeroNote. Aplikasi memakai API key Gemini atau Groq milik Anda sendiri.',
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
