import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

const ICON_MAP = {
  Mail,
  Linkedin,
  Github,
};


const WHATSAPP_NUMBER = '918757109220';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const text = `Hi Bittu! My name is ${formData.name.trim()} (${formData.email.trim()}).\n\n${formData.message.trim()}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setErrors({});
    setSubmitted(true);
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[340px] w-[420px] rounded-full bg-cyan-500/[0.08] blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-14"
        >
          
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s build something together
          </h2>
          <p className="mt-3 text-zinc-400 max-w-xl text-sm sm:text-base">
            I&apos;m currently open to internships and full-stack / backend
            developer roles. Drop a message or reach out through any of the
            direct links below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Direct Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-5 space-y-4"
          >
            {SOCIAL_LINKS.map((link) => {
              const Icon = ICON_MAP[link.iconName] || Mail;
              const isEmail = link.id === 'email';
              return (
                <div
                  key={link.id}
                  className="group glass-panel rounded-2xl border border-white/10 hover:border-cyan-400/35 p-5 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-semibold text-white">
                            {link.label}
                          </span>
                          {link.isPlaceholder && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 border border-amber-400/25 text-amber-300">
                              Placeholder
                            </span>
                          )}
                        </div>
                        <a
                          href={link.href}
                          target={isEmail ? undefined : '_blank'}
                          rel={isEmail ? undefined : 'noreferrer'}
                          className="mt-0.5 block text-sm text-zinc-400 hover:text-cyan-300 transition-colors truncate"
                        >
                          {link.display}
                        </a>
                        {link.hint && (
                          <p className="mt-1 text-[11px] font-mono text-zinc-500">
                            {link.hint}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {isEmail && (
                        <button
                          type="button"
                          onClick={() => handleCopy(link.id, link.display)}
                          aria-label="Copy email address"
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors cursor-pointer"
                        >
                          {copiedId === link.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                      <a
                        href={link.href}
                        target={isEmail ? undefined : '_blank'}
                        rel={isEmail ? undefined : 'noreferrer'}
                        aria-label={`Open ${link.label}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="glass-panel rounded-2xl border border-white/10 p-5 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-400/20 text-emerald-300">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Based In
                </div>
                <div className="text-sm font-medium text-zinc-200">
                  {PERSONAL_INFO.location} · Remote &amp; On-site opportunities
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-7 glass-panel rounded-2xl border border-white/10 p-6 sm:p-8"
          >
            {submitted ? (
              <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center py-8">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 mb-5">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  Opening WhatsApp!
                </h3>
                <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-md">
                  Thanks, <span className="text-zinc-200">{formData.name}</span>.
                  Your message is ready to send on WhatsApp. Just hit send in
                  the opened chat!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="mt-6 px-5 py-2.5 rounded-xl text-sm font-medium text-cyan-200 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      placeholder="Alex Verma"
                      className="w-full rounded-xl bg-zinc-950/70 border border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition-all"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, email: e.target.value }));
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-zinc-950/70 border border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition-all"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData((p) => ({ ...p, message: e.target.value }));
                      if (errors.message) {
                        setErrors((p) => ({ ...p, message: '' }));
                      }
                    }}
                    placeholder="Hi Bittu, I'd love to discuss an internship or full-stack opportunity..."
                    className="w-full resize-none rounded-xl bg-zinc-950/70 border border-white/10 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none transition-all"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                  <span className="text-xs font-mono text-zinc-500">
                    Sends directly to my WhatsApp.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-zinc-950 bg-gradient-to-r from-cyan-300 to-indigo-300 hover:from-cyan-200 hover:to-indigo-200 transition-all shadow-[0_0_24px_rgba(34,211,238,0.22)] hover:shadow-[0_0_32px_rgba(34,211,238,0.38)] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send on WhatsApp
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}