import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/portfolioData';
import {
  DelicateBlossom,
  FloralSprig,
  SectionEyebrow,
} from './DecorativeElements';

interface ContactProps {
  preselectedTopic?: string;
}

export const Contact: React.FC<ContactProps> = ({ preselectedTopic }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (preselectedTopic) {
      setTopic(preselectedTopic);
      setSubmitted(false);
    }
  }, [preselectedTopic]);

  const copyValue = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Fallback ignored gracefully
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and a brief note about your project.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address so I can reply to you.');
      return;
    }

    if (SITE_CONFIG.formEndpoint) {
      try {
        const res = await fetch(SITE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, topic, message }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitted(true);
        return;
      } catch {
        setError('Could not submit directly right now — opening your email client instead.');
      }
    }

    const subject = encodeURIComponent(
      topic ? `Portfolio Inquiry — ${topic}` : `Portfolio Inquiry from ${name}`
    );
    const body = encodeURIComponent(
      `Hi Sehaj,\n\nName: ${name}\nEmail: ${email}\nInterest: ${topic || 'General Inquiry'}\n\n${message}\n`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FFF9F4] via-[#F8E9EB]/85 to-[#F1D9DD]/65 py-20 sm:py-28 lg:py-32"
    >
      <FloralSprig className="pointer-events-none absolute -left-8 bottom-12 h-36 w-36 rotate-12 text-[#8F435D]/20 sm:left-4" />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Editorial Stationery Invitation */}
          <div className="lg:col-span-5">
            <SectionEyebrow>Let&apos;s Connect</SectionEyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="mt-4 font-display text-[2.3rem] font-normal leading-[1.1] tracking-[-0.02em] text-[#30252B] sm:text-[3rem]"
            >
              Let&apos;s shape a presence worth{' '}
              <span className="italic text-[#8F435D]">remembering.</span>
            </motion.h2>
            <p className="mt-4 text-[15px] leading-[1.78] text-[#594750]">
              Whether you&apos;re building a personal brand, planning social content, or
              exploring a creative collaboration, I&apos;d love to hear what you&apos;re
              working toward.
            </p>

            {/* Direct Contact Cards */}
            <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D9AEB9]/55 bg-white/90 p-4 shadow-[0_10px_24px_-18px_rgba(48,37,43,0.2)]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex min-w-0 items-center gap-3.5 text-[#30252B] transition-colors hover:text-[#8F435D]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8E9EB] text-[#8F435D]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium">{SITE_CONFIG.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', SITE_CONFIG.email)}
                  aria-label="Copy email address"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF9F4] text-[#8F435D] ring-1 ring-[#D9AEB9]/50 transition-colors hover:bg-[#8F435D] hover:text-white"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D9AEB9]/55 bg-white/90 p-4 shadow-[0_10px_24px_-18px_rgba(48,37,43,0.2)]">
                <a
                  href={`tel:${SITE_CONFIG.phoneHref}`}
                  className="flex min-w-0 items-center gap-3.5 text-[#30252B] transition-colors hover:text-[#8F435D]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8E9EB] text-[#8F435D]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                      Phone
                    </p>
                    <p className="text-sm font-medium">{SITE_CONFIG.phoneDisplay}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('phone', SITE_CONFIG.phoneDisplay)}
                  aria-label="Copy phone number"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF9F4] text-[#8F435D] ring-1 ring-[#D9AEB9]/50 transition-colors hover:bg-[#8F435D] hover:text-white"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* LinkedIn */}
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#D9AEB9]/55 bg-white/90 p-4 shadow-[0_10px_24px_-18px_rgba(48,37,43,0.2)] transition-all hover:border-[#8F435D]/50 hover:bg-white"
              >
                <div className="flex min-w-0 items-center gap-3.5 text-[#30252B]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8E9EB] text-[#8F435D] transition-colors group-hover:bg-[#8F435D] group-hover:text-white">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium">
                      {SITE_CONFIG.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8F435D] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <div className="flex items-center gap-2.5 px-2 pt-2 text-[13px] text-[#66555E]">
                <MapPin className="h-4 w-4 text-[#8F435D]" />
                <span>{SITE_CONFIG.location} · Remote &amp; On-site</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative lg:col-span-7"
          >
            <div className="rounded-[2.25rem] border border-[#D9AEB9]/60 bg-white p-7 shadow-editorial-hover sm:p-10">
              <div className="flex items-center justify-between border-b border-[#D9AEB9]/40 pb-5">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#8F435D]">
                    Send a Note
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-normal text-[#30252B]">
                    Start a Conversation
                  </h3>
                </div>
                <DelicateBlossom className="h-9 w-9 text-[#D9AEB9]" />
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F8E9EB] text-[#8F435D]">
                    <Check className="h-6 w-6" />
                  </span>
                  <h4 className="mt-5 font-display text-2xl font-medium text-[#30252B]">
                    Thank you, <span className="italic text-[#8F435D]">{name}!</span>
                  </h4>
                  <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#594750]">
                    Your note is ready to send via your email app. If it didn&apos;t open
                    automatically, reach me anytime at{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-medium text-[#8F435D] underline underline-offset-4"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-full border border-[#D9AEB9] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F435D] transition-colors hover:bg-[#F8E9EB]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#594750]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full rounded-2xl border border-[#D9AEB9]/60 bg-[#FFF9F4] px-4 py-3 text-sm text-[#30252B] placeholder:text-[#A9959E] transition-colors focus:border-[#8F435D] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#594750]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border border-[#D9AEB9]/60 bg-[#FFF9F4] px-4 py-3 text-sm text-[#30252B] placeholder:text-[#A9959E] transition-colors focus:border-[#8F435D] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#594750]"
                    >
                      Service or Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-2xl border border-[#D9AEB9]/60 bg-[#FFF9F4] px-4 py-3 text-sm text-[#30252B] transition-colors focus:border-[#8F435D] focus:bg-white focus:outline-none"
                    >
                      <option value="">Select a topic (optional)</option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      {preselectedTopic &&
                        !SERVICES.some((s) => s.title === preselectedTopic) && (
                          <option value={preselectedTopic}>{preselectedTopic}</option>
                        )}
                      <option value="Full-time / Internship Role">
                        Full-time / Internship Opportunity
                      </option>
                      <option value="General Collaboration">
                        General Collaboration
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#594750]"
                    >
                      Tell me about your brand or idea
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a little about your goals, platforms, or timeline..."
                      className="w-full resize-none rounded-2xl border border-[#D9AEB9]/60 bg-[#FFF9F4] px-4 py-3 text-sm leading-relaxed text-[#30252B] placeholder:text-[#A9959E] transition-colors focus:border-[#8F435D] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#F8E9EB] px-4 py-2.5 text-xs font-medium text-[#8F435D]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8F435D] px-7 py-3.5 text-sm font-medium text-white shadow-[0_14px_30px_-14px_rgba(143,67,93,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#74344B]"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
