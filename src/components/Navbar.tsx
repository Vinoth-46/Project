'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const desktopLinks = [
  { name: 'About', href: '#about' },
  { name: '2026 Rules', href: '#tn-rules-2026' },
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

const mobileLinks = [
  { name: 'Home', href: '#home' },
  ...desktopLinks,
];

const observedIds = ['home', 'about', 'tn-rules-2026', 'services', 'pricing', 'contact'];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const isNavigatingRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const scrollEndTimerRef = useRef<number | null>(null);
  const maxNavTimerRef = useRef<number | null>(null);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollable = Math.max(1, documentHeight - windowHeight);
      const delta = scrollY - lastScrollYRef.current;

      setIsScrolled(scrollY > 48);
      setScrollProgress(Math.min(1, scrollY / scrollable));

      // Auto-hide on scroll down, auto-show on scroll up or near top
      if (isNavigatingRef.current || scrollY < 90) {
        setIsHidden(false);
      } else if (delta > 8) {
        setIsHidden(true);
        setIsMobileMenuOpen(false);
      } else if (delta < -6) {
        setIsHidden(false);
      }

      lastScrollYRef.current = scrollY;

      // Keep active section locked until programmatic smooth scroll actually finishes
      if (isNavigatingRef.current) {
        if (scrollEndTimerRef.current !== null) {
          window.clearTimeout(scrollEndTimerRef.current);
        }
        scrollEndTimerRef.current = window.setTimeout(() => {
          isNavigatingRef.current = false;
        }, 160);
      } else if (scrollY + windowHeight >= documentHeight - 40) {
        setActiveSection('contact');
      }
    };

    const handleScrollEnd = () => {
      if (isNavigatingRef.current) {
        if (scrollEndTimerRef.current !== null) {
          window.clearTimeout(scrollEndTimerRef.current);
        }
        isNavigatingRef.current = false;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scrollend', handleScrollEnd);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isNavigatingRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) setActiveSection(id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-28% 0px -45% 0px',
        threshold: 0,
      }
    );

    observedIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
      if (maxNavTimerRef.current !== null) {
        window.clearTimeout(maxNavTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      isNavigatingRef.current = true;
      setIsHidden(false);
      setActiveSection(id);

      const top = element.getBoundingClientRect().top + window.scrollY - 84;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });

      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
      if (maxNavTimerRef.current !== null) {
        window.clearTimeout(maxNavTimerRef.current);
      }

      scrollEndTimerRef.current = window.setTimeout(() => {
        isNavigatingRef.current = false;
      }, prefersReduced ? 60 : 250);
      maxNavTimerRef.current = window.setTimeout(() => {
        isNavigatingRef.current = false;
      }, 2000);
    }
    setIsMobileMenuOpen(false);
  }, []);

  const openQuote = () => {
    const text = 'I want to get the quote for my plan';
    window.open(`https://wa.me/918344051846?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      {/* GPU-composited Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[600] bg-brand-accent origin-left transition-transform duration-75 ease-out pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* ── Desktop: Floating Glass Pill Nav (auto-hides on scroll down, returns on scroll up) ── */}
      <div
        className="hidden md:flex fixed left-0 right-0 justify-center z-[500] px-4 pointer-events-none transition-all duration-300 ease-out"
        style={{
          top: isScrolled ? 14 : 20,
          transform: isHidden ? 'translateY(-115%)' : 'translateY(0)',
          opacity: isHidden ? 0 : 1,
        }}
      >
        <LayoutGroup id="desktop-navbar">
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto flex items-center gap-1.5 rounded-full transition-all duration-300 ease-out"
            style={{
              background: isScrolled ? 'rgba(2, 6, 23, 0.92)' : 'rgba(2, 6, 23, 0.60)',
              boxShadow: isScrolled
                ? '0 12px 36px rgba(0,0,0,0.52), 0 0 0 1px rgba(250,204,21,0.24), inset 0 1px 0 rgba(255,255,255,0.08)'
                : '0 8px 28px rgba(0,0,0,0.30), 0 0 0 1px rgba(255,255,255,0.12), inset 0 1px 0 rgba(255,255,255,0.06)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              padding: isScrolled ? '7px 10px' : '8px 12px',
            }}
          >
            {/* Brand Mark (Home) */}
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="flex items-center gap-2.5 pl-2 pr-4 mr-1 border-r border-white/10 shrink-0"
              style={{ isolation: 'isolate' }}
              title="Kitchaa's Enterprise - Home"
            >
              <img
                src="/loading-logo.webp"
                alt=""
                aria-hidden="true"
                width="40"
                height="40"
                className="h-10 w-auto object-contain flex-shrink-0"
                style={{
                  mixBlendMode: 'screen',
                  filter: 'brightness(1.2) contrast(1.1) drop-shadow(0 0 8px rgba(250,204,21,0.2))',
                }}
              />
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-outfit font-black text-brand-text tracking-[0.14em] uppercase">
                  KITCHAA&apos;S{' '}
                </span>
                <span className="text-[10px] text-brand-accent font-jakarta font-bold tracking-[0.22em] uppercase mt-0.5">
                  Enterprise
                </span>
              </div>
              <span className="sr-only"> - Home</span>
            </motion.a>

            {/* Sliding Pill Links */}
            <div className="flex items-center gap-0.5">
              {desktopLinks.map((link) => {
                const targetId = link.href.replace('#', '');
                const isActive = activeSection === targetId;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className={`relative px-4 py-2 text-[12px] font-bold tracking-[0.06em] uppercase rounded-full select-none whitespace-nowrap transition-colors duration-200 font-jakarta ${
                      isActive
                        ? 'text-brand-primary'
                        : 'text-white/80 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-brand-accent shadow-[0_2px_14px_rgba(250,204,21,0.35)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </div>

            {/* CTA */}
            <motion.button
              type="button"
              onClick={openQuote}
              className="ml-1.5 flex items-center gap-1.5 bg-brand-accent text-brand-primary text-[12px] font-extrabold uppercase tracking-[0.08em] rounded-full px-5 py-2.5 font-jakarta whitespace-nowrap shrink-0 shadow-[0_2px_14px_rgba(250,204,21,0.28)]"
              whileHover={{ scale: 1.04, backgroundColor: '#F59E0B' }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.16 }}
            >
              <Phone size={14} aria-hidden="true" />
              Get Quote
            </motion.button>
          </nav>
        </LayoutGroup>
      </div>

      {/* ── Mobile: Edge-to-Edge Slim Bar (auto-hides on scroll down, returns on scroll up) ── */}
      <header
        className="md:hidden fixed top-0 left-0 right-0 z-[500] transition-all duration-300 ease-out"
        style={{
          background: isScrolled ? 'rgba(2, 6, 23, 0.96)' : 'rgba(2, 6, 23, 0.65)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          transform: isHidden && !isMobileMenuOpen ? 'translateY(-100%)' : 'translateY(0)',
          opacity: isHidden && !isMobileMenuOpen ? 0 : 1,
        }}
      >
        <div className="flex items-center justify-between px-5 py-3.5">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="flex items-center gap-2.5"
            title="Kitchaa's Enterprise - Home"
          >
            <img
              src="/loading-logo.webp"
              alt=""
              aria-hidden="true"
              width="40"
              height="40"
              className="h-10 w-auto object-contain"
              style={{
                mixBlendMode: 'screen',
                filter: 'brightness(1.2) contrast(1.1)',
              }}
            />
            <div className="flex flex-col leading-none">
              <span className="text-base font-outfit font-bold text-brand-text tracking-wider">KITCHAA&apos;S </span>
              <span className="text-[10px] text-brand-accent tracking-[0.2em] uppercase font-jakarta mt-0.5">
                Enterprise
              </span>
            </div>
            <span className="sr-only"> - Home</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((p) => !p)}
            className="p-2 text-brand-text rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isMobileMenuOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="px-4 pb-5 pt-2 flex flex-col gap-1 border-t border-white/5">
                {mobileLinks.map((link, i) => {
                  const isActive = activeSection === link.href.replace('#', '');
                  return (
                    <motion.button
                      key={link.name}
                      type="button"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.035, duration: 0.22 }}
                      onClick={() => scrollToSection(link.href)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold tracking-wide text-left transition-colors font-jakarta ${
                        isActive
                          ? 'bg-brand-accent text-brand-primary'
                          : 'text-brand-text/75 hover:bg-white/5 hover:text-brand-text'
                      }`}
                    >
                      <span>{link.name}</span>
                    </motion.button>
                  );
                })}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: mobileLinks.length * 0.035 }}
                  onClick={openQuote}
                  className="mt-2 flex items-center justify-center gap-2 bg-brand-accent text-brand-primary font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl font-jakarta"
                >
                  <Phone size={14} aria-hidden="true" />
                  Get an Expert Quote
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
