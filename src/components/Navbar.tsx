import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { EditorialStar } from './DecorativeElements';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isScrolled ? 'px-3 pt-2.5 sm:px-6' : 'px-3 pt-4 sm:px-8 sm:pt-5'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`relative mx-auto flex max-w-6xl items-center justify-between overflow-hidden rounded-full border transition-all duration-500 ${
            isScrolled
              ? 'border-[#D9AEB9]/55 bg-[#FFF9F4]/88 px-4 py-2 shadow-editorial backdrop-blur-xl sm:px-6'
              : 'border-[#D9AEB9]/35 bg-[#FFF9F4]/72 px-5 py-3 shadow-[0_12px_32px_-20px_rgba(48,37,43,0.18)] backdrop-blur-md sm:px-7'
          }`}
        >
          {/* Delicate scroll progress hairline */}
          <motion.div
            style={{ scaleX }}
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#D9AEB9] via-[#8F435D] to-[#D9AEB9]"
          />

          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-3 text-[#30252B]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8E9EB] font-display text-[15px] font-medium italic text-[#8F435D] ring-1 ring-[#D9AEB9]/60 transition-transform duration-300 group-hover:rotate-6">
              {SITE_CONFIG.monogram}
            </span>
            <span className="font-display text-xl font-medium tracking-[-0.02em] sm:text-[1.45rem]">
              Sehaj <span className="italic text-[#8F435D]">Kaur</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative px-3.5 py-2 text-[13px] font-medium tracking-[0.02em] transition-colors duration-300 ${
                      isActive ? 'text-[#8F435D]' : 'text-[#594750] hover:text-[#30252B]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] rounded-full bg-[#8F435D]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Persistent CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="group hidden items-center gap-1.5 rounded-full bg-[#8F435D] px-4.5 py-2 text-[13px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(143,67,93,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#74344B] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D9AEB9]/60 bg-white/80 text-[#30252B] transition-colors hover:bg-[#F8E9EB] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F8E9EB]/98 px-7 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            {/* Subtle decorative star */}
            <EditorialStar className="pointer-events-none absolute right-8 top-24 h-8 w-8 text-[#D9AEB9]/60" />
            <EditorialStar className="pointer-events-none absolute bottom-28 left-8 h-5 w-5 text-[#8F435D]/20" />

            <div className="flex flex-col gap-2">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F435D]">
                Navigation
              </p>
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`group flex items-baseline justify-between border-b border-[#D9AEB9]/45 py-3.5 ${
                      isActive ? 'text-[#8F435D]' : 'text-[#30252B]'
                    }`}
                  >
                    <span className="font-display text-3xl font-normal italic tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2">
                      {item.label}
                    </span>
                    <span className="text-xs font-medium tracking-[0.16em] text-[#8F435D]/70">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="space-y-4"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#8F435D] py-3.5 text-sm font-medium text-white shadow-editorial transition-colors hover:bg-[#74344B]"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center text-xs text-[#66555E]">
                {SITE_CONFIG.location} · {SITE_CONFIG.availability}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
