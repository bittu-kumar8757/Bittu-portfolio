import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  Briefcase,
  Cpu,
  Terminal,
} from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-14"
        >
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Building scalable web apps with clean engineering
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Developer Journey Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-6 glass-panel rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-400/30 transition-colors"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs font-mono mb-5">
                <Terminal className="h-3.5 w-3.5" />
                Developer Journey
              </div>

              <p className="text-zinc-300 text-base sm:text-[1.05rem] leading-relaxed">
                {PERSONAL_INFO.bio}
              </p>

              <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed">
                From designing responsive interfaces with React and Tailwind CSS to
                architecting REST APIs, real-time Socket.IO rooms, JWT authentication,
                and AWS S3-backed workflows, I enjoy taking ideas from concept to
                deployed full-stack products.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-cyan-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    Location
                  </div>
                  <div className="text-sm font-medium text-zinc-100 mt-0.5">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/10 text-emerald-300">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    Availability
                  </div>
                  <div className="text-sm font-medium text-zinc-100 mt-0.5">
                    {PERSONAL_INFO.status}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Timeline Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-6 glass-panel rounded-2xl border border-white/10 p-6 sm:p-8 hover:border-indigo-400/30 transition-colors"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-xs font-mono mb-6">
              <GraduationCap className="h-3.5 w-3.5" />
              Education Timeline
            </div>

            <div className="relative pl-6 space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-indigo-400/40 before:to-transparent">
              {EDUCATION.map((item, idx) => (
                <div key={item.id} className="relative">
                  <span
                    className={`absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#09090b] ${
                      idx === 0
                        ? 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)]'
                        : 'bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.55)]'
                    }`}
                  />
                  <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white leading-snug">
                    {item.program}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyan-200/90">
                    {item.institution}
                  </p>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-3 text-sm text-zinc-400">
              <Cpu className="h-4 w-4 text-indigo-300 shrink-0" />
              <span>
                Actively sharpening problem-solving with Data Structures &amp;
                Algorithms in <strong className="text-zinc-200">Java.</strong>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
