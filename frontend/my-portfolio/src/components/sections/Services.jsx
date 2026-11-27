import { Briefcase, Code2, Layers, Check } from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';

const SERVICES_LIST = [
  {
    id: 'full-time',
    icon: Briefcase,
    title: 'Full-Time Software Roles',
    subtitle: 'ON-SITE • HYBRID • REMOTE',
    description:
      'Looking to join a software engineering team where I can contribute to backend APIs, frontend interfaces, and database design.',
    deliverables: [
      'Java 17/21 & Spring Boot REST microservices',
      'React.js frontend architecture & state management',
      'MS SQL Server / MySQL schema design & optimization',
      'Clean Git workflows & maintainable documentation',
    ],
    cta: 'Discuss Full-Time Role',
    isWhiteLabel: false,
  },
  {
    id: 'freelance',
    icon: Code2,
    title: 'Freelance Web Development',
    subtitle: 'DIRECT CLIENT ENGAGEMENT',
    description:
      'End-to-end design, engineering, and deployment of custom web applications, booking portals, and interactive brand sites.',
    deliverables: [
      'Custom UI/UX paired with responsive React builds',
      'Secure authentication, admin dashboards & databases',
      'Interactive 3D & motion enhancements',
      'Full cloud deployment & post-launch handover',
    ],
    cta: 'Start a Freelance Project',
    isWhiteLabel: false,
  },
  {
    id: 'white-label',
    icon: Layers,
    title: 'White-Label Partner Execution',
    subtitle: 'AGENCY & STARTUP COLLABORATION',
    description:
      'Dedicated full-stack engineering operating seamlessly under your organization’s brand for client overflow or specialized builds.',
    deliverables: [
      '100% IP ownership & strict NDA compliance',
      'Modular, well-documented Git repositories',
      'Direct sprint updates & reliable delivery timelines',
      'Zero client-facing overhead for your team',
    ],
    cta: 'Partner for White-Labeling',
    isWhiteLabel: true,
  },
];

export default function Services({ showWhiteLabel = false }) {
  const visibleServices = showWhiteLabel
    ? SERVICES_LIST
    : SERVICES_LIST.filter((service) => !service.isWhiteLabel);

  return (
    <section id="services" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-800/60">
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
          How We Can Work Together
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-2">
          Engagement Models
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
          {showWhiteLabel
            ? 'Flexible collaboration for engineering teams, direct clients, and partner startups.'
            : 'Flexible collaboration for full-time engineering teams and direct freelance client builds.'}
        </p>
      </div>

      <div className={`grid grid-cols-1 ${visibleServices.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-6`}>
        {visibleServices.map((service) => {
          const Icon = service.icon;
          return (
            <SpotlightCard key={service.id} className="p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-300 mb-5">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="text-xs font-mono text-sky-400 mt-1 mb-3">{service.subtitle}</p>
                <p className="text-sm text-slate-300/85 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="block w-full text-center py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
              >
                {service.cta}
              </a>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}