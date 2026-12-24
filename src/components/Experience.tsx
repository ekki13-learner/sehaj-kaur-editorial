import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';
import { EditorialStar, SectionEyebrow } from './DecorativeElements';

export const Experience: React.FC = () => {
  const [openExpId, setOpenExpId] = useState<string>('chamberly');

  return (
    <section
      id="experience"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FAF1EA] via-[#F8E9EB]/45 to-[#FFF9F4] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>Experience</SectionEyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="mt-4 font-display text-[2.2rem] font-normal leading-[1.12] tracking-[-0.02em] text-[#30252B] sm:text-[2.75rem]"
            >
              Where strategy met{' '}
              <span className="italic text-[#8F435D]">real-world work.</span>
            </motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#594750]">
            Multidisciplinary digital-presence delivery paired with over two years of
            audience-focused communication.
          </p>
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="relative mt-14 space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-[#D9AEB9] before:via-[#8F435D]/40 before:to-[#D9AEB9] sm:before:block md:before:left-6">
          {EXPERIENCE.map((item, idx) => {
            const isOpen = openExpId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative sm:pl-16 md:pl-20"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 top-8 hidden h-5 w-5 items-center justify-center rounded-full border-2 transition-colors sm:flex md:left-3.5 ${
                    isOpen
                      ? 'border-[#8F435D] bg-[#8F435D]'
                      : 'border-[#D9AEB9] bg-[#FFF9F4]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <article className="overflow-hidden rounded-[2rem] border border-[#D9AEB9]/55 bg-white p-6 shadow-editorial transition-all duration-300 hover:border-[#8F435D]/40 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8E9EB] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8F435D]">
                        <Briefcase className="h-3 w-3" />
                        {item.tag}
                      </span>

                      <h3 className="mt-4 font-display text-[1.7rem] font-medium leading-tight text-[#30252B] sm:text-[1.95rem]">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-serif-editorial text-[1.35rem] italic text-[#8F435D]">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 text-[13px] text-[#66555E] lg:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF1EA] px-3.5 py-1.5 font-medium text-[#30252B]">
                        <Calendar className="h-3.5 w-3.5 text-[#8F435D]" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-1 text-[12.5px]">
                        <MapPin className="h-3.5 w-3.5 text-[#D9AEB9]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 max-w-3xl text-[15px] leading-[1.78] text-[#594750]">
                    {item.summary}
                  </p>

                  {/* Highlight Chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D9AEB9]/50 bg-[#FFF9F4] px-3.5 py-1.5 text-[12px] font-medium text-[#30252B]"
                      >
                        <EditorialStar className="h-2.5 w-2.5 text-[#8F435D]" />
                        {chip}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Key Contributions */}
                  <div className="mt-6 border-t border-[#D9AEB9]/40 pt-4">
                    <button
                      type="button"
                      onClick={() => setOpenExpId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8F435D] transition-colors hover:text-[#30252B]"
                    >
                      <span>{isOpen ? 'Hide Responsibilities' : 'View Key Responsibilities'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35 }}
                          className="mt-4 grid gap-2.5 overflow-hidden sm:grid-cols-2"
                        >
                          {item.responsibilities.map((resp) => (
                            <li
                              key={resp}
                              className="flex items-start gap-2.5 rounded-2xl bg-[#FFF9F4] p-3.5 text-[13.5px] leading-relaxed text-[#594750] ring-1 ring-[#D9AEB9]/35"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8F435D]" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        {/* Education Mini Band */}
        <div className="mt-16 rounded-[2.25rem] border border-[#D9AEB9]/50 bg-white/90 p-7 shadow-editorial sm:p-9">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8E9EB] text-[#8F435D]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#8F435D]">
                  Education
                </p>
                <h3 className="font-display text-2xl font-normal text-[#30252B]">
                  Academic Foundation
                </h3>
              </div>
            </div>
            <span className="font-script text-2xl text-[#8F435D]">
              always learning ✦
            </span>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-[#D9AEB9]/40 bg-[#FFF9F4] p-5 transition-colors hover:border-[#8F435D]/40"
              >
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#8F435D]">
                  {edu.period}
                </p>
                <h4 className="mt-2 font-display text-xl font-medium text-[#30252B]">
                  {edu.degree}
                </h4>
                <p className="mt-0.5 font-serif-editorial text-lg italic text-[#594750]">
                  {edu.institution}
                </p>
                <p className="mt-2 text-[12.5px] text-[#7C6872]">{edu.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
