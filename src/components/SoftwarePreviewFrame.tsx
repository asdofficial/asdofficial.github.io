import { useState } from 'react';
import { Activity, Globe, HardDrive, MonitorSmartphone, ShieldCheck, Volume2, Wifi } from 'lucide-react';
import type { ProjectSlug } from '../data/projects';

interface SoftwarePreviewFrameProps {
  slug: ProjectSlug;
  interactive?: boolean;
  size?: 'card' | 'detail' | 'lightbox';
}

const AEROBOOST_VIEWS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    image: '/images/aeroboost-dashboard.jpg',
    caption: 'Panel kontrol utama: Gaming Boost, FPS live, GPU, dan VRAM.',
  },
  {
    id: 'performance',
    label: 'Performance',
    image: '/images/aeroboost-performance.jpg',
    caption: 'Grafik frame time langsung dari Windows ETW tanpa injeksi DLL.',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    image: '/images/aeroboost-minimal.jpg',
    caption: 'Tampilan HUD ringkas untuk pemantauan cepat di layar.',
  },
  {
    id: 'ingame',
    label: 'In-Game HUD',
    image: '/images/aeroboost-ingame.jpg',
    caption: 'Diuji langsung di game dengan anti-cheat tanpa menyentuh memori.',
  },
] as const;

const AEROCAST_ROUTES = [
  {
    id: 'lan',
    label: 'Wi-Fi LAN',
    url: 'http://192.168.1.14:8000',
    latency: '12 ms · Direct LAN',
    note: 'Streaming lokal latensi rendah tanpa internet keluar.',
  },
  {
    id: 'tunnel',
    label: 'Tunnel',
    url: 'https://cast-session.trycloudflare.com',
    latency: '38 ms · Encrypted Tunnel',
    note: 'Akses dari luar jaringan rumah lewat satu QR code.',
  },
] as const;

export function SoftwarePreviewFrame({
  slug,
  interactive = true,
  size = 'card',
}: SoftwarePreviewFrameProps) {
  const [viewIndex, setViewIndex] = useState(0);
  const [castRouteIndex, setCastRouteIndex] = useState(0);

  const aspectClass =
    size === 'lightbox'
      ? 'aspect-[16/10] max-h-[540px]'
      : 'aspect-[16/10]';

  if (slug === 'aeroboost') {
    const activeView = AEROBOOST_VIEWS[viewIndex];

    return (
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0C111C] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>AeroBoost.exe · v2.3.1</span>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full bg-white/10 p-0.5">
            {AEROBOOST_VIEWS.map((view, idx) => (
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
            alt={`Tangkapan layar AeroBoost mode ${activeView.label}`}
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
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/85 bg-white/75 text-slate-900 shadow-sm backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white/60 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <HardDrive className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
            <span>AeroDisk.exe</span>
          </div>
          <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-[#0284C7]">
            v1.0.1 · Tauri 2 + Rust
          </span>
        </div>

        <div className={`relative w-full overflow-hidden bg-slate-50 ${aspectClass}`}>
          <img
            src="/images/aerodisk-overview.png"
            alt="Tangkapan layar AeroDisk Storage Map dan Largest Folders"
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 bg-white/60 px-3.5 py-2 text-[11px] text-slate-600">
          <span>Native Rust Deep Scan & Treemap</span>
          <span className="font-medium text-emerald-700">100% Offline</span>
        </div>
      </div>
    );
  }

  if (slug === 'aerocast') {
    const activeRoute = AEROCAST_ROUTES[castRouteIndex];

    return (
      <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#0F172A] via-[#131F38] to-[#0B1120] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/25 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <MonitorSmartphone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>AeroCast Host · DWM Acrylic</span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
            {AEROCAST_ROUTES.map((route, idx) => (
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
          <div className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <div>
                <p className="text-xs font-semibold text-white">Host Aktif · PIN 1234</p>
                <p className="font-mono text-[11px] text-sky-300">{activeRoute.url}</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              {activeRoute.latency}
            </span>
          </div>

          <div className="my-2 grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="text-[10px] text-slate-400">Capture</p>
              <p className="mt-1 text-xs font-semibold text-white">DPI-Aware 100%</p>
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
          <span>FastAPI · WebSocket · Touch & Mouse</span>
          <span className="font-medium text-sky-300">v0.1.3 · Setup_AeroCast.exe</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-white/85 bg-white/75 text-slate-900 shadow-sm backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white/60 px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          <Globe className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
          <span>layarkata.web.id</span>
        </div>
        <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-[#0284C7]">
          v1.5.1 · Live Web
        </span>
      </div>

      <div className={`relative w-full overflow-hidden bg-slate-50 ${aspectClass}`}>
        <img
          src="/images/layarkata-home.png"
          alt="Tangkapan layar halaman utama LayarKata di layarkata.web.id"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 bg-white/60 px-3.5 py-2 text-[11px] text-slate-600">
        <span>Teleprompter interview real-time dengan login Google</span>
        <span className="font-medium text-slate-800">Mode Latihan AI & CV</span>
      </div>
    </div>
  );
}
