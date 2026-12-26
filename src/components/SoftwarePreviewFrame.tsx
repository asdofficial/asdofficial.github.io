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
  const [boostIndex, setBoostIndex] = useState(0);
  const [diskIndex, setDiskIndex] = useState(0);
  const [camPresetIndex, setCamPresetIndex] = useState(0);
  const [noteViewIndex, setNoteViewIndex] = useState(0);

  const aspectClass =
    size === 'lightbox' ? 'aspect-[16/10] max-h-[540px]' : 'aspect-[16/10]';

  if (slug === 'aeroboost') {
    const views = [
      {
        id: 'app',
        label: isEn ? 'App Window' : 'Tampilan Asli',
        image: '/images/aeroboost-real.png',
        caption: isEn
          ? 'Live screenshot of AeroBoost v2.3.1 on Windows.'
          : 'Screenshot asli AeroBoost v2.3.1 di Windows.',
      },
      {
        id: 'ingame',
        label: 'In-Game HUD',
        image: '/images/aeroboost-ingame.jpg',
        caption: isEn
          ? 'Tested in online games without touching game files.'
          : 'Aman dipakai di game online tanpa menyentuh file game.',
      },
    ];
    const activeView = views[boostIndex];

    return (
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0C111C] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>AeroBoost · v2.3.1</span>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full bg-white/10 p-0.5">
            {views.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                disabled={!interactive}
                onClick={() => setBoostIndex(idx)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                  idx === boostIndex
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`relative w-full overflow-hidden bg-[#111318] ${aspectClass}`}>
          <img
            src={activeView.image}
            alt={`AeroBoost ${activeView.label}`}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/30 px-3.5 py-2 text-[11px] text-slate-300">
          <span>{activeView.caption}</span>
          <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {isEn ? 'Anti-Cheat Safe' : 'Aman Anti-Cheat'}
          </span>
        </div>
      </div>
    );
  }

  if (slug === 'aerodisk') {
    const views = [
      {
        id: 'dark',
        label: isEn ? 'App Window' : 'Tampilan Asli',
        image: '/images/aerodisk-real.png',
        bg: 'bg-[#0B0F17]',
        caption: isEn
          ? 'Live screenshot of AeroDisk v1.1.0 on Windows.'
          : 'Screenshot asli AeroDisk v1.1.0 di Windows.',
      },
      {
        id: 'map',
        label: isEn ? 'Storage Map' : 'Peta Disk',
        image: '/images/aerodisk-overview.png',
        bg: 'bg-slate-50',
        caption: isEn
          ? 'Visual color map showing your largest folders.'
          : 'Peta warna untuk melihat folder paling besar.',
      },
    ];
    const activeView = views[diskIndex];

    return (
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0C111C] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <HardDrive className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>AeroDisk · v1.1.0</span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
            {views.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                disabled={!interactive}
                onClick={() => setDiskIndex(idx)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                  idx === diskIndex
                    ? 'bg-sky-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`relative w-full overflow-hidden ${activeView.bg} ${aspectClass}`}>
          <img
            src={activeView.image}
            alt={`AeroDisk ${activeView.label}`}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/30 px-3.5 py-2 text-[11px] text-slate-300">
          <span>{activeView.caption}</span>
          <span className="font-medium text-emerald-400">
            {isEn ? '4 Themes · Offline' : '4 Tema · Offline'}
          </span>
        </div>
      </div>
    );
  }

  if (slug === 'aerocast') {
    return (
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0C111C] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/30 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <MonitorSmartphone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>AeroCast · v0.1.7</span>
          </div>
          <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
            {isEn ? 'App Window' : 'Tampilan Asli'}
          </span>
        </div>

        <div className={`relative w-full overflow-hidden bg-[#0B1220] ${aspectClass}`}>
          <img
            src="/images/aerocast-real.png"
            alt="AeroCast real desktop window"
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/30 px-3.5 py-2 text-[11px] text-slate-300">
          <span>
            {isEn
              ? 'Live screenshot of AeroCast host on Windows.'
              : 'Screenshot asli aplikasi AeroCast di Windows.'}
          </span>
          <span className="font-medium text-sky-300">
            {isEn ? '15-60 FPS · No Phone App' : '15-60 FPS · Tanpa Install HP'}
          </span>
        </div>
      </div>
    );
  }

  if (slug === 'aerocam') {
    const presets = [
      { id: 'continuity', label: 'Continuity', desc: isEn ? 'Clean camera view with a minimal status bar.' : 'Layar kamera bersih dengan status ringkas.' },
      { id: 'compact', label: 'Compact HUD', desc: isEn ? 'Small panel for a second screen next to OBS.' : 'Panel kecil untuk ditaruh di samping OBS.' },
      { id: 'bento', label: 'Bento Grid', desc: isEn ? 'Quick view of video quality and camera status.' : 'Ringkasan kualitas video dan status kamera.' },
      { id: 'oled', label: 'Hybrid OLED', desc: isEn ? 'Dark, calm layout for long calls or streams.' : 'Layar gelap yang nyaman untuk sesi lama.' },
      { id: 'aurora', label: 'Glass Aurora', desc: isEn ? 'Modern translucent window for Windows 11.' : 'Tampilan kaca modern untuk Windows 11.' },
    ];
    const activePreset = presets[camPresetIndex];

    return (
      <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#0B1220] via-[#122033] to-[#0D1626] text-slate-100 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/25 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <Camera className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Aerocam · v1.0.6</span>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            {isEn ? 'No Watermark' : 'Tanpa Watermark'}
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
              <p className="text-xs font-semibold text-white">
                {isEn ? 'Style' : 'Gaya'}: {activePreset.label}
              </p>
              <span className="text-[11px] text-emerald-300">720p / 1080p / 4K</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
              {activePreset.desc}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-[10px] text-slate-400">{isEn ? 'From Phone' : 'Dari HP'}</p>
              <p className="mt-0.5 text-xs font-semibold text-white">iPhone & Android</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-[10px] text-slate-400">{isEn ? 'Works With' : 'Bisa Dipakai Di'}</p>
              <p className="mt-0.5 text-xs font-semibold text-sky-300">Zoom, Meet, OBS</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-3.5 py-2 text-[11px] text-slate-300">
          <span>{isEn ? 'Just scan QR from your phone' : 'Tinggal scan QR dari HP'}</span>
          <span className="font-medium text-emerald-300">
            {isEn ? '1-Click Update' : 'Update 1 Klik'}
          </span>
        </div>
      </div>
    );
  }

  if (slug === 'aeronote') {
    const noteViews = [
      {
        id: 'record',
        label: isEn ? 'Record' : 'Rekam',
        title: isEn ? 'Recording · 14:28' : 'Sedang Merekam · 14:28',
        detail: isEn
          ? 'Keeps recording even when your phone screen turns off.'
          : 'Tetap merekam dengan aman walau layar HP terkunci atau mati.',
        badge: isEn ? 'Screen-Off Safe' : 'Layar Mati Tetap Jalan',
      },
      {
        id: 'summary',
        label: isEn ? 'Summary' : 'Ringkasan',
        title: isEn ? 'Instant Summary' : 'Ringkasan Otomatis',
        detail: isEn
          ? 'Turns audio into clear notes and key takeaways ready to copy.'
          : 'Ubah suara rapat jadi teks dan poin penting yang siap disalin.',
        badge: isEn ? 'Your Own AI Key' : 'Pakai Kunci AI Sendiri',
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
              <p className="text-[10px] text-slate-400">{isEn ? 'Devices' : 'Perangkat'}</p>
              <p className="mt-0.5 text-xs font-semibold text-white">iPhone & Android</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-[10px] text-slate-400">{isEn ? 'Cost' : 'Biaya'}</p>
              <p className="mt-0.5 text-xs font-semibold text-emerald-300">
                {isEn ? 'No Subscription' : 'Tanpa Langganan'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/30 px-3.5 py-2 text-[11px] text-slate-300">
          <span>{isEn ? 'Install on iPhone without a Mac' : 'Pasang di iPhone tanpa Mac'}</span>
          <span className="font-medium text-sky-300">
            {isEn ? 'v1.0.0 · Free' : 'v1.0.0 · Gratis'}
          </span>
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
            ? 'Short cues near your camera for calm interviews'
            : 'Poin jawaban ringkas di dekat kamera saat interview'}
        </span>
        <span className="font-medium text-slate-800 dark:text-slate-100">
          {isEn ? 'Practice & CV' : 'Latihan & CV'}
        </span>
      </div>
    </div>
  );
}
