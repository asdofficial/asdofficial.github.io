import { usePreferences } from '../context/PreferencesContext';
import { UI_STRINGS } from '../data/i18n';
import type { SoftwareProject } from '../data/projects';

interface ArchitectureDiagramProps {
  project: SoftwareProject;
}

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const { lang } = usePreferences();
  const t = UI_STRINGS[lang].detail;

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 pb-4 dark:border-white/10">
        <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
          {t.dataFlowPrefix} {project.name}
        </h3>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
          {project.stackSummary}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-3">
        {project.architectureSteps.map((step, index) => (
          <div key={step.stage} className="relative flex flex-col">
            <div className="flex h-full flex-col justify-between rounded-xl border border-white/80 bg-white/55 p-4 dark:border-white/10 dark:bg-slate-800/50">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7] dark:text-sky-400 tabular-nums">
                  {step.stage}
                </p>
                <h4 className="mt-2 font-display text-sm font-semibold text-slate-950 dark:text-white">
                  {step.title}
                </h4>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {step.detail}
              </p>
            </div>

            {index < project.architectureSteps.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden items-center justify-center md:pointer-events-none md:absolute md:-right-3 md:top-1/2 md:z-10 md:flex md:-translate-y-1/2"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="text-slate-400 dark:text-slate-500"
                >
                  <path
                    d="M3 9H14M14 9L10 5M14 9L10 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
