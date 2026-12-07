import { useState } from 'react';
import { Activity, Mic, ShieldCheck, Sparkles } from 'lucide-react';

interface SoftwarePreviewFrameProps {
  slug: 'aeroboost' | 'layarkata';
  interactive?: boolean;
  size?: 'card' | 'detail' | 'lightbox';
}

const AEROBOOST_THEMES = [
  {
    id: 'minimal',
    label: 'Minimal',
    image: 'https://raw.githubusercontent.com/asdofficial/aeroboost/main/docs/images/preview_minimal.jpg',
    caption: 'Overlay pojok ringkas: FPS, frame time, dan status boost.',
    fps: '144',
    low1: '129',
    frametime: '6.9 ms',
  },
  {
    id: 'performance',
    label: 'Performance',
    image: 'https://raw.githubusercontent.com/asdofficial/aeroboost/main/docs/images/preview_performance.jpg',
    caption: 'Grafik frame time langsung dari Windows ETW tanpa injeksi DLL.',
    fps: '142',
    low1: '124',
    frametime: '7.0 ms',
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    image: 'https://raw.githubusercontent.com/asdofficial/aeroboost/main/docs/images/preview_dashboard.jpg',
    caption: 'Panel kontrol power plan, TCP tuning, dan pemulihan otomatis.',
    fps: '144',
    low1: '131',
    frametime: '6.9 ms',
  },
] as const;

const LAYARKATA_SCENES = [
  {
    id: 'teknis',
    label: 'Pertanyaan Teknis',
    question: 'Bagaimana Anda memastikan perubahan sistem tetap aman jika pengguna ingin membatalkannya?',
    points: [
      'Catat nilai awal (snapshot) sebelum menulis perubahan apa pun.',
      'Pisahkan aksi yang butuh hak admin agar mode standar tetap berjalan.',
      'Jalankan pemulihan otomatis saat proses ditutup atau dibatalkan.',
    ],
  },
  {
    id: 'kolaborasi',
    label: 'Studi Kasus Bug',
    question: 'Ceritakan saat Anda menemukan bottleneck performa dan bagaimana mengukurnya.',
    points: [
      'Ukur latensi di jalur nyata dulu sebelum mengubah arsitektur.',
      'Ganti polling berat dengan event sistem OS untuk memangkas beban CPU.',
      'Verifikasi hasil sebelum dan sesudah dengan angka yang bisa dibandingkan.',
    ],
  },
] as const;

export function SoftwarePreviewFrame({
  slug,
  interactive = true,
  size = 'card',
}: SoftwarePreviewFrameProps) {
  const [themeIndex, setThemeIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [sceneIndex, setSceneIndex] = useState(0);

  const heightClass =
    size === 'lightbox'
      ? 'min-h-[380px] sm:min-h-[460px]'
      : size === 'detail'
        ? 'min-h-[300px] sm:min-h-[340px]'
        : 'min-h-[250px]';

  if (slug === 'aeroboost') {
    const activeTheme = AEROBOOST_THEMES[themeIndex];
    const imageFailed = failedImages[activeTheme.id];

    return (
      <div
        className={`flex flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#0D131F] text-slate-100 ${heightClass}`}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/25 px-3.5 py-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
            <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>AeroBoost.exe · v2.3.1</span>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
            {AEROBOOST_THEMES.map((theme, idx) => (
              <button
                key={theme.id}
                type="button"
                disabled={!interactive}
                onClick={() => setThemeIndex(idx)}
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                  idx === themeIndex
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </div>

        {/* Screenshot or crisp HUD fallback */}
        <div className="relative flex flex-1 items-center justify-center bg-[#090D16] p-3">
          {!imageFailed ? (
            <img
              src={activeTheme.image}
              alt={`Pratinjau tema ${activeTheme.label} AeroBoost`}
              loading="lazy"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [activeTheme.id]: true }))
              }
              className="max-h-[220px] w-full rounded-lg border border-white/10 object-cover object-top"
            />
          ) : (
            <div className="grid w-full grid-cols-3 gap-2.5 p-2 font-mono">
              <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                <p className="text-[10px] text-slate-400">AVG FPS</p>
                <p className="mt-1 text-xl font-bold text-emerald-400 tabular-nums">
                  {activeTheme.fps}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                <p className="text-[10px] text-slate-400">1% LOW</p>
                <p className="mt-1 text-xl font-bold text-sky-400 tabular-nums">
                  {activeTheme.low1}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                <p className="text-[10px] text-slate-400">FRAME TIME</p>
                <p className="mt-1 text-xl font-bold text-slate-100 tabular-nums">
                  {activeTheme.frametime}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom status */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-3.5 py-2 text-[11px] text-slate-300">
          <span>{activeTheme.caption}</span>
          <span className="inline-flex items-center gap-1 font-mono text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Zero DLL Injection
          </span>
        </div>
      </div>
    );
  }

  const activeScene = LAYARKATA_SCENES[sceneIndex];

  return (
    <div
      className={`flex flex-col justify-between overflow-hidden rounded-xl border border-white/80 bg-gradient-to-br from-sky-100/75 via-white/70 to-emerald-50/75 p-3.5 text-slate-900 backdrop-blur-xl ${heightClass}`}
    >
      {/* Floating teleprompter header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-700">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          <Mic className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
          <span>LayarKata · Jendela Mengambang</span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-white/70 p-0.5 border border-white">
          {LAYARKATA_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              disabled={!interactive}
              onClick={() => setSceneIndex(idx)}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                idx === sceneIndex
                  ? 'bg-slate-950 text-white'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {scene.label}
            </button>
          ))}
        </div>
      </div>

      {/* Transcript + natural cues */}
      <div className="my-3 space-y-2.5">
        <div className="rounded-lg border border-white/80 bg-white/65 px-3 py-2">
          <p className="font-mono text-[10px] uppercase tracking-wide text-slate-500">
            Transkrip Pertanyaan
          </p>
          <p className="mt-1 text-xs font-medium leading-relaxed text-slate-900">
            "{activeScene.question}"
          </p>
        </div>

        <div className="rounded-lg border border-sky-200/70 bg-white/80 px-3 py-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-[#0284C7]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Poin Jawaban Natural</span>
          </div>
          <ul className="mt-1.5 space-y-1">
            {activeScene.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-600">
        <span>Streaming SSE · Mode Latihan AI</span>
        <span className="font-mono text-slate-700">layarkata.web.id · v1.5.1</span>
      </div>
    </div>
  );
}
