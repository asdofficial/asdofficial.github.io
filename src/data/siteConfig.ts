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
  featuredSlug?: 'aeroboost' | 'aerodisk' | 'aerocast' | 'layarkata';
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
  heroTitle: 'Utilitas Windows portabel dan aplikasi web yang ringan, jelas, dan siap dipakai.',
  heroLead:
    'Halaman resmi untuk proyek yang aktif dirawat di ASD Official: AeroBoost, AeroDisk, dan AeroCast untuk kebutuhan sistem Windows, serta LayarKata sebagai asisten teleprompter interview real-time di web.',
  principles: [
    {
      index: '01.',
      title: 'Non-destruktif dan bisa dibalikkan',
      description:
        'Setiap perubahan power plan, parameter TCP, atau rencana pembersihan file divalidasi dan dicadangkan lebih dulu. Setelan Windows otomatis pulih atau masuk Recycle Bin secara aman.',
    },
    {
      index: '02.',
      title: 'Ringan tanpa instalasi rumit',
      description:
        'AeroBoost dan AeroDisk dikemas menjadi satu berkas .exe portabel, AeroCast berjalan tanpa aplikasi client di HP, dan LayarKata langsung aktif di browser.',
    },
    {
      index: '03.',
      title: 'Rilis jelas dan terukur',
      description:
        'Setiap rilis publik di GitHub menyertakan berkas biner, manifest product.json, catatan versi, dan checksum SHA-256 agar mudah diperiksa sebelum dijalankan.',
    },
  ] satisfies PrincipleItem[],
  stackMatrix: [
    {
      layer: 'Sistem & Pemindai Native',
      tools: 'Rust · Tauri 2 · Python · Windows ETW · Win32 API',
      rationale: 'Menangani deep scan NTFS berkecepatan tinggi di AeroDisk dan pembacaan FPS tanpa injeksi DLL di AeroBoost.',
    },
    {
      layer: 'Streaming & Host Desktop',
      tools: 'FastAPI · WebSocket · WASAPI · pywebview (DWM Acrylic)',
      rationale: 'Mengalirkan tampilan layar DPI-aware, audio sistem, dan input sentuh dari Windows ke browser di AeroCast.',
    },
    {
      layer: 'Antarmuka Desktop & Web',
      tools: 'Edge WebView2 · React 19 · TypeScript · Tailwind CSS',
      rationale: 'Memakai WebView2 bawaan Windows 11 untuk aplikasi desktop dan UI responsif untuk LayarKata serta portal ini.',
    },
    {
      layer: 'Backend Web & Rilis',
      tools: 'Node.js Worker · Firebase · GitHub Releases · product.json · SHA-256',
      rationale: 'Menjalankan autentikasi serta kuota server-side LayarKata dan mendistribusikan biner publik lengkap dengan checksum.',
    },
  ] satisfies StackRow[],
  curatedRepos: [
    {
      name: 'aerodisk',
      fullName: 'asdofficial/aerodisk',
      description:
        'Penganalisis penyimpanan Windows lokal-pertama dan manajer pembersihan aman berbasis Tauri 2, Rust, dan React.',
      language: 'TypeScript',
      stars: 0,
      license: 'MIT',
      updatedAt: '14 Des 2026',
      url: 'https://github.com/asdofficial/aerodisk',
      featuredSlug: 'aerodisk',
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
      name: 'aerocast',
      fullName: 'asdofficial/aerocast',
      description:
        'Mirroring dan kontrol layar Windows jarak jauh langsung dari browser lewat QR code tanpa aplikasi client.',
      language: 'Python',
      stars: 0,
      license: 'MIT',
      updatedAt: '13 Des 2026',
      url: 'https://github.com/asdofficial/aerocast',
      featuredSlug: 'aerocast',
    },
    {
      name: 'asdofficial.github.io',
      fullName: 'asdofficial/asdofficial.github.io',
      description:
        'Portal resmi GitHub Pages untuk katalog rilis, dokumentasi arsitektur, dan catatan proyek ASD Official.',
      language: 'TypeScript',
      stars: 0,
      license: 'MIT',
      updatedAt: '14 Des 2026',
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
      slug: 'aerodisk-deep-scan-rust',
      title: 'Menghindari salah hitung ukuran disk dan hidrasi cloud di AeroDisk',
      date: '14 Desember 2026',
      readTime: '3 menit baca',
      topic: 'AeroDisk · Rust & NTFS',
      excerpt:
        'Cara scanner Rust di AeroDisk menangani long-path Windows, hard-link NTFS, dan file cloud placeholder tanpa mengunduh ulang.',
      paragraphs: [
        'Pemindai folder sederhana sering terjebak saat bertemu path Windows lebih dari 260 karakter, symlink berulang (reparse-point), atau file OneDrive yang sebenarnya belum diunduh ke disk.',
        'Di AeroDisk, mesin pemindai Rust memakai prefix \\\\?\\ untuk long-path, melacak reparse-point agar tidak berputar tanpa henti, dan membaca ukuran terkompresi lewat GetCompressedFileSizeW tanpa memicu hidrasi file cloud.',
        'Untuk pembersihan, setiap rencana eksekusi diberi checksum SHA-256 dan divalidasi ulang tepat sebelum memindahkan berkas ke Recycle Bin.',
      ],
      takeaway:
        'Alat pembersih disk yang aman harus jujur membaca struktur NTFS dulu sebelum berani menyentuh satu berkas pun.',
    },
    {
      slug: 'aerocast-remote-tanpa-client',
      title: 'Mengalirkan layar dan audio Windows ke browser tanpa aplikasi client',
      date: '13 Desember 2026',
      readTime: '3 menit baca',
      topic: 'AeroCast · FastAPI & WASAPI',
      excerpt:
        'Pendekatan AeroCast menggabungkan pywebview DWM Acrylic di Windows dengan web client single-file di browser HP.',
      paragraphs: [
        'Kebanyakan aplikasi remote desktop menuntut pengguna memasang aplikasi khusus di HP dan PC sekaligus. Untuk pemakaian cepat di rumah atau saat berpindah perangkat, langkah itu terasa terlalu panjang.',
        'AeroCast membungkus server FastAPI dan WebSocket di sisi Windows untuk menangkap layar secara DPI-aware serta mengalirkan audio sistem lewat WASAPI loopback langsung ke browser client.',
        'Pengguna cukup memindai QR code dan memasukkan PIN untuk langsung melihat layar serta mengirim input sentuh, mouse, atau keyboard.',
      ],
      takeaway:
        'Memakai browser yang sudah ada di setiap perangkat memangkas hambatan pemasangan tanpa mengorbankan kontrol dasar.',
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
