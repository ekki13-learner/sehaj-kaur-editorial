import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolioData';
import { EditorialStar, SectionEyebrow } from './DecorativeElements';

interface PortfolioProps {
  onStartSimilarProject: (projectTitle: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onStartSimilarProject }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  return (
    <section
      id="portfolio"
      className="relative overflow-x-clip bg-[#FFF9F4] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-[#F8E9EB]/75 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>Portfolio</SectionEyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="mt-4 font-display text-[2.2rem] font-normal leading-[1.12] tracking-[-0.02em] text-[#30252B] sm:text-[2.85rem]"
            >
              Curated creative{' '}
              <span className="italic text-[#8F435D]">concepts.</span>
            </motion.h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#594750]">
              Editorial concept pieces demonstrating visual direction, content
              structure, and brand consistency across platforms. Each piece is clearly
              marked as a concept showcase.
            </p>
          </div>
          <span className="font-script text-2xl text-[#8F435D]">
            click any piece to inspect ✦
          </span>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 text-[12.5px] font-medium transition-all duration-300 ${
                  active
                    ? 'bg-[#8F435D] text-white shadow-[0_10px_22px_-12px_rgba(143,67,93,0.75)]'
                    : 'border border-[#D9AEB9]/55 bg-white text-[#594750] hover:border-[#8F435D]/50 hover:bg-[#F8E9EB]/70 hover:text-[#30252B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Gallery Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.button
                key={project.id}
                layout
                type="button"
                onClick={() => setSelectedProject(project)}
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={`group flex flex-col overflow-hidden rounded-[2rem] border border-[#D9AEB9]/50 bg-white text-left shadow-editorial transition-all duration-500 hover:-translate-y-1.5 hover:border-[#8F435D]/45 hover:shadow-editorial-hover ${
                  project.aspect === 'wide' && activeCategory === 'All'
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#F8E9EB] ${
                    project.aspect === 'wide' && activeCategory === 'All'
                      ? 'aspect-[16/10] md:aspect-[16/9]'
                      : project.aspect === 'portrait'
                      ? 'aspect-[4/5]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle gradient overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#30252B]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Transparent Concept Label */}
                  <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-[#FFF9F4]/90 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8F435D] backdrop-blur-md">
                    {project.badge}
                  </span>

                  {/* Hover Action Pill */}
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-medium text-[#30252B] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span>View Concept</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8F435D]" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F435D]">
                    <EditorialStar className="h-2.5 w-2.5 text-[#D9AEB9]" />
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-[1.35rem] font-medium text-[#30252B] transition-colors group-hover:text-[#8F435D]">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#594750]">
                    {project.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-[#FAF1EA] px-2.5 py-1 text-[11px] font-medium text-[#594750]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#30252B]/45 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[#D9AEB9]/60 bg-[#FFF9F4] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="sticky right-4 top-4 z-20 float-right m-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#30252B] shadow-md transition-colors hover:bg-[#8F435D] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid md:grid-cols-12">
                <div className="bg-[#F8E9EB] md:col-span-6">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="h-full max-h-[420px] w-full object-cover md:max-h-none"
                  />
                </div>

                <div className="flex flex-col p-7 md:col-span-6 md:p-9">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#F8E9EB] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#8F435D]">
                      {selectedProject.badge}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7C6872]">
                      {selectedProject.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-normal leading-tight text-[#30252B]">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#594750]">
                    {selectedProject.summary}
                  </p>

                  <div className="mt-6 space-y-4 border-t border-[#D9AEB9]/45 pt-5">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                        The Brief
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#594750]">
                        {selectedProject.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                        Creative Direction
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#594750]">
                        {selectedProject.approach}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-[#D9AEB9]/40">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8F435D]">
                      Key Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {selectedProject.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] text-[#30252B]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F435D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-[#F8E9EB] px-3 py-1 text-[11px] font-medium text-[#8F435D]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      onStartSimilarProject(`Concept Inquiry: ${title}`);
                    }}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8F435D] py-3.5 text-sm font-medium text-white shadow-editorial transition-colors hover:bg-[#74344B]"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
