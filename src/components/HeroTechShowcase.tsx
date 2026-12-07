import { useState } from 'react';
import { ArrowRight, Check, Copy, Lock, Terminal } from 'lucide-react';
import { buildSoftwareHash } from '../utils/portfolioLogic';

interface HeroTechShowcaseProps {
  onOpenSoftware: (slug: string) => void;
}

const SHOWCASE_TARGETS = {
  aeroboost: {
    slug: 'aeroboost' as const,
    tabLabel: 'AeroBoost v2.3.1',
    headerLabel: 'asdofficial/aeroboost',
    badge: 'MIT · Windows',
    isPrivate: false,
    commandLabel: 'Get-FileHash .\\AeroBoost.exe -Algorithm SHA256',
    targets: 'Windows 10 / 11 (64-bit) · 17,92 MB',
    lines: [
      { kind: 'cmd', text: 'PS> Get-FileHash .\\AeroBoost.exe -Algorithm SHA256' },
      { kind: 'out', text: '5FEAA7204C5031860BC8209741A6146E9FFE124D5CEB33869AD0A3D8EF94C1F5' },
      { kind: 'cmd', text: 'PS> .\\AeroBoost.exe --telemetry etw' },
      { kind: 'accent', text: 'etw-dxgi  144 fps  |  1% low 128  |  frame 6.9 ms' },
      { kind: 'out', text: 'dll-inject 0  |  power-plan backed up  |  reversible ok' },
    ],
    ctaLabel: 'Buka detail AeroBoost',
  },
  layarkata: {
    slug: 'layarkata' as const,
    tabLabel: 'LayarKata',
    headerLabel: 'LayarKata · Web App',
    badge: 'Privat',
    isPrivate: true,
    commandLabel: 'Mode Teleprompter Mengambang · Real-Time Audio',
    targets: 'Web Audio API · Transkrip Langsung',
    lines: [
      { kind: 'cmd', text: '[Audio Input] "Ceritakan pengalaman menangani bug produksi."' },
      { kind: 'out', text: '==> Transkrip terdeteksi (latensi rendah)' },
      { kind: 'accent', text: 'Poin 1: Isolasi log & reproduksi kasus di staging dulu' },
      { kind: 'accent', text: 'Poin 2: Rollback cepat, baru patch akar masalah + tes regresi' },
      { kind: 'out', text: 'window: floating-glass  |  repo: privat (tidak dipublikasikan)' },
    ],
    ctaLabel: 'Lihat ringkasan LayarKata',
  },
} as const;

export function HeroTechShowcase({ onOpenSoftware }: HeroTechShowcaseProps) {
  const [activeKey, setActiveKey] = useState<'aeroboost' | 'layarkata'>('aeroboost');
  const [copied, setCopied] = useState(false);

  const active = SHOWCASE_TARGETS[activeKey];

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(active.commandLabel).catch(() => {});
    }
  };

  return (
    <div className="glass-dark flex h-full flex-col justify-between overflow-hidden rounded-2xl text-slate-100">
      {/* Workbench Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          {active.isPrivate ? (
            <Lock className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          ) : (
            <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          )}
          <span className="font-mono text-slate-100">{active.headerLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-slate-400">{active.badge}</span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-white/10 p-1">
          {(['aeroboost', 'layarkata'] as const).map((key) => {
            const isSelected = activeKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveKey(key)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                  isSelected
                    ? 'bg-white text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {SHOWCASE_TARGETS[key].tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Terminal / Preview Stream */}
      <div className="flex-1 space-y-2.5 px-5 py-5 font-mono text-xs leading-relaxed">
        {active.lines.map((line, index) => (
          <div
            key={`${active.slug}-${index}`}
            className={
              line.kind === 'cmd'
                ? 'text-white'
                : line.kind === 'accent'
                  ? 'text-emerald-400'
                  : 'text-slate-400'
            }
          >
            <span className="break-all">{line.text}</span>
          </div>
        ))}
      </div>

      {/* Action Bar */}
      <div className="border-t border-white/10 bg-black/25 px-5 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-[11px] text-slate-100 transition-colors hover:border-white/30"
          >
            <span className="truncate">{active.commandLabel}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-slate-300" aria-hidden="true" />
            )}
          </button>

          <a
            href={buildSoftwareHash(active.slug)}
            onClick={(event) => {
              event.preventDefault();
              onOpenSoftware(active.slug);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 transition-colors hover:text-sky-200 whitespace-nowrap"
          >
            <span>{active.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-2 font-mono text-[11px] text-slate-400">
          Target: {active.targets}
        </p>
      </div>
    </div>
  );
}
