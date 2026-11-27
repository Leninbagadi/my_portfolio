import { motion } from 'framer-motion';
import { VISITOR_MODES } from '../../data/portfolioData';

const OPTIONS = [
  { id: VISITOR_MODES.RECRUITER, label: 'Hiring Manager' },
  { id: VISITOR_MODES.CLIENT, label: 'Freelance Client' },
  { id: VISITOR_MODES.PARTNER, label: 'White-Label Partner' },
];

export default function PersonSwitch({ activeMode, onSelectMode }) {
  return (
    <div className="inline-flex items-center p-1 rounded-xl bg-slate-900/80 border border-slate-800/90 backdrop-blur-md">
      {OPTIONS.map((option) => {
        const active = activeMode === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelectMode(option.id)}
            className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              active ? 'text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {active && (
              <motion.span
                layoutId="perspective-tab"
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-sky-400 to-indigo-400 shadow-sm"
                transition={{ type: 'spring', stiffness: 450, damping: 34 }}
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}