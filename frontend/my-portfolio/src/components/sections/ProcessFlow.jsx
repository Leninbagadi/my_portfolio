import { Lightbulb, Layers, Cpu, Rocket } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';

const STEPS = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    icon: Lightbulb,
    description: 'Mapping business requirements, SQL schemas, and API contracts before writing code.',
    tags: ['System Design', 'SQL Schema', 'API Spec'],
  },
  {
    step: '02',
    title: 'UI/UX & Visual Motion',
    icon: Layers,
    description: 'Designing clean interfaces, custom 3D assets, and responsive user flows.',
    tags: ['Figma', 'Blender', 'Tailwind CSS'],
  },
  {
    step: '03',
    title: 'Full-Stack Development',
    icon: Cpu,
    description: 'Building Spring Boot REST APIs and React frontends with clean, maintainable structure.',
    tags: ['Spring Boot', 'React.js', 'Java'],
  },
  {
    step: '04',
    title: 'Deployment & Handoff',
    icon: Rocket,
    description: 'Live cloud deployment, clean Git history, and complete documentation for teams or clients.',
    tags: ['CI/CD', 'Deployment', 'White-Label'],
  },
];

export default function ProcessFlow() {
  return (
    <section id="process" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
          Workflow
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-2">
          How Ideas Ship to Production
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <SpotlightCard key={item.step} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-mono font-semibold text-sky-400">{item.step}</span>
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-300">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/70">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950/85 text-slate-300 border border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}