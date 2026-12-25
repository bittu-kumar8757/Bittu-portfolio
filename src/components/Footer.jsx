import { ArrowUp, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#070709]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm text-zinc-400">
          <Terminal className="h-4 w-4 text-cyan-300" />
          <span>
            &copy; {year} <strong className="text-zinc-200">{PERSONAL_INFO.name}</strong>
          </span>
          <span className="hidden sm:inline text-zinc-600">&middot;</span>
          <span className="hidden sm:inline font-mono text-xs text-zinc-500">
            React · Vite · Tailwind · Framer Motion
          </span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono text-zinc-300 bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors cursor-pointer"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
