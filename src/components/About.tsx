import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Layers, Sparkles, X } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  APPROACH_CARDS,
  GET_TO_KNOW_ME,
} from '../data/portfolioData';
import {
  DelicateBlossom,
  EditorialStar,
  FloralSprig,
  SectionEyebrow,
} from './DecorativeElements';

const ApproachIcon = ({ icon }: { icon: 'sparkle' | 'heart' | 'layers' }) => {
  switch (icon) {
    case 'sparkle':
      return <Sparkles className="h-5 w-5" />;
    case 'heart':
      return <Heart className="h-5 w-5" />;
    case 'layers':
      return <Layers className="h-5 w-5" />;
  }
};

export const About: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-[#FFF9F4] py-20 sm:py-28 lg:py-32"
    >
      {/* Ambient blush wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 h-72 w-72 rounded-full bg-[#F8E9EB]/85 blur-3xl"
      />
      <FloralSprig className="pointer-events-none absolute right-2 top-10 h-28 w-28 -rotate-12 text-[#D9AEB9]/45 sm:right-10 sm:h-36 sm:w-36" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Editorial Heading + Decorative Scrapbook Mood Composition */}
          <div className="lg:col-span-5">
            <SectionEyebrow>About Me</SectionEyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-[2.2rem] font-normal leading-[1.14] tracking-[-0.02em] text-[#30252B] sm:text-[2.75rem]"
            >
              A little about the{' '}
              <span className="italic text-[#8F435D]">girl behind</span> the
              strategy.
            </motion.h2>

            {/* Scrapbook Editorial Note Stack */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="relative mt-10 max-w-md"
            >
              {/* Subtle blush back card */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[2rem] bg-[#F8E9EB] ring-1 ring-[#D9AEB9]/40"
              />
              {/* Main quote card */}
              <div className="relative rounded-[2rem] border border-[#D9AEB9]/55 bg-white p-7 shadow-editorial sm:p-8">
                {/* Tiny faux masking tape detail */}
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-10 h-6 w-20 -rotate-2 rounded-sm bg-[#F8E9EB]/90 ring-1 ring-[#D9AEB9]/45 backdrop-blur-sm"
                />

                <div className="flex items-center justify-between text-[#8F435D]">
                  <DelicateBlossom className="h-8 w-8 text-[#D9AEB9]" />
                  <span className="font-script text-xl text-[#8F435D]">
                    my philosophy
                  </span>
                </div>

                <blockquote className="mt-4 font-serif-editorial text-[1.45rem] italic leading-[1.45] text-[#30252B]">
                  &ldquo;A strong digital presence is not just about looking good.
                  It&apos;s about communicating the right message to the right
                  audience.&rdquo;
                </blockquote>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#F8E9EB] px-3 py-1 text-[11px] font-medium text-[#8F435D]">
                    Faridabad, India
                  </span>
                  <span className="rounded-full bg-[#FAF1EA] px-3 py-1 text-[11px] font-medium text-[#594750]">
                    2+ Years Teaching
                  </span>
                  <span className="rounded-full bg-[#FAF1EA] px-3 py-1 text-[11px] font-medium text-[#594750]">
                    Chamberly Alum
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Interactive "Get to know me" button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-9"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#8F435D]/35 bg-[#F8E9EB]/75 px-6 py-3 text-sm font-medium text-[#8F435D] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8F435D] hover:bg-[#8F435D] hover:text-white"
              >
                <EditorialStar className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90" />
                <span>Get to know me</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT: Editorial Narrative Reveal */}
          <div className="space-y-5 lg:col-span-7 lg:pt-12">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${
                  idx === 0
                    ? 'font-serif-editorial text-[1.45rem] leading-[1.58] text-[#30252B] sm:text-[1.6rem]'
                    : 'text-[15.5px] leading-[1.82] text-[#594750]'
                }`}
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Signature editorial line */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="flex items-center gap-4 pt-4"
            >
              <span className="h-px w-12 bg-[#D9AEB9]" />
              <span className="font-script text-3xl text-[#8F435D]">Sehaj Kaur</span>
            </motion.div>
          </div>
        </div>

        {/* MINI SECTION: What makes my approach different? */}
        <div className="mt-20 border-t border-[#D9AEB9]/45 pt-16 sm:mt-24 sm:pt-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow>My Approach</SectionEyebrow>
              <h3 className="mt-4 font-display text-[1.85rem] font-normal tracking-[-0.015em] text-[#30252B] sm:text-[2.25rem]">
                What makes my approach{' '}
                <span className="italic text-[#8F435D]">different?</span>
              </h3>
            </div>
            <p className="max-w-xs text-sm text-[#7C6872]">
              Click any pillar to see how it shapes the work I create for your brand.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {APPROACH_CARDS.map((card, idx) => {
              const isOpen = activeCardId === card.id;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveCardId(isOpen ? null : card.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className={`group flex h-full flex-col rounded-[1.75rem] border p-7 text-left transition-all duration-300 ${
                    isOpen
                      ? 'border-[#8F435D]/50 bg-[#F8E9EB]/85 shadow-editorial-hover'
                      : 'border-[#D9AEB9]/45 bg-white shadow-editorial hover:-translate-y-1 hover:border-[#8F435D]/40 hover:shadow-editorial-hover'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300 ${
                        isOpen
                          ? 'bg-[#8F435D] text-white'
                          : 'bg-[#F8E9EB] text-[#8F435D] group-hover:bg-[#8F435D] group-hover:text-white'
                      }`}
                    >
                      <ApproachIcon icon={card.icon} />
                    </span>
                    <span className="font-serif-editorial text-xl italic text-[#D9AEB9]">
                      {card.number}
                    </span>
                  </div>

                  <h4 className="mt-6 font-display text-xl font-medium text-[#30252B]">
                    {card.title}
                  </h4>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#594750]">
                    {card.description}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden border-t border-[#D9AEB9]/55 pt-3.5 mt-4 text-[13.5px] leading-relaxed text-[#594750]"
                      >
                        {card.expandedDetail}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8F435D]">
                    <span>{isOpen ? 'Show less' : 'Read more'}</span>
                    <EditorialStar className="h-2.5 w-2.5" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive "Get to know me" Modal */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#30252B]/40 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Get to know Sehaj Kaur"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border border-[#D9AEB9]/60 bg-[#FFF9F4] p-7 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F8E9EB] text-[#8F435D] transition-colors hover:bg-[#8F435D] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <SectionEyebrow>A Closer Look</SectionEyebrow>
              <h3 className="mt-3 font-display text-3xl font-normal text-[#30252B]">
                Working with <span className="italic text-[#8F435D]">Sehaj</span>
              </h3>

              <p className="mt-4 font-serif-editorial text-xl italic leading-relaxed text-[#594750]">
                &ldquo;{GET_TO_KNOW_ME.note}&rdquo;
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {GET_TO_KNOW_ME.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-[#D9AEB9]/45 bg-white p-4"
                  >
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#30252B]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-[#F8E9EB]/75 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                  What I Value in Collaboration
                </p>
                <ul className="mt-3 space-y-2.5">
                  {GET_TO_KNOW_ME.values.map((val) => (
                    <li
                      key={val}
                      className="flex items-start gap-2.5 text-sm text-[#30252B]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#8F435D] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
