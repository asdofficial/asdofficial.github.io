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
  featuredSlug?: 'aeroboost' | 'layarkata';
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

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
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
    'Halaman resmi untuk proyek yang aktif dirawat di ASD Official: AeroBoost untuk optimasi game dan telemetri FPS tanpa injeksi DLL di Windows, serta LayarKata sebagai asisten teleprompter interview real-time di web.',
  heroMetrics: [
    {
      value: '2',
      label: 'Produk Aktif',
      detail: 'AeroBoost untuk Windows dan LayarKata di web',
    },
    {
      value: 'v2.3.1',
      label: 'AeroBoost Portable',
      detail: 'Satu berkas .exe (17,92 MB) lengkap dengan hash SHA-256',
    },
    {
      value: '0 DLL',
      label: 'Tanpa Injeksi',
      detail: 'Telemetri FPS Windows ETW, aman bersama anti-cheat',
    },
    {
      value: 'v1.5.1',
      label: 'LayarKata Web',
      detail: 'Live di layarkata.web.id dengan mode latihan AI',
    },
  ] satisfies HeroMetric[],
  principles: [
    {
      index: '01.',
      title: 'Non-destruktif dan bisa dibalikkan',
      description:
        'Setiap perubahan power plan, prioritas proses, atau parameter TCP di AeroBoost dicadangkan lebih dulu. Saat boost dimatikan atau aplikasi ditutup, setelan Windows kembali ke kondisi semula.',
    },
    {
      index: '02.',
      title: 'Ringan tanpa instalasi rumit',
      description:
        'AeroBoost dikemas menjadi satu berkas .exe portabel, sedangkan LayarKata berjalan langsung di browser tanpa perlu memasang ekstensi tambahan.',
    },
    {
      index: '03.',
      title: 'Rilis jelas dan terukur',
      description:
        'Untuk proyek publik di GitHub, setiap rilis menyertakan berkas biner, manifest JSON, catatan versi, dan checksum SHA-256 agar mudah diperiksa sebelum dijalankan.',
    },
  ] satisfies PrincipleItem[],
  stackMatrix: [
    {
      layer: 'Telemetri & API Windows',
      tools: 'Python · Windows ETW (DXGI / DxgKrnl) · Win32 API',
      rationale: 'Membaca frame time dan status proses langsung dari kernel tanpa menempelkan DLL ke game.',
    },
    {
      layer: 'Antarmuka Desktop & Web',
      tools: 'Edge WebView2 · React 19 · TypeScript · Tailwind CSS',
      rationale: 'Memakai WebView2 bawaan Windows 11 untuk AeroBoost dan UI responsif untuk LayarKata.',
    },
    {
      layer: 'Backend & Data Web',
      tools: 'Node.js Worker · Firebase Auth · Firestore · Streaming SSE',
      rationale: 'Menangani login Google, batas kuota mingguan di server, dan streaming jawaban real-time LayarKata.',
    },
    {
      layer: 'Rilis & Verifikasi',
      tools: 'GitHub Releases · product.json · SHA-256 · GitHub Pages',
      rationale: 'Distribusi biner langsung dengan manifest versi dan verifikasi integritas berkas.',
    },
  ] satisfies StackRow[],
  curatedRepos: [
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
        'Situs statis GitHub Pages untuk katalog rilis, dokumentasi arsitektur, dan catatan proyek ASD Official.',
      language: 'TypeScript',
      stars: 0,
      license: 'Open Source',
      updatedAt: '08 Des 2026',
      url: 'https://github.com/asdofficial/asdofficial.github.io',
    },
  ] satisfies CuratedRepo[],
  notes: [
    {
      slug: 'etw-tanpa-injeksi-dll',
      title: 'Membaca FPS lewat Windows ETW supaya tidak bentrok dengan anti-cheat',
      date: '07 Desember 2026',
      readTime: '3 menit baca',
      topic: 'Windows Telemetry',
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
      slug: 'tweak-windows-yang-bisa-dibalikkan',
      title: 'Merancang tweak Windows yang otomatis pulih saat aplikasi ditutup',
      date: '05 Desember 2026',
      readTime: '3 menit baca',
      topic: 'Sistem Windows',
      excerpt:
        'Masalah utama alat optimizer biasanya meninggalkan setelan acak-acakan setelah dipakai. Di AeroBoost semua nilai awal dicatat dulu.',
      paragraphs: [
        'Banyak skrip optimizer di internet langsung mengubah registry atau power plan tanpa menyimpan nilai sebelumnya. Kalau terasa lebih patah-patah atau boros daya, pengguna bingung mengembalikannya.',
        'AeroBoost mengambil snapshot power plan aktif dan parameter jaringan sebelum tombol boost dinyalakan. Ketika mode boost dimatikan atau program ditutup, snapshot tersebut ditulis balik.',
        'Dengan pola ini, pengguna bisa menguji efek perubahan pada game tertentu lalu langsung kembali ke setelan harian tanpa perlu restart atau edit registry manual.',
      ],
      takeaway:
        'Alat sistem yang baik selalu menyiapkan tombol kembali ke kondisi awal secara otomatis.',
    },
    {
      slug: 'layarkata-v151-live-production',
      title: 'Catatan rilis LayarKata v1.5.1 dan pengamanan kuota di server',
      date: '07 Desember 2026',
      readTime: '3 menit baca',
      topic: 'Web & Backend',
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
