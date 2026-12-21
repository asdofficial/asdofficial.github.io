import type { Lang } from '../context/PreferencesContext';

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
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

export interface SiteConfig {
  name: string;
  domain: string;
  githubHandle: string;
  githubUrl: string;
  email: string;
  location: string;
  role: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  principles: PrincipleItem[];
  curatedRepos: CuratedRepo[];
}

const SHARED = {
  name: 'ASD Official',
  domain: 'asdofficial.github.io',
  githubHandle: 'asdofficial',
  githubUrl: 'https://github.com/asdofficial',
  email: 'asdbusiness.official@gmail.com',
  location: 'Indonesia',
  role: 'Build Utility and Web Tools',
  heroKicker: 'ASD Official · Windows, HP & Web',
};

const SITE_CONFIG_BY_LANG: Record<Lang, SiteConfig> = {
  id: {
    ...SHARED,
    heroTitle: 'Aplikasi ringan untuk Windows, HP, dan web.',
    heroLead:
      'Kumpulan alat yang saya buat untuk kebutuhan harian: bantu main game lebih mulus, rapikan penyimpanan, pakai HP jadi webcam, rekam rapat, dan latihan interview.',
    principles: [
      {
        index: '01.',
        title: 'Aman dan bisa dikembalikan',
        description:
          'Setelan Windows yang diubah akan dicadangkan dulu. Kalau kamu mau berhenti atau menutup aplikasi, semuanya kembali seperti semula.',
      },
      {
        index: '02.',
        title: 'Ringan dan praktis',
        description:
          'Tinggal unduh dan buka tanpa proses pasang yang ribet. Sebagian besar aplikasi tidak butuh akun atau pengaturan panjang.',
      },
      {
        index: '03.',
        title: 'Jelas dan terbuka',
        description:
          'Setiap rilis publik di GitHub disertai catatan perubahan dan kode cek file (SHA-256) supaya kamu tahu file yang diunduh aman.',
      },
    ],
    curatedRepos: [
      {
        name: 'aerocam',
        fullName: 'asdofficial/aerocam',
        description: 'Pakai kamera dan mikrofon HP jadi webcam Windows tanpa watermark lewat scan QR.',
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
        description: 'Cek apa yang bikin disk penuh, bersihkan file sampah dengan aman, dan pantau kesehatan PC.',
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
        description: 'Rekam suara rapat di HP meski layar mati, lalu ubah jadi teks dan ringkasan otomatis.',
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
        description: 'Tampilkan dan kontrol layar PC dari browser HP atau laptop lain tanpa install aplikasi tambahan.',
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
        description: 'Optimasi PC saat main game dengan tampilan FPS di layar yang aman untuk game online.',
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
        description: 'Halaman resmi ini untuk daftar aplikasi, panduan singkat, dan tautan unduhan.',
        language: 'TypeScript',
        stars: 0,
        license: 'MIT',
        updatedAt: '21 Des 2026',
        url: 'https://github.com/asdofficial/asdofficial.github.io',
      },
    ],
  },
  en: {
    ...SHARED,
    heroTitle: 'Simple, lightweight apps for Windows, phones, and the web.',
    heroLead:
      'A collection of everyday tools I build and maintain: smoother gaming, cleaner storage, using your phone as a webcam, recording meetings, and practicing interviews.',
    principles: [
      {
        index: '01.',
        title: 'Safe and easy to undo',
        description:
          'Any Windows setting we touch gets backed up first. When you turn things off or close the app, your PC goes right back to normal.',
      },
      {
        index: '02.',
        title: 'Light and ready to use',
        description:
          'Just download and open without heavy setup. Most of our apps need no account or complicated configuration.',
      },
      {
        index: '03.',
        title: 'Open and easy to verify',
        description:
          'Every public GitHub release comes with clear update notes and a file check code (SHA-256) so you know what you are downloading.',
      },
    ],
    curatedRepos: [
      {
        name: 'aerocam',
        fullName: 'asdofficial/aerocam',
        description: 'Use your phone camera and mic as a Windows webcam with no watermark, paired via QR code.',
        language: 'TypeScript',
        stars: 0,
        license: 'MIT',
        updatedAt: 'Dec 21, 2026',
        url: 'https://github.com/asdofficial/aerocam',
        featuredSlug: 'aerocam',
      },
      {
        name: 'aerodisk',
        fullName: 'asdofficial/aerodisk',
        description: 'See what fills up your drive, clean junk files safely, and check basic PC health.',
        language: 'Rust',
        stars: 0,
        license: 'MIT',
        updatedAt: 'Dec 20, 2026',
        url: 'https://github.com/asdofficial/aerodisk',
        featuredSlug: 'aerodisk',
      },
      {
        name: 'AeroNote',
        fullName: 'asdofficial/AeroNote',
        description: 'Record meetings on your phone with the screen off and turn them into transcripts and summaries.',
        language: 'TypeScript',
        stars: 0,
        license: 'MIT',
        updatedAt: 'Dec 20, 2026',
        url: 'https://github.com/asdofficial/AeroNote',
        featuredSlug: 'aeronote',
      },
      {
        name: 'aerocast',
        fullName: 'asdofficial/aerocast',
        description: 'View and control your Windows PC from a phone or laptop browser with no extra app needed.',
        language: 'Python',
        stars: 0,
        license: 'MIT',
        updatedAt: 'Dec 17, 2026',
        url: 'https://github.com/asdofficial/aerocast',
        featuredSlug: 'aerocast',
      },
      {
        name: 'aeroboost',
        fullName: 'asdofficial/aeroboost',
        description: 'Keep games running smoothly with a clean on-screen FPS counter safe for online games.',
        language: 'Python',
        stars: 0,
        license: 'MIT',
        updatedAt: 'Dec 07, 2026',
        url: 'https://github.com/asdofficial/aeroboost',
        featuredSlug: 'aeroboost',
      },
      {
        name: 'asdofficial.github.io',
        fullName: 'asdofficial/asdofficial.github.io',
        description: 'This official site listing all apps, simple guides, and download links.',
        language: 'TypeScript',
        stars: 0,
        license: 'MIT',
        updatedAt: 'Dec 21, 2026',
        url: 'https://github.com/asdofficial/asdofficial.github.io',
      },
    ],
  },
};

export function getSiteConfig(lang: Lang): SiteConfig {
  return SITE_CONFIG_BY_LANG[lang];
}

export const SITE_CONFIG = SITE_CONFIG_BY_LANG.id;
