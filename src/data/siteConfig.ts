export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface StackRow {
  layer: string;
  tools: string;
  rationale: string;
}

export interface CuratedRepo {
  name: string;
  fullName: string;
  description: string;
  language: string;
  stars: number;
  license: string;
  updatedAt: string;
  url: string;
  featuredSlug?: 'aeroboost' | 'aerodisk' | 'aerocast' | 'aerocam' | 'aeronote' | 'layarkata';
}

export interface EngineeringNote {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  topic: string;
  excerpt: string;
  paragraphs: string[];
  takeaway: string;
}

export const SITE_CONFIG = {
  name: 'ASD Official',
  domain: 'asdofficial.github.io',
  githubHandle: 'asdofficial',
  githubUrl: 'https://github.com/asdofficial',
  email: 'asdbusiness.official@gmail.com',
  location: 'Indonesia',
  role: 'Build Utility and Web Tools',
  heroKicker: 'ASD Official · Build Utility and Web Tools · GitHub Pages',
  heroTitle: 'Utilitas Windows portabel, aplikasi mobile, dan alat web yang ringan dan jelas.',
  heroLead:
    'Halaman resmi untuk proyek yang aktif dirawat di ASD Official: AeroBoost, AeroDisk, AeroCast, dan Aerocam untuk Windows, AeroNote untuk iOS dan Android, serta LayarKata di web.',
  principles: [
    {
      index: '01.',
      title: 'Non-destruktif dan bisa dibalikkan',
      description:
        'Setiap perubahan power plan, tweak optimizer, atau rencana pembersihan file dicadangkan dan divalidasi lebih dulu. Setelan Windows otomatis pulih atau masuk Recycle Bin secara aman.',
    },
    {
      index: '02.',
      title: 'Ringan tanpa instalasi rumit',
      description:
        'AeroBoost dan AeroDisk tersedia sebagai berkas .exe portabel, AeroCast berjalan tanpa aplikasi client di HP, Aerocam langsung terhubung lewat QR code, dan LayarKata aktif di browser.',
    },
    {
      index: '03.',
      title: 'Rilis jelas dan terukur',
      description:
        'Setiap rilis publik di GitHub menyertakan berkas biner, catatan versi, dan checksum SHA-256 agar mudah diperiksa sebelum dijalankan.',
    },
  ] satisfies PrincipleItem[],
  stackMatrix: [
    {
      layer: 'Sistem & Pemindai Native',
      tools: 'Rust · Tauri 2 · Python · Windows ETW · Win32 API',
      rationale: 'Menangani deep scan NTFS, Security Guard, dan perbaikan sistem di AeroDisk serta telemetri FPS tanpa injeksi DLL di AeroBoost.',
    },
    {
      layer: 'Streaming, Kamera & Host',
      tools: 'FastAPI · DXGI (dxcam) · WebRTC P2P · AerocamVcam.dll · WASAPI',
      rationale: 'Mengalirkan layar 81+ FPS dan audio sistem di AeroCast serta kamera/mikrofon HP 4K tanpa watermark di Aerocam.',
    },
    {
      layer: 'Aplikasi Mobile & Desktop UI',
      tools: 'React Native · Expo · expo-audio · Edge WebView2 · React 19 · TypeScript',
      rationale: 'Menjalankan perekam latar belakang iOS/Android di AeroNote dan antarmuka responsif di seluruh aplikasi desktop serta web.',
    },
    {
      layer: 'Backend Web, AI & Rilis',
      tools: 'Node.js Worker · Firebase · Gemini / Groq AI · GitHub Releases · SHA-256',
      rationale: 'Menangani transkripsi AI, kuota server-side LayarKata, serta distribusi biner publik lengkap dengan verifikasi checksum.',
    },
  ] satisfies StackRow[],
  curatedRepos: [
    {
      name: 'aerocam',
      fullName: 'asdofficial/aerocam',
      description:
        'Webcam dan mikrofon nirkabel ringan tanpa watermark untuk Windows 11 lewat QR code WebRTC P2P LAN.',
      language: 'TypeScript',
      stars: 0,
      license: 'MIT',
      updatedAt: '21 Des 2026',
      url: 'https://github.com/asdofficial/aerocam',
      featuredSlug: 'aerocam',
    },
    {
      name: 'aerodisk',
      fullName: 'asdofficial/aerodisk',
      description:
        'Penganalisis penyimpanan Windows, Security Guard offline, optimizer aman, dan diagnostik crash berbasis Tauri 2 dan Rust.',
      language: 'Rust',
      stars: 0,
      license: 'MIT',
      updatedAt: '20 Des 2026',
      url: 'https://github.com/asdofficial/aerodisk',
      featuredSlug: 'aerodisk',
    },
    {
      name: 'AeroNote',
      fullName: 'asdofficial/AeroNote',
      description:
        'Perekam suara latar belakang iOS dan Android dengan transkripsi serta ringkasan otomatis lewat Gemini atau Groq AI.',
      language: 'TypeScript',
      stars: 0,
      license: 'MIT',
      updatedAt: '20 Des 2026',
      url: 'https://github.com/asdofficial/AeroNote',
      featuredSlug: 'aeronote',
    },
    {
      name: 'aerocast',
      fullName: 'asdofficial/aerocast',
      description:
        'Mirroring dan kontrol layar Windows jarak jauh langsung dari browser dengan streaming DXGI GPU dan audio WASAPI.',
      language: 'Python',
      stars: 0,
      license: 'MIT',
      updatedAt: '17 Des 2026',
      url: 'https://github.com/asdofficial/aerocast',
      featuredSlug: 'aerocast',
    },
    {
      name: 'aeroboost',
      fullName: 'asdofficial/aeroboost',
      description:
        'Game optimizer portabel yang bisa dibalikkan dan HUD FPS native berbasis Windows ETW tanpa injeksi DLL.',
      language: 'Python',
      stars: 0,
      license: 'MIT',
      updatedAt: '07 Des 2026',
      url: 'https://github.com/asdofficial/aeroboost',
      featuredSlug: 'aeroboost',
    },
    {
      name: 'asdofficial.github.io',
      fullName: 'asdofficial/asdofficial.github.io',
      description:
        'Portal resmi GitHub Pages untuk katalog rilis, dokumentasi arsitektur, dan catatan proyek ASD Official.',
      language: 'TypeScript',
      stars: 0,
      license: 'MIT',
      updatedAt: '21 Des 2026',
      url: 'https://github.com/asdofficial/asdofficial.github.io',
    },
  ] satisfies CuratedRepo[],
  notes: [
    {
      slug: 'etw-tanpa-injeksi-dll',
      title: 'Membaca FPS lewat Windows ETW supaya tidak bentrok dengan anti-cheat',
      date: '07 Desember 2026',
      readTime: '3 menit baca',
      topic: 'AeroBoost · Windows ETW',
      excerpt:
        'Kenapa AeroBoost memilih Event Tracing for Windows (DXGI dan DxgKrnl) ketimbang menyuntikkan overlay DLL ke proses game.',
      paragraphs: [
        'Sebagian besar overlay FPS klasik menempelkan DLL langsung ke DirectX atau Vulkan di dalam proses game. Cara itu akurat, tetapi sering memicu peringatan atau blokir dari anti-cheat modern di game kompetitif maupun gacha.',
        'Di AeroBoost, pembacaan frame time dan angka 1% Low diambil dari Windows Kernel Event Tracing (Microsoft-Windows-DXGI dan Microsoft-Windows-DxgKrnl) saat dijalankan dengan hak admin, dengan cadangan RTSS Shared Memory v2 jika tersedia.',
        'Hasilnya, tidak ada hook yang menyentuh memori game. Overlay berjalan sebagai jendela transparan terpisah di atas game borderless atau windowed fullscreen.',
      ],
      takeaway:
        'Jika targetnya aman dipakai di banyak game sekaligus, membaca sinyal dari tingkat OS jauh lebih tenang daripada menyentuh proses game secara langsung.',
    },
    {
      slug: 'aerodisk-v110-security-repair',
      title: 'Memperluas AeroDisk v1.1.0 dengan Security Guard dan diagnostik crash',
      date: '20 Desember 2026',
      readTime: '3 menit baca',
      topic: 'AeroDisk · Rust & Win32',
      excerpt:
        'Menambahkan audit proses offline, 8 optimasi Windows dengan cadangan SQLite, dan pembaca Event Log 30 hari di dalam satu binary portabel.',
      paragraphs: [
        'Setelah mesin pemindai NTFS dan Safe Cleanup stabil di v1.0, masalah berikutnya yang paling sering muncul di Windows adalah proses latar belakang mencurigakan dan error crash yang sulit dibaca tanpa alat tambahan.',
        'AeroDisk v1.1.0 menambahkan modul Security Guard read-only untuk memeriksa persistensi startup, LOLBin, dan hash SHA-256 proses aktif, berdampingan dengan pemicu scan on-demand Windows Defender.',
        'Di sisi perawatan, 8 optimasi Windows yang tersedia selalu dicadangkan ke SQLite (tweak_backups) dan diberi pagar keamanan perangkat, misalnya memblokir SvcHostSplitThresholdInKB pada RAM di bawah 8 GB.',
      ],
      takeaway:
        'Alat perawatan Windows sebaiknya selalu tahu kapan harus menolak perubahan demi menjaga stabilitas perangkat pengguna.',
    },
    {
      slug: 'aerocam-webrtc-vcam',
      title: 'Menghubungkan kamera HP ke OBS dan Meet lewat WebRTC P2P tanpa watermark',
      date: '21 Desember 2026',
      readTime: '3 menit baca',
      topic: 'Aerocam · WebRTC & VCam',
      excerpt:
        'Cara Aerocam memotong ketergantungan pada aplikasi pendamping di HP dan mengatasi DLL virtual camera yang terkunci saat upgrade.',
      paragraphs: [
        'Banyak aplikasi webcam nirkabel membatasi resolusi atau menempelkan watermark di versi gratis, serta mengharuskan pengguna memasang aplikasi di HP.',
        'Aerocam memakai WebRTC P2P langsung di jaringan lokal lewat browser Safari atau Chrome, lalu meneruskan video ke AerocamVcam.dll sehingga langsung terbaca di Zoom, Google Meet, Discord, dan OBS.',
        'Pada rilis v1.0.3, installer juga diperbaiki agar otomatis menggeser berkas AerocamVcam.dll yang sedang dipakai browser atau OBS dan menjadwalkan pembersihan saat restart.',
      ],
      takeaway:
        'Upgrade yang mulus di Windows perlu memperhitungkan DLL yang masih ditahan oleh aplikasi lain.',
    },
    {
      slug: 'layarkata-v151-live-production',
      title: 'Catatan rilis LayarKata v1.5.1 dan pengamanan kuota di server',
      date: '07 Desember 2026',
      readTime: '3 menit baca',
      topic: 'LayarKata · Web & Backend',
      excerpt:
        'Memindahkan pencatatan kuota mingguan dan batas profil dari klien ke server Node.js agar lebih aman sebelum dipakai publik di layarkata.web.id.',
      paragraphs: [
        'Pada versi awal LayarKata, sebagian pencatatan pemakaian masih mengandalkan pembaruan dari sisi klien. Saat bersiap dibuka untuk lebih banyak pengguna di layarkata.web.id, pola itu terlalu rawan dimanipulasi.',
        'Di rilis v1.5.1, aturan Firestore diperketat agar klien hanya bisa membuat profil bawaan saat akun baru, sementara pembuatan profil tambahan, penghitungan user online, dan penambahan kuota mingguan dipindahkan ke worker Node.js di server.',
        'Bersamaan dengan itu, fitur Latihan Interview AI juga dibuka untuk paket Basic dengan batas pertanyaan mingguan terpisah agar pengguna bisa mencoba alur wawancara sebelum sesi sungguhan.',
      ],
      takeaway:
        'Validasi kuota dan akses berbayar harus selalu dihitung di server, bukan di browser pengguna.',
    },
  ] satisfies EngineeringNote[],
};
