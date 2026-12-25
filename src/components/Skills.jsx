import { motion } from 'framer-motion';
import { Layout, Server, Cloud, Code2 } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const ICON_MAP = {
  Layout,
  Server,
  Cloud,
  Code2,
};

const ACCENT_STYLES = {
  cyan: {
    iconWrap: 'bg-cyan-500/10 border-cyan-400/25 text-cyan-300',
    hoverBorder: 'hover:border-cyan-400/40',
    pillHover: 'hover:border-cyan-400/45 hover:text-cyan-200 hover:bg-cyan-500/10',
    glow: 'from-cyan-500/10',
  },
  indigo: {
    iconWrap: 'bg-indigo-500/10 border-indigo-400/25 text-indigo-300',
    hoverBorder: 'hover:border-indigo-400/40',
    pillHover: 'hover:border-indigo-400/45 hover:text-indigo-200 hover:bg-indigo-500/10',
    glow: 'from-indigo-500/10',
  },
  emerald: {
    iconWrap: 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300',
    hoverBorder: 'hover:border-emerald-400/40',
    pillHover: 'hover:border-emerald-400/45 hover:text-emerald-200 hover:bg-emerald-500/10',
    glow: 'from-emerald-500/10',
  },
  violet: {
    iconWrap: 'bg-violet-500/10 border-violet-400/25 text-violet-300',
    hoverBorder: 'hover:border-violet-400/40',
    pillHover: 'hover:border-violet-400/45 hover:text-violet-200 hover:bg-violet-500/10',
    glow: 'from-violet-500/10',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[720px] rounded-full bg-indigo-500/[0.06] blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Technologies &amp; tools I build with
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm">
            Organized across frontend craft, backend systems, cloud tooling, and
            CS fundamentals.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.iconName] || Code2;
            const style = ACCENT_STYLES[group.accent] || ACCENT_STYLES.cyan;

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.48, delay: index * 0.08 }}
                className={`${group.span} group relative overflow-hidden glass-panel rounded-2xl border border-white/10 ${style.hoverBorder} p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1`}
              >
                {/* Soft Top Accent Gradient */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${style.glow} to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconWrap}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                          {group.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-zinc-500 shrink-0">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-zinc-200 bg-white/[0.035] border border-white/10 transition-colors ${style.pillHover}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
