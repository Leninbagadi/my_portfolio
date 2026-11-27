import { ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#06080f]/80 backdrop-blur-xl border-b border-slate-800/70">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-950 font-bold text-xs flex items-center justify-center tracking-tighter shadow-md shadow-sky-500/20">
            LB
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-100 group-hover:text-sky-300 transition-colors">
            Lenin Bagadi
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-400">
          <a href="#work" className="hover:text-sky-300 transition-colors">
            Selected Work
          </a>
          <a href="#process" className="hover:text-sky-300 transition-colors">
            Process
          </a>
          <a href="#services" className="hover:text-sky-300 transition-colors">
            Services & White-Label
          </a>
          <a href="#contact" className="hover:text-sky-300 transition-colors">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-medium transition-colors"
        >
          <span>Let's Talk</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </header>
  );
}