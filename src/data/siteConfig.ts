import type { Lang } from '../context/PreferencesContext';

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
  stackMatrix: StackRow[];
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
  heroKicker: 'ASD Official · Build Utility and Web Tools · GitHub Pages',
};

const SITE_CONFIG_BY_LANG: Record<Lang, SiteConfig> = {
  id: {
    ...SHARED,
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
    ],
    stackMatrix: [
      {
        layer: 'Sistem & Pemindai Native',
        tools: 'Rust · Tauri 2 · Python · Windows ETW · Win32 API',
        rationale:
          'Menangani deep scan NTFS, Security Guard, dan perbaikan sistem di AeroDisk serta telemetri FPS tanpa injeksi DLL di AeroBoost.',
      },
      {
        layer: 'Streaming, Kamera & Host',
        tools: 'FastAPI · DXGI (dxcam) · WebRTC P2P · AerocamVcam.dll · WASAPI',
        rationale:
          'Mengalirkan layar 81+ FPS dan audio sistem di AeroCast serta kamera/mikrofon HP 4K tanpa watermark di Aerocam.',
      },
      {
        layer: 'Aplikasi Mobile & Desktop UI',
        tools: 'React Native · Expo · expo-audio · Edge WebView2 · React 19 · TypeScript',
        rationale:
          'Menjalankan perekam latar belakang iOS/Android di AeroNote dan antarmuka responsif di seluruh aplikasi desktop serta web.',
      },
      {
        layer: 'Backend Web, AI & Rilis',
        tools: 'Node.js Worker · Firebase · Gemini / Groq AI · GitHub Releases · SHA-256',
        rationale:
          'Menangani transkripsi AI, kuota server-side LayarKata, serta distribusi biner publik lengkap dengan verifikasi checksum.',
      },
    ],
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
          'Portal resmi GitHub Pages untuk katalog rilis, dokumentasi arsitektur, dan tautan unduhan ASD Official.',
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
    heroTitle: 'Portable Windows utilities, mobile apps, and lightweight web tools.',
    heroLead:
      'The official index for actively maintained ASD Official projects: AeroBoost, AeroDisk, AeroCast, and Aerocam for Windows, AeroNote for iOS and Android, and LayarKata on the web.',
    principles: [
      {
        index: '01.',
        title: 'Non-destructive and reversible',
        description:
          'Every power plan change, optimizer tweak, or cleanup plan is backed up and verified before execution. Windows settings restore cleanly or move items to the Recycle Bin.',
      },
      {
        index: '02.',
        title: 'Lightweight without heavy installers',
        description:
          'AeroBoost and AeroDisk ship as portable .exe binaries, AeroCast needs no phone client app, Aerocam pairs straight via QR code, and LayarKata runs right in the browser.',
      },
      {
        index: '03.',
        title: 'Clear and verifiable releases',
        description:
          'Public GitHub releases include standalone binaries, release notes, and SHA-256 checksums so every download can be checked before running.',
      },
    ],
    stackMatrix: [
      {
        layer: 'Native Systems & Scanners',
        tools: 'Rust · Tauri 2 · Python · Windows ETW · Win32 API',
        rationale:
          'Powers NTFS deep scanning, Security Guard, and repair tools in AeroDisk plus zero-injection FPS telemetry in AeroBoost.',
      },
      {
        layer: 'Streaming, Camera & Host',
        tools: 'FastAPI · DXGI (dxcam) · WebRTC P2P · AerocamVcam.dll · WASAPI',
        rationale:
          'Streams 81+ FPS screen capture and system audio in AeroCast, and zero-watermark 4K phone video/mic in Aerocam.',
      },
      {
        layer: 'Mobile & Desktop UI',
        tools: 'React Native · Expo · expo-audio · Edge WebView2 · React 19 · TypeScript',
        rationale:
          'Drives background iOS/Android recording in AeroNote and responsive interfaces across all desktop and web apps.',
      },
      {
        layer: 'Web Backend, AI & Releases',
        tools: 'Node.js Worker · Firebase · Gemini / Groq AI · GitHub Releases · SHA-256',
        rationale:
          'Handles AI transcription, server-side quotas for LayarKata, and public binary distribution with checksum verification.',
      },
    ],
    curatedRepos: [
      {
        name: 'aerocam',
        fullName: 'asdofficial/aerocam',
        description:
          'Lightweight zero-watermark wireless phone webcam and mic bridge for Windows 11 via WebRTC P2P LAN.',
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
        description:
          'Windows storage analyzer, offline Security Guard, safe optimizer, and crash diagnostics built with Tauri 2 and Rust.',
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
        description:
          'Lightweight iOS and Android background voice recorder with Gemini or Groq AI transcription and summaries.',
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
        description:
          'Browser-based remote screen mirroring and control for Windows with DXGI GPU streaming and WASAPI audio.',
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
        description:
          'Portable, reversible Windows game optimizer and native ETW FPS HUD with zero DLL injection.',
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
        description:
          'Official GitHub Pages portal for ASD Official release indexes, architecture docs, and download links.',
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
