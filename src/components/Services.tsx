import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Palette,
  Share2,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';
import { EditorialStar, SectionEyebrow } from './DecorativeElements';

interface ServicesProps {
  onDiscussService: (serviceTitle: string) => void;
}

const ServiceIcon: React.FC<{ icon: ServiceItem['icon'] }> = ({ icon }) => {
  switch (icon) {
    case 'share2':
      return <Share2 className="h-5 w-5" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" />;
    case 'palette':
      return <Palette className="h-5 w-5" />;
    case 'userCheck':
      return <UserCheck className="h-5 w-5" />;
    case 'compass':
      return <Compass className="h-5 w-5" />;
    case 'shieldCheck':
      return <ShieldCheck className="h-5 w-5" />;
  }
};

export const Services: React.FC<ServicesProps> = ({ onDiscussService }) => {
  const [expandedId, setExpandedId] = useState<string | null>('social-media-management');

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      className="relative overflow-x-clip bg-gradient-to-b from-[#F8E9EB]/55 via-[#F8E9EB]/80 to-[#FFF9F4] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 opacity-50"
      />
      <EditorialStar className="pointer-events-none absolute left-8 top-16 h-6 w-6 text-[#D9AEB9]" />
      <EditorialStar className="pointer-events-none absolute bottom-24 right-10 h-8 w-8 text-[#8F435D]/20" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>Services</SectionEyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-[2.2rem] font-normal leading-[1.12] tracking-[-0.02em] text-[#30252B] sm:text-[2.85rem]"
            >
              What I can bring to your{' '}
              <span className="italic text-[#8F435D]">brand.</span>
            </motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#594750]">
            Select any service below to explore deliverables, who it&apos;s crafted for,
            and start a conversation tailored to your goals.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const isExpanded = expandedId === service.id;
            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
                className={`group flex flex-col rounded-[1.85rem] border bg-gradient-to-br p-6 transition-all duration-300 sm:p-7 ${
                  service.accentBg
                } ${
                  isExpanded
                    ? 'border-[#8F435D]/50 shadow-editorial-hover md:col-span-1'
                    : 'border-[#D9AEB9]/55 shadow-editorial hover:-translate-y-1.5 hover:border-[#8F435D]/40 hover:shadow-editorial-hover'
                }`}
              >
                {/* Top row: Icon & Number */}
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
                      isExpanded
                        ? 'border-[#8F435D] bg-[#8F435D] text-white'
                        : 'border-[#D9AEB9]/60 bg-white text-[#8F435D] group-hover:bg-[#8F435D] group-hover:text-white'
                    }`}
                  >
                    <ServiceIcon icon={service.icon} />
                  </span>
                  <span className="font-serif-editorial text-2xl italic leading-none text-[#8F435D]/45">
                    {service.number}
                  </span>
                </div>

                {/* Title & Tagline */}
                <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                  Service {service.number}
                </p>
                <h3 className="mt-1.5 font-display text-[1.35rem] font-medium leading-snug text-[#30252B]">
                  {service.title}
                </h3>
                <p className="mt-1 font-serif-editorial text-[15.5px] italic text-[#8F435D]">
                  {service.tagline}
                </p>

                <p className="mt-3 text-[14px] leading-[1.7] text-[#594750]">
                  {service.shortDescription}
                </p>

                {/* Always-visible quick preview pill list when collapsed */}
                {!isExpanded && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#594750] ring-1 ring-[#D9AEB9]/40"
                      >
                        {item.length > 28 ? `${item.slice(0, 26)}…` : item}
                      </span>
                    ))}
                    {service.deliverables.length > 3 && (
                      <span className="rounded-full bg-[#F8E9EB] px-2.5 py-1 text-[11px] font-medium text-[#8F435D]">
                        +{service.deliverables.length - 3} more
                      </span>
                    )}
                  </div>
                )}

                {/* Expandable Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 space-y-4 border-t border-[#D9AEB9]/55 pt-4">
                        <p className="text-[13.5px] leading-relaxed text-[#594750]">
                          {service.expandedIntro}
                        </p>

                        <div>
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                            What&apos;s Included
                          </p>
                          <ul className="mt-2.5 space-y-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[13.5px] text-[#30252B]"
                              >
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F8E9EB] text-[#8F435D] ring-1 ring-[#D9AEB9]/50">
                                  <Check className="h-2.5 w-2.5" />
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p className="rounded-2xl bg-white/85 px-3.5 py-2.5 text-[12.5px] text-[#594750] ring-1 ring-[#D9AEB9]/40">
                          <span className="font-semibold text-[#30252B]">Ideal for:</span>{' '}
                          {service.idealFor}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="mt-auto flex items-center justify-between gap-2 pt-6">
                  <button
                    type="button"
                    onClick={() => toggle(service.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8F435D] transition-colors hover:text-[#30252B]"
                  >
                    <span>{isExpanded ? 'Show Less' : 'Explore Service'}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDiscussService(service.title)}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-[#30252B] ring-1 ring-[#D9AEB9]/60 transition-all duration-300 hover:bg-[#8F435D] hover:text-white hover:ring-[#8F435D]"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
