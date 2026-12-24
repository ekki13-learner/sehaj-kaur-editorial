import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { MARQUEE_DISCIPLINES, SITE_CONFIG } from '../data/portfolioData';
import {
  DelicateBlossom,
  EditorialStamp,
  EditorialStar,
  FloralSprig,
} from './DecorativeElements';

export const Hero: React.FC = () => {
  const [imgSrc, setImgSrc] = useState(SITE_CONFIG.heroPortraitSrc);
  const [portraitMode, setPortraitMode] = useState<'editorial' | 'full'>('editorial');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FFF9F4] via-[#FBF1EE]/75 to-[#FFF9F4] pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Ambient blush & dusty rose glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#F8E9EB] opacity-80 blur-3xl sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full bg-[#D9AEB9]/35 blur-3xl sm:h-[460px] sm:w-[460px]"
      />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 sm:px-8 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Editorial Typography */}
          <div className="relative z-10 order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-[#D9AEB9]/60 bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F435D] shadow-[0_6px_20px_-14px_rgba(143,67,93,0.4)] backdrop-blur-sm"
            >
              <EditorialStar className="h-3 w-3 text-[#8F435D]" />
              <span>Hello, I&apos;m</span>
            </motion.div>

            {/* Prominent Editorial Name Display */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.03em] text-[#30252B] sm:text-[3.85rem] lg:text-[4.45rem]"
            >
              Sehaj <span className="italic text-[#8F435D]">Kaur</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-[2rem] font-normal leading-[1.12] tracking-[-0.02em] text-[#30252B] sm:text-[2.65rem] lg:text-[3rem]"
            >
              Creating{' '}
              <span className="italic text-[#8F435D]">digital</span> identities
              <br className="hidden sm:inline" /> that leave an{' '}
              <span className="relative inline-block italic text-[#8F435D]">
                impression.
                {/* Delicate hand-drawn underline accent */}
                <svg
                  viewBox="0 0 280 18"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full text-[#D9AEB9]"
                >
                  <path
                    d="M3 12C58 4 176 2 276 11"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-7 max-w-xl text-[15.5px] leading-[1.78] text-[#594750] sm:text-[17px] lg:mx-0"
            >
              I help brands and professionals transform their ideas, expertise and
              reputation into a consistent and compelling digital presence.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start"
            >
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8F435D] px-7 py-3.5 text-sm font-medium text-white shadow-[0_14px_30px_-14px_rgba(143,67,93,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#74344B] hover:shadow-[0_18px_36px_-14px_rgba(143,67,93,0.85)] sm:w-auto"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('portfolio')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D9AEB9] bg-white/85 px-7 py-3.5 text-sm font-medium text-[#30252B] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8F435D]/60 hover:bg-[#F8E9EB]/80 sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#8F435D] transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </motion.div>

            {/* Subtle Role Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.44 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[#D9AEB9]/45 pt-6 text-[12px] font-medium tracking-[0.04em] text-[#7C6872] lg:justify-start"
            >
              <span>Social Media Management</span>
              <EditorialStar className="h-2.5 w-2.5 text-[#D9AEB9]" />
              <span>Content Creation</span>
              <EditorialStar className="h-2.5 w-2.5 text-[#D9AEB9]" />
              <span>Brand Presence Strategy</span>
            </motion.div>
          </div>

          {/* RIGHT: Exact Uploaded Portrait in Compact Organic Editorial Arch Frame */}
          <div className="relative order-1 mx-auto w-full max-w-[270px] sm:max-w-[300px] lg:order-2 lg:col-span-5 lg:max-w-[325px]">
            {/* Soft layered blush backdrop shape */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="portrait-arch absolute -inset-3 -rotate-2 bg-gradient-to-br from-[#F8E9EB] via-[#ECCFD6]/75 to-[#FAF1EA] shadow-blush-glow sm:-inset-4"
            />
            {/* Delicate offset hairline arch */}
            <div
              aria-hidden="true"
              className="portrait-arch pointer-events-none absolute -bottom-3 -left-3 right-3 top-3 border border-[#8F435D]/20"
            />

            {/* Delicate floral sprig peeking top-right */}
            <FloralSprig className="pointer-events-none absolute -right-8 -top-9 z-0 h-24 w-24 text-[#8F435D]/40 sm:-right-11 sm:-top-11 sm:h-28 sm:w-28" />

            {/* Floating handwritten editorial note */}
            <motion.div
              initial={{ opacity: 0, y: -10, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -5 }}
              transition={{ duration: 0.85, delay: 0.55 }}
              className="animate-gentle-float-delayed absolute -left-3 top-10 z-20 hidden rounded-2xl border border-[#D9AEB9]/55 bg-[#FFF9F4]/95 px-3.5 py-2 shadow-editorial backdrop-blur-sm sm:block lg:-left-10"
            >
              <span className="font-script text-[1.3rem] leading-none text-[#8F435D]">
                curated with care ✦
              </span>
            </motion.div>

            {/* Rotating subtle editorial seal top-right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="absolute -right-4 top-12 z-20 hidden h-20 w-20 items-center justify-center rounded-full border border-[#D9AEB9]/55 bg-[#FFF9F4]/92 text-[#8F435D] shadow-editorial backdrop-blur-sm sm:flex lg:-right-7"
            >
              <EditorialStamp className="animate-slow-spin h-[72px] w-[72px] text-[#8F435D]/80" />
              <DelicateBlossom className="absolute h-6 w-6 text-[#8F435D]" />
            </motion.div>

            {/* Main Portrait Arch Frame — EXACT uploaded photograph */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="portrait-arch relative z-10 overflow-hidden border-[5px] border-white bg-[#F8E9EB] shadow-editorial-hover"
            >
              <div className="relative aspect-[4/4.7] w-full overflow-hidden bg-[#EFE6E3]">
                <img
                  src={imgSrc}
                  alt={SITE_CONFIG.heroPortraitAlt}
                  onError={() => {
                    if (imgSrc !== SITE_CONFIG.heroPortraitFallback) {
                      setImgSrc(SITE_CONFIG.heroPortraitFallback);
                    }
                  }}
                  className={`block h-full w-full object-cover transition-transform duration-500 ease-out ${
                    portraitMode === 'editorial'
                      ? 'origin-[56%_48%] scale-[1.52] object-center'
                      : 'origin-center scale-100 object-center'
                  }`}
                />
                {/* Very subtle warm vignette at bottom for floating badge harmony */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#30252B]/32 via-transparent to-transparent"
                />

                {/* Subtle frame-mode toggle pill — placed safely inside bottom-right corner */}
                <button
                  type="button"
                  onClick={() =>
                    setPortraitMode((m) => (m === 'editorial' ? 'full' : 'editorial'))
                  }
                  title={
                    portraitMode === 'editorial'
                      ? 'Show full original photo'
                      : 'Zoom to portrait framing'
                  }
                  className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/55 bg-[#30252B]/60 px-3 py-1.5 text-[10.5px] font-medium tracking-[0.06em] text-white shadow-sm backdrop-blur-md transition-colors hover:bg-[#8F435D]"
                >
                  {portraitMode === 'editorial' ? (
                    <>
                      <Maximize2 className="h-3 w-3" />
                      <span>Full View</span>
                    </>
                  ) : (
                    <>
                      <Minimize2 className="h-3 w-3" />
                      <span>Close-up</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Floating Badge: Creative mind. Strategic thinking. */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.5 }}
              className="animate-gentle-float absolute -bottom-5 left-1/2 z-20 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl border border-[#D9AEB9]/60 bg-white/95 px-4 py-2.5 shadow-editorial backdrop-blur-md sm:-left-6 sm:translate-x-0"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8E9EB] text-[#8F435D]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="pr-1">
                <p className="font-display text-[13.5px] font-medium leading-tight text-[#30252B]">
                  Creative mind.
                </p>
                <p className="font-serif-editorial text-[14.5px] italic leading-tight text-[#8F435D]">
                  Strategic thinking.
                </p>
              </div>
            </motion.div>

            {/* Subtle sparkle accent bottom-right */}
            <EditorialStar className="pointer-events-none absolute -bottom-2 -right-5 z-20 h-6 w-6 text-[#8F435D]/55" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-16 flex justify-center lg:mt-20"
        >
          <button
            type="button"
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-[#7C6872] transition-colors hover:text-[#8F435D]"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em]">
              Scroll to explore
            </span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-5 items-start justify-center rounded-full border border-[#D9AEB9] p-1"
            >
              <span className="h-1.5 w-1 rounded-full bg-[#8F435D]" />
            </motion.span>
          </button>
        </motion.div>
      </div>

      {/* Editorial Blush Marquee Ribbon */}
      <div className="relative overflow-hidden border-y border-[#D9AEB9]/45 bg-[#F8E9EB]/70 py-3.5">
        <div className="animate-editorial-marquee flex items-center gap-8 pr-8">
          {[...MARQUEE_DISCIPLINES, ...MARQUEE_DISCIPLINES].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-8 whitespace-nowrap"
            >
              <span className="font-serif-editorial text-[19px] italic tracking-[0.02em] text-[#30252B]/85">
                {item}
              </span>
              <EditorialStar className="h-3 w-3 text-[#8F435D]/55" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
