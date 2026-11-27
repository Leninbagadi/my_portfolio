import { useEffect } from 'react';
import { ArrowUpRight, Briefcase, Code2, Layers, Sparkles } from 'lucide-react';
import { PERSONA_CONFIG, VISITOR_MODES } from '../../data/portfolioData';

const MODE_OPTIONS = [
  { id: VISITOR_MODES.RECRUITER, label: 'Open to Work', icon: Briefcase },
  { id: VISITOR_MODES.CLIENT, label: 'Freelancing', icon: Code2 },
  { id: VISITOR_MODES.PARTNER, label: 'White-Label', icon: Layers },
];

export default function Hero({ activeMode, onSelectMode, showWhiteLabel = false }) {
  const visibleModes = showWhiteLabel
    ? MODE_OPTIONS
    : MODE_OPTIONS.filter((mode) => mode.id !== VISITOR_MODES.PARTNER);

  useEffect(() => {
    if (!showWhiteLabel && activeMode === VISITOR_MODES.PARTNER) {
      onSelectMode(VISITOR_MODES.RECRUITER);
    }
  }, [showWhiteLabel, activeMode, onSelectMode]);

  const content = PERSONA_CONFIG[activeMode] || PERSONA_CONFIG[VISITOR_MODES.RECRUITER];

  return (
    <section id="about" className="relative min-h-screen pt-32 pb-20 px-6 max-w-6xl mx-auto flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/75 border border-slate-800 text-xs text-slate-300 mb-4 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{content.badge}</span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
            {content.eyebrow}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.1]">
            {content.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300/85 max-w-xl leading-relaxed">
            {content.subtext}
          </p>

          <div className="mt-8">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
              Select Engagement Mode
            </p>
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-900/75 border border-slate-800/90 backdrop-blur-md">
              {visibleModes.map(({ id, label, icon: Icon }) => {
                const isActive = activeMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectMode(id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-semibold shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={activeMode === VISITOR_MODES.RECRUITER ? '#work' : '#contact'}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-950 font-semibold text-sm hover:bg-sky-50 transition-colors shadow-lg shadow-sky-500/10"
            >
              <span>{content.primaryAction}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={activeMode === VISITOR_MODES.RECRUITER ? '#contact' : '#work'}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-200 font-medium text-sm hover:border-slate-700 hover:text-white transition-colors backdrop-blur-md"
            >
              {content.secondaryAction}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-3xl p-1 bg-gradient-to-b from-sky-400/30 via-indigo-500/15 to-slate-800/30 shadow-2xl">
            <div className="relative rounded-[22px] bg-[#090d1a]/85 backdrop-blur-xl border border-white/10 p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-[11px] font-mono text-sky-300/80 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  LIVE STUDIO
                </span>
              </div>

              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-900 via-[#0d152b] to-indigo-950/60 border border-slate-800/90 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                <div className="w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center mb-3 shadow-inner">
                  <span className="text-xl font-bold tracking-tight text-sky-300">LB</span>
                </div>
                <p className="text-sm font-medium text-white">Lenin Bagadi</p>
                <p className="text-xs text-slate-400 mt-1">
                  Full-Stack Engineering & 3D Interactive Web
                </p>
                <span className="mt-4 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  React • Spring Boot • Three.js
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800/80 text-center">
                {content.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xs font-semibold text-white">{stat.value}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}