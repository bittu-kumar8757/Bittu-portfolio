import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Download,
  MapPin,
  ChevronDown,
  TerminalSquare,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

function TypingRole({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayed.length < currentRole.length) {
      timeout = setTimeout(
        () => setDisplayed(currentRole.slice(0, displayed.length + 1)),
        48
      );
    } else if (!isDeleting && displayed.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(
        () => setDisplayed(currentRole.slice(0, displayed.length - 1)),
        26
      );
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-mono text-sm sm:text-base md:text-lg text-cyan-300">
      <span className="text-zinc-500 mr-2">&gt;</span>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-[2px] bg-cyan-300 animate-caret"
      />
    </span>
  );
}

const cliLines = [
  { cmd: 'whoami', out: 'Bittu Kumar — Bihar, India' },
  { cmd: 'cat stack.json', out: '["React", "Node.js", "Express", "MongoDB", "Socket.IO", "AWS S3"]' },
  { cmd: 'git status --open', out: 'ready: Internships & Full-Stack / Backend roles' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Ambient Background Layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[440px] w-[440px] rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[130px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs sm:text-sm font-medium mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              {PERSONAL_INFO.shortStatus}
            </motion.div>

            {/* Name Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-white leading-[1.06]"
            >
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </motion.h1>

            {/* Rotating Typed Role */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 min-h-[2rem] flex items-center"
            >
              <TypingRole roles={PERSONAL_INFO.rotatingRoles} />
            </motion.div>

            {/* Intro Bio */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Meta Location & Role Focus */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                {PERSONAL_INFO.status}
              </span>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-zinc-950 bg-gradient-to-r from-cyan-300 to-indigo-300 hover:from-cyan-200 hover:to-indigo-200 transition-all shadow-[0_0_28px_rgba(34,211,238,0.25)] hover:shadow-[0_0_36px_rgba(34,211,238,0.42)] hover:-translate-y-0.5"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-zinc-100 bg-zinc-900/80 border border-white/15 hover:border-cyan-400/50 hover:bg-zinc-900 transition-all hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                Contact Me
              </a>

              <a
                href="/Bittu_Kumar_Resume.pdf"
                download="Bittu_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-cyan-200 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </motion.div>
          </div>

          {/* Right Developer Terminal Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/35 via-white/10 to-indigo-400/35 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="glass-panel rounded-[15px] overflow-hidden">
                {/* Terminal Top Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <TerminalSquare className="h-3.5 w-3.5 text-cyan-300" />
                    bittu@mern-portfolio:~
                  </div>
                  <span className="w-10" aria-hidden="true" />
                </div>

                {/* Terminal Body */}
                <div className="p-5 font-mono text-xs sm:text-[13px] space-y-4 leading-relaxed">
                  {cliLines.map((line, i) => (
                    <motion.div
                      key={line.cmd}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.45 + i * 0.14 }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400">$</span>
                        <span className="text-zinc-100">{line.cmd}</span>
                      </div>
                      <p className="mt-1 pl-4 text-cyan-200/85 break-words">
                        {line.out}
                      </p>
                    </motion.div>
                  ))}

                  <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2">
                    {PERSONAL_INFO.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-white/[0.03] border border-white/10 p-2.5 text-center"
                      >
                        <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                          {item.label}
                        </div>
                        <div className="mt-1 text-[11px] font-semibold text-zinc-100">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          aria-label="Scroll to About section"
          className="mt-14 hidden sm:inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-cyan-300 transition-colors"
        >
          <span>scroll_down</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}