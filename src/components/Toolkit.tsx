import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, TrendingUp, Users } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { EditorialStar, SectionEyebrow } from './DecorativeElements';

const CategoryIcon: React.FC<{ icon: SkillCategory['icon'] }> = ({ icon }) => {
  switch (icon) {
    case 'palette':
      return <Palette className="h-4.5 w-4.5" />;
    case 'users':
      return <Users className="h-4.5 w-4.5" />;
    case 'trendingUp':
      return <TrendingUp className="h-4.5 w-4.5" />;
  }
};

export const Toolkit: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'all' | string>('all');

  const visibleCategories =
    selectedTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedTab);

  return (
    <section
      id="toolkit"
      className="relative overflow-x-clip bg-[#FFF9F4] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <SectionEyebrow centered>My Toolkit</SectionEyebrow>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="mt-4 font-display text-[2.15rem] font-normal leading-[1.14] tracking-[-0.02em] text-[#30252B] sm:text-[2.7rem]"
          >
            Tools, craft &amp;{' '}
            <span className="italic text-[#8F435D]">capabilities.</span>
          </motion.h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#594750]">
            A focused toolkit built around visual clarity, thoughtful communication, and
            discoverable online presence.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#D9AEB9]/50 bg-white/85 p-1.5 shadow-editorial"
          >
            {[
              { id: 'all', label: 'All Skills' },
              ...SKILL_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.title })),
            ].map((tab) => {
              const active = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`relative rounded-full px-4.5 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    active ? 'text-white' : 'text-[#594750] hover:text-[#30252B]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="toolkit-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#8F435D]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Cards Grid */}
        <div
          className={`mt-12 grid gap-6 ${
            visibleCategories.length === 1
              ? 'mx-auto max-w-3xl grid-cols-1'
              : 'md:grid-cols-3'
          }`}
        >
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col rounded-[2rem] border border-[#D9AEB9]/50 bg-white p-7 shadow-editorial"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8E9EB] text-[#8F435D]">
                  <CategoryIcon icon={cat.icon} />
                </span>
                <span className="font-serif-editorial text-xl italic text-[#D9AEB9]">
                  {cat.number}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[1.35rem] font-medium text-[#30252B]">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#7C6872]">
                {cat.subtitle}
              </p>

              <ul className="mt-6 space-y-2.5">
                {cat.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="group rounded-2xl border border-[#D9AEB9]/30 bg-[#FFF9F4] px-4 py-3 transition-all duration-250 hover:border-[#8F435D]/40 hover:bg-[#F8E9EB]/70"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[13.5px] font-semibold text-[#30252B]">
                        {skill.name}
                      </span>
                      <EditorialStar className="h-2.5 w-2.5 text-[#D9AEB9] transition-colors group-hover:text-[#8F435D]" />
                    </div>
                    <p className="mt-1 text-[12px] leading-snug text-[#66555E]">
                      {skill.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
