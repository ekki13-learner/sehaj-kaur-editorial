import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { EditorialStar } from './DecorativeElements';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <footer className="relative overflow-hidden bg-[#30252B] text-[#FFF9F4]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8F435D]/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
          <div className="grid gap-10 border-b border-white/12 pb-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D9AEB9]">
                <EditorialStar className="h-3 w-3" />
                <span>{SITE_CONFIG.availability}</span>
              </p>
              <h2 className="mt-4 font-display text-[2.8rem] font-normal leading-none tracking-[-0.025em] text-[#FFF9F4] sm:text-[4rem]">
                Sehaj <span className="italic text-[#D9AEB9]">Kaur</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FFF9F4]/70">
                Social Media Manager, Content Creator &amp; Brand Presence Strategist
                crafting thoughtful digital identities from Faridabad, India.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-2.5 text-sm text-[#FFF9F4] transition-colors hover:border-[#D9AEB9] hover:bg-[#8F435D]"
              >
                <Mail className="h-4 w-4 text-[#D9AEB9]" />
                <span>Email Me</span>
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-2.5 text-sm text-[#FFF9F4] transition-colors hover:border-[#D9AEB9] hover:bg-[#8F435D]"
              >
                <Linkedin className="h-4 w-4 text-[#D9AEB9]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-6 pt-8 sm:flex-row">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-[#FFF9F4]/72">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="transition-colors hover:text-[#D9AEB9]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-[12px] text-[#FFF9F4]/50">
              &copy; {new Date().getFullYear()} Sehaj Kaur. Crafted with intention.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AEB9]/70 bg-white/95 text-[#8F435D] shadow-editorial backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#8F435D] hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
