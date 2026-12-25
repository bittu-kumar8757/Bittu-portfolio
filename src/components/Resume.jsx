import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';

const RESUME_URL = '/Bittu Kumar - Full-Stack Web Developer Resume.pdf';

export default function Resume() {
  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-[260px] w-[380px] rounded-full bg-indigo-500/[0.08] blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl border border-white/10 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              Resume
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              View or download my resume
            </h2>
            <p className="mt-2 text-zinc-400 max-w-xl text-sm sm:text-base">
              Quick overview of my skills, full-stack projects, and education
              for recruiters and hiring teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-zinc-100 bg-zinc-900/80 border border-white/15 hover:border-cyan-400/50 hover:bg-zinc-900 transition-all"
            >
              <ExternalLink className="h-4 w-4 text-cyan-300" />
              View Resume
            </a>

            <a
              href={RESUME_URL}
              download="Bittu_Kumar_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-zinc-950 bg-gradient-to-r from-cyan-300 to-indigo-300 hover:from-cyan-200 hover:to-indigo-200 transition-all shadow-[0_0_24px_rgba(34,211,238,0.22)]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}