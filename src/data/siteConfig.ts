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

export interface OtherUtilityItem {
  name: string;
  tag: string;
  description: string;
  language: string;
  size: string;
  url: string;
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
  issuesUrl: 'https://github.com/asdofficial/aeroboost/issues',
  location: 'Indonesia',
  role: 'Windows Utilities & Web Tools',
  heroKicker: 'ASD Official · Windows Utilities & Web Tools · GitHub Pages',
  heroTitle: 'Utilitas Windows portabel dan alat bantu web yang ringan, aman, dan bisa dibalikkan.',
  heroLead:
    'Kumpulan perangkat lunak yang saya kerjakan untuk pemakaian harian di Windows dan web, termasuk AeroBoost (optimizer game dan HUD FPS tanpa injeksi DLL) serta LayarKata (teleprompter interview real-time).',
  heroMetrics: [
    {
      value: 'v2.3.1',
      label: 'AeroBoost Portable',
      detail: 'Satu berkas .exe (17,92 MB), tanpa installer dan langsung jalan',
    },
    {
      value: '0 DLL',
      label: 'Tanpa Injeksi',
      detail: 'Baca frame time langsung dari Windows ETW, aman untuk anti-cheat',
    },
    {
      value: '100%',
      label: 'Bisa Dibalikkan',
      detail: 'Power plan dan setelan TCP otomatis pulih saat aplikasi ditutup',
    },
    {
      value: '~20 KB',
      label: 'Ping Checker C#',
      detail: 'Utilitas latensi server game dan deteksi ISP tanpa dependensi luar',
    },
  ] satisfies HeroMetric[],
  principles: [
    {
      index: '01.',
      title: 'Non-destruktif dan bisa dibalikkan',
      description:
        'Setiap perubahan power plan, prioritas proses, atau parameter TCP dicadangkan lebih dulu sebelum diterapkan. Saat boost dimatikan atau aplikasi ditutup, setelan Windows kembali ke kondisi semula.',
    },
    {
      index: '02.',
      title: 'Portabel tanpa installer rumit',
      description:
        'Alat bantu Windows dikemas agar langsung jalan dari satu folder atau satu berkas .exe. Tidak ada servis latar belakang yang tertinggal atau registry yang sulit dibersihkan.',
    },
    {
      index: '03.',
      title: 'Rilis terbuka dengan checksum SHA-256',
      description:
        'Untuk proyek publik seperti AeroBoost, setiap rilis di GitHub Releases menyertakan berkas biner, manifest JSON, catatan versi, dan hash SHA-256 agar mudah diverifikasi sebelum dijalankan.',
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
      rationale: 'Memakai WebView2 bawaan Windows 11 sehingga ukuran paket tetap ringkas dan responsif.',
    },
    {
      layer: 'Utilitas Sistem Ringan',
      tools: 'C# (.NET Framework 4.0) · scrcpy · adb',
      rationale: 'Membangun alat jaringan ~20 KB dan shell mirroring Android latensi rendah.',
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
      name: 'game-ping-checker',
      fullName: 'aizz-SolDev/game-ping-checker',
      description:
        'Alat portabel ~20 KB untuk memantau ping server game (Genshin, Valorant, eFootball, ML, Roblox), IP publik, ISP, dan bandwidth.',
      language: 'C#',
      stars: 0,
      license: 'Open Source',
      updatedAt: '28 Nov 2026',
      url: 'https://github.com/aizz-SolDev/game-ping-checker',
    },
    {
      name: 'Phone_ASD',
      fullName: 'aizz-SolDev/Phone_ASD',
      description:
        'Shell mirroring Android ke Windows dengan protokol kontrol biner scrcpy, dukungan USB/Wi-Fi, dan panel pengaturan 2 kolom.',
      language: 'Python',
      stars: 0,
      license: 'Open Source',
      updatedAt: '29 Nov 2026',
      url: 'https://github.com/aizz-SolDev/Phone_ASD',
    },
  ] satisfies CuratedRepo[],
  otherUtilities: [
    {
      name: 'Ping Checker by Aizztea',
      tag: 'v1.0.3 · C#',
      description:
        'Pemantau latensi paralel tiap 1 detik untuk server Genshin Asia, Valorant SG, eFootball, Mobile Legends, dan Roblox, lengkap dengan deteksi ISP otomatis.',
      language: 'C# (.NET 4.0)',
      size: '~20 KB',
      url: 'https://github.com/aizz-SolDev/game-ping-checker',
    },
    {
      name: 'SolDev Mirror (Phone_ASD)',
      tag: 'Desktop Shell · Python',
      description:
        'Mirroring layar Android lewat USB dan Wi-Fi menggunakan scrcpy-server dengan input kontrol biner latensi rendah serta mode ringkas.',
      language: 'Python + scrcpy',
      size: 'Portabel',
      url: 'https://github.com/aizz-SolDev/Phone_ASD',
    },
  ] satisfies OtherUtilityItem[],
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
      slug: 'merancang-teleprompter-mengambang-layarkata',
      title: 'Menyusun tampilan LayarKata agar nyaman dibaca saat interview video',
      date: '04 Desember 2026',
      readTime: '3 menit baca',
      topic: 'Antarmuka Web',
      excerpt:
        'Catatan desain di balik LayarKata untuk menjaga jendela teleprompter tetap ringkas, kontras, dan mudah dipindai sekilas.',
      paragraphs: [
        'Saat interview berlangsung, perhatian pengguna terbagi antara kamera, pertanyaan pewawancara, dan catatan poin jawaban. Teks yang terlalu panjang atau penuh dekorasi justru bikin mata bingung mencari baris.',
        'LayarKata dirancang untuk mendengarkan audio pertanyaan secara real-time, mengubahnya menjadi teks, lalu menampilkan draf poin jawaban pendek di jendela mengambang yang ringkas.',
        'Fokus utamanya ada pada ukuran huruf yang jelas, jarak antar baris yang lega, dan tata letak bersih supaya pengguna cukup melirik sekilas lalu berbicara dengan kata-katanya sendiri.',
      ],
      takeaway:
        'Untuk alat bantu real-time, kejelasan teks dan ketenangan tata letak jauh lebih penting daripada banyaknya tombol di layar.',
    },
  ] satisfies EngineeringNote[],
};
