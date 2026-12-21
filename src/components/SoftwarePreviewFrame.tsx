import { useState } from 'react';
import {
  Activity,
  Camera,
  Globe,
  HardDrive,
  Mic,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Volume2,
  Wifi,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import type { ProjectSlug } from '../data/projects';

interface SoftwarePreviewFrameProps {
  slug: ProjectSlug;
  interactive?: boolean;
  size?: 'card' | 'detail' | 'lightbox';
}

export function SoftwarePreviewFrame({
  slug,
  interactive = true,
  size = 'card',
}: SoftwarePreviewFrameProps) {
  const { lang } = usePreferences();
  const isEn = lang === 'en';
  const [viewIndex, setViewIndex] = useState(0);
  const [castRouteIndex, setCastRouteIndex] = useState(0);
  const [camPresetIndex, setCamPresetIndex] = useState(0);
  const [noteViewIndex, setNoteViewIndex] = useState(0);

  const aspectClass =
    size === 'lightbox' ? 'aspect-[16/10] max-h-[540px]' : 'aspect-[16/10]';

  if (slug === 'aeroboost') {
    const views = [
      {
        id: 'dashboard',
        label: 'Dashboard',
        image: '/images/aeroboost-dashboard.jpg',
        caption: isEn
          ? 'Main control panel: Gaming Boost, live FPS, GPU, and VRAM.'
          : 'Panel kontrol utama: Gaming Boost, FPS live, GPU, dan VRAM.',
      },
      {
        id: 'performance',
        label: 'Performance',
        image: '/images/aeroboost-performance.jpg',
        caption: isEn
          ? 'Live frame time graph from Windows ETW with zero DLL injection.'
          : 'Grafik frame time langsung dari Windows ETW tanpa injeksi DLL.',
      },
      {
        id: 'minimal',
        label: 'Minimal',
        image: '/images/aeroboost-minimal.jpg',
        caption: isEn
          ? 'Compact HUD layout for quick on-screen monitoring.'
          : 'Tampilan HUD ringkas untuk pemantauan cepat di layar.',
      },
      {
        id: 'ingame',
        label: 'In-Game HUD',
        image: '/images/aeroboost-ingame.jpg',
        caption: isEn
          ? 'Tested in anti-cheat games without touching process memory.'
          : 'Diuji langsung di game dengan anti-cheat tanpa menyentuh memori.',
      },
    ];
    const activeView = views[viewIndex];

    return (
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0C111C] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>AeroBoost.exe · v2.3.1</span>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full bg-white/10 p-0.5">
            {views.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                disabled={!interactive}
                onClick={() => setViewIndex(idx)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                  idx === viewIndex
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`relative w-full overflow-hidden bg-[#080B12] ${aspectClass}`}>
          <img
            src={activeView.image}
            alt={`AeroBoost ${activeView.label} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/30 px-3.5 py-2 text-[11px] text-slate-300">
          <span>{activeView.caption}</span>
          <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Zero DLL Injection
          </span>
        </div>
      </div>
    );
  }

  if (slug === 'aerodisk') {
    return (
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/85 bg-white/75 text-slate-900 shadow-sm backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white/60 px-3.5 py-2.5 dark:border-white/10 dark:bg-slate-900/60">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
            <HardDrive className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
            <span>AeroDisk.exe</span>
          </div>
          <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300">
            v1.1.0 · Tauri 2 + Rust
          </span>
        </div>

        <div className={`relative w-full overflow-hidden bg-slate-50 dark:bg-slate-950 ${aspectClass}`}>
          <img
            src="/images/aerodisk-overview.png"
            alt="AeroDisk Storage Map and Largest Folders"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 bg-white/60 px-3.5 py-2 text-[11px] text-slate-600 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300">
          <span>Deep Scan, Security Guard & Repair</span>
          <span className="font-medium text-emerald-700 dark:text-emerald-400">
            {isEn ? '4 Themes · 100% Offline' : '4 Tema · 100% Offline'}
          </span>
        </div>
      </div>
    );
  }

  if (slug === 'aerocast') {
    const routes = [
      {
        id: 'lan',
        label: 'Wi-Fi LAN',
        url: 'http://192.168.1.14:8000',
        latency: '12 ms · DXGI 81+ FPS',
        note: isEn
          ? 'Low-latency local streaming with no external internet required.'
          : 'Streaming lokal latensi rendah tanpa internet keluar.',
      },
      {
        id: 'tunnel',
        label: 'Tunnel',
        url: 'https://cast-session.trycloudflare.com',
        latency: '38 ms · CSWSH Protected',
        note: isEn
          ? 'Access outside your home network via one QR code and 6-digit PIN.'
          : 'Akses dari luar jaringan rumah lewat satu QR code dan PIN 6 digit.',
      },
    ];
    const activeRoute = routes[castRouteIndex];

    return (
      <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#0F172A] via-[#131F38] to-[#0B1120] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/25 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <MonitorSmartphone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>AeroCast Host · DWM Acrylic</span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
            {routes.map((route, idx) => (
              <button
                key={route.id}
                type="button"
                disabled={!interactive}
                onClick={() => setCastRouteIndex(idx)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                  idx === castRouteIndex
                    ? 'bg-sky-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {route.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`flex flex-col justify-between p-4 sm:p-5 ${aspectClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <div>
                <p className="text-xs font-semibold text-white">
                  {isEn ? 'Host Active · Random 6-Digit PIN' : 'Host Aktif · PIN 6-Digit Acak'}
                </p>
                <p className="font-mono text-[11px] text-sky-300">{activeRoute.url}</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              {activeRoute.latency}
            </span>
          </div>

          <div className="my-2 grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] text-slate-400">Frame Rate</p>
              <p className="mt-1 text-xs font-semibold text-white">15–60 FPS</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] text-slate-400">Audio</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-sky-300">
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                WASAPI
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] text-slate-400">Client</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
                Browser Only
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-300">{activeRoute.note}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-3.5 py-2 text-[11px] text-slate-300">
          <span>dxcam · simplejpeg · Auto-Reconnect</span>
          <span className="font-medium text-sky-300">v0.1.7 · Setup_AeroCast.exe</span>
        </div>
      </div>
    );
  }

  if (slug === 'aerocam') {
    const presets = [
      { id: 'continuity', label: 'Continuity', desc: isEn ? 'Camera-first layout with a minimal status bar.' : 'Tata letak fokus kamera dengan bar status minimal.' },
      { id: 'compact', label: 'Compact HUD', desc: isEn ? 'Slim panel built for a second monitor next to OBS.' : 'Panel ringkas untuk monitor kedua atau samping OBS.' },
      { id: 'bento', label: 'Bento Grid', desc: isEn ? 'Overview of resolution, bitrate, and virtual cam status.' : 'Ringkasan resolusi, bitrate, dan status virtual cam.' },
      { id: 'oled', label: 'Hybrid OLED', desc: isEn ? 'High-contrast dark surface for long streaming sessions.' : 'Kontras gelap hemat daya untuk sesi streaming panjang.' },
      { id: 'aurora', label: 'Glass Aurora', desc: isEn ? 'Translucent glass layout tuned for Windows 11.' : 'Tampilan kaca transparan modern khas Windows 11.' },
    ];
    const activePreset = presets[camPresetIndex];

    return (
      <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#0B1220] via-[#122033] to-[#0D1626] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/25 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Camera className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Aerocam · WebRTC P2P LAN</span>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            v1.0.3 · Zero Watermark
          </span>
        </div>

        <div className={`flex flex-col justify-between p-4 sm:p-5 ${aspectClass}`}>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset, idx) => (
              <button
                key={preset.id}
                type="button"
                disabled={!interactive}
                onClick={() => setCamPresetIndex(idx)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                  idx === camPresetIndex
                    ? 'bg-emerald-400 text-slate-950'
                    : 'bg-white/10 text-slate-300 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="my-2 rounded-lg border border-white/15 bg-white/5 p-3.5 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-white">Preset: {activePreset.label}</p>
              <span className="text-[11px] text-emerald-300">720p / 1080p / 4K · 60fps</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
              {activePreset.desc}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-[10px] text-slate-400">{isEn ? 'Phone Source' : 'Sumber HP'}</p>
              <p className="mt-0.5 text-xs font-semibold text-white">iOS Safari / Android Chrome</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-[10px] text-slate-400">Windows Output</p>
              <p className="mt-0.5 text-xs font-semibold text-sky-300">Aerocam Virtual Camera</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-3.5 py-2 text-[11px] text-slate-300">
          <span>Zoom · Google Meet · Discord · OBS</span>
          <span className="font-medium text-emerald-300">Ctrl+1..5 UI Presets</span>
        </div>
      </div>
    );
  }

  if (slug === 'aeronote') {
    const noteViews = [
      {
        id: 'record',
        label: isEn ? 'Background' : 'Rekam Latar',
        title: isEn ? 'Active Recording · 14:28' : 'Rekaman Rapat Aktif · 14:28',
        detail: isEn
          ? 'Keeps recording when the screen locks (iOS UIBackgroundModes & Android Foreground Service).'
          : 'Tetap berjalan saat layar terkunci (iOS UIBackgroundModes & Android Foreground Service).',
        badge: 'expo-audio · Offline Safe',
      },
      {
        id: 'summary',
        label: isEn ? 'AI Summary' : 'Ringkasan AI',
        title: isEn ? 'Auto Summary (Gemini / Groq)' : 'Ringkasan Otomatis (Gemini / Groq)',
        detail: isEn
          ? 'Full transcript, key decisions, and action items ready to copy.'
          : 'Transkrip lengkap, poin keputusan rapat, dan daftar tindak lanjut siap disalin.',
        badge: 'BYO API Key · Secure Store',
      },
    ];
    const activeNoteView = noteViews[noteViewIndex];

    return (
      <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#0A0A0F] via-[#151828] to-[#0B1120] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Mic className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>AeroNote · iOS & Android</span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
            {noteViews.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                disabled={!interactive}
                onClick={() => setNoteViewIndex(idx)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                  idx === noteViewIndex
                    ? 'bg-sky-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`flex flex-col justify-between p-4 sm:p-5 ${aspectClass}`}>
          <div className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3.5 py-3 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              {noteViewIndex === 0 ? (
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
              ) : (
                <Sparkles className="h-4 w-4 text-sky-400" aria-hidden="true" />
              )}
              <p className="text-xs font-semibold text-white">{activeNoteView.title}</p>
            </div>
            <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-medium text-sky-300">
              {activeNoteView.badge}
            </span>
          </div>

          <p className="my-2 rounded-lg border border-white/10 bg-white/5 p-3.5 text-xs leading-relaxed text-slate-300">
            {activeNoteView.detail}
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-[10px] text-slate-400">Stack</p>
              <p className="mt-0.5 text-xs font-semibold text-white">React Native + Expo</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-[10px] text-slate-400">Build</p>
              <p className="mt-0.5 text-xs font-semibold text-emerald-300">.ipa & .apk (Actions)</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/30 px-3.5 py-2 text-[11px] text-slate-300">
          <span>{isEn ? 'Sideloadly / SideStore without a Mac' : 'Sideloadly / SideStore tanpa Mac'}</span>
          <span className="font-medium text-sky-300">v1.0.0 · MIT</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-white/85 bg-white/75 text-slate-900 shadow-sm backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white/60 px-3.5 py-2.5 dark:border-white/10 dark:bg-slate-900/60">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          <Globe className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" aria-hidden="true" />
          <span>layarkata.web.id</span>
        </div>
        <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-[#0284C7] dark:bg-sky-500/15 dark:text-sky-300">
          v1.5.1 · Live Web
        </span>
      </div>

      <div className={`relative w-full overflow-hidden bg-slate-50 dark:bg-slate-950 ${aspectClass}`}>
        <img
          src="/images/layarkata-home.png"
          alt="LayarKata landing page at layarkata.web.id"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 bg-white/60 px-3.5 py-2 text-[11px] text-slate-600 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300">
        <span>
          {isEn
            ? 'Real-time interview teleprompter with Google sign-in'
            : 'Teleprompter interview real-time dengan login Google'}
        </span>
        <span className="font-medium text-slate-800 dark:text-slate-100">
          {isEn ? 'AI Practice & CV' : 'Mode Latihan AI & CV'}
        </span>
      </div>
    </div>
  );
}
