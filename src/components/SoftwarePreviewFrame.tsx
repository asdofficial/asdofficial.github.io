import { useState } from 'react';
import { Activity, Globe, ShieldCheck } from 'lucide-react';

interface SoftwarePreviewFrameProps {
  slug: 'aeroboost' | 'layarkata';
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

export function SoftwarePreviewFrame({
  slug,
  interactive = true,
  size = 'card',
}: SoftwarePreviewFrameProps) {
  const [viewIndex, setViewIndex] = useState(0);

  const aspectClass =
    size === 'lightbox'
      ? 'aspect-[16/10] max-h-[540px]'
      : size === 'detail'
        ? 'aspect-[16/10]'
        : 'aspect-[16/10]';

  if (slug === 'aeroboost') {
    const activeView = AEROBOOST_VIEWS[viewIndex];

    return (
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0C111C] text-slate-100 shadow-sm">
        {/* Top Bar */}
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

        {/* Real Screenshot Viewport */}
        <div className={`relative w-full overflow-hidden bg-[#080B12] ${aspectClass}`}>
          <img
            src={activeView.image}
            alt={`Tangkapan layar AeroBoost mode ${activeView.label}`}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Bottom Caption */}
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

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-white/85 bg-white/75 text-slate-900 shadow-sm backdrop-blur-xl">
      {/* Browser Window Header */}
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

      {/* Real Screenshot Viewport */}
      <div className={`relative w-full overflow-hidden bg-slate-50 ${aspectClass}`}>
        <img
          src="/images/layarkata-home.png"
          alt="Tangkapan layar halaman utama LayarKata di layarkata.web.id"
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>

      {/* Bottom Caption */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 bg-white/60 px-3.5 py-2 text-[11px] text-slate-600">
        <span>Teleprompter interview real-time dengan login Google</span>
        <span className="font-medium text-slate-800">Mode Latihan AI & CV</span>
      </div>
    </div>
  );
}
