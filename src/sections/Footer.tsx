'use client';

import { ArrowUp, Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: '2026 TN Rules', href: '#tn-rules-2026' },
  { name: 'Services', href: '#services' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

const coreServices = [
  '2026 TN Self & Third-Party Certification',
  'DTCP & Local Body Building Approvals',
  '2D / 3D Plans & Bank Loan Estimates',
  'Turnkey Construction & Supervision',
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 76;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative bg-brand-footer border-t border-white/10 overflow-hidden">
      {/* Subtle Top Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent"
      />

      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Column 1: Brand & Credentials */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center gap-3 group"
              title="Kitchaa's Enterprise - Back to top"
            >
              <img
                src="/loading-logo.webp"
                alt=""
                aria-hidden="true"
                width={52}
                height={48}
                loading="lazy"
                className="h-12 w-auto object-contain shrink-0"
                style={{
                  mixBlendMode: 'screen',
                  filter: 'brightness(1.2) contrast(1.1)',
                }}
              />
              <div className="flex flex-col border-l-2 border-brand-accent pl-3">
                <span className="text-lg font-outfit font-extrabold text-brand-text tracking-wider uppercase leading-tight group-hover:text-brand-accent transition-colors">
                  KITCHAA&apos;S{' '}
                </span>
                <span className="text-[10px] font-jakarta font-bold text-brand-accent tracking-[0.22em] uppercase mt-0.5">
                  Enterprise
                </span>
              </div>
              <span className="sr-only"> - Back to top</span>
            </a>

            <p className="text-sm text-brand-text/75 font-inter leading-relaxed max-w-sm">
              Licensed Civil Engineer, Namakkal. Structural design, 2026 TN building approvals, DTCP permits, and transparent construction consultancy.
            </p>

            {/* Clean Credential Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-md bg-brand-secondary border border-white/10 text-[11px] font-mono text-brand-accent">
                GST: 33FKGPP3797C1ZX
              </span>
              <span className="px-2.5 py-1 rounded-md bg-brand-secondary border border-white/10 text-[11px] font-mono text-emerald-400">
                MSME Registered
              </span>
              <span className="px-2.5 py-1 rounded-md bg-brand-secondary border border-white/10 text-[11px] font-mono text-brand-text/80">
                BPCL: 318833
              </span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-jakarta font-extrabold text-brand-text uppercase tracking-[0.18em] mb-4">
              Navigation
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-sm text-brand-text/70 hover:text-brand-accent font-inter transition-colors w-fit"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Expertise & Coverage */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-jakarta font-extrabold text-brand-text uppercase tracking-[0.18em] mb-4">
                Expertise
              </h3>
              <ul className="space-y-2.5 text-sm text-brand-text/70 font-inter">
                {coreServices.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-white/10">
              <p className="text-[11px] font-jakarta font-bold uppercase tracking-wider text-brand-accent mb-1">
                Service Zones
              </p>
              <p className="text-xs text-brand-text/75 font-inter leading-relaxed">
                Namakkal (Hub), Salem, Karur, Erode, Trichy &amp; Consultancy across Tamil Nadu.
              </p>
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-jakarta font-extrabold text-brand-text uppercase tracking-[0.18em] mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm font-inter">
              <a
                href="tel:+918344051846"
                className="flex items-center gap-3 text-brand-text/80 hover:text-brand-accent transition-colors"
              >
                <Phone size={15} className="text-brand-accent shrink-0" aria-hidden="true" />
                <span>+91 83440 51846</span>
              </a>

              <a
                href="mailto:info@kitchaas-enterprise.com"
                className="flex items-center gap-3 text-brand-text/80 hover:text-brand-accent transition-colors break-all"
              >
                <Mail size={15} className="text-brand-accent shrink-0" aria-hidden="true" />
                <span>info@kitchaas-enterprise.com</span>
              </a>

              <div className="flex items-center gap-3 text-brand-text/75">
                <MapPin size={15} className="text-brand-accent shrink-0" aria-hidden="true" />
                <span>Namakkal, Tamil Nadu, India</span>
              </div>

              <div className="flex items-center gap-3 text-brand-text/75">
                <Clock size={15} className="text-brand-accent shrink-0" aria-hidden="true" />
                <span>Mon – Sun · 9:00 AM – 8:00 PM</span>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/918344051846?text=Hi%20Kitchaa%27s%20Enterprise,%20I%20need%20building%20approval%20help"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-accent/10 border border-brand-accent/35 text-brand-accent hover:bg-brand-accent hover:text-brand-primary text-xs font-jakarta font-bold uppercase tracking-wider transition-colors"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  WhatsApp Er. Nirmal
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col items-center justify-center gap-4 text-center pb-20 md:pb-6">
          <p className="text-xs text-brand-text/60 text-center font-inter">
            &copy; {new Date().getFullYear()} Kitchaa&apos;s Enterprise · Er. V. Nirmal, B.E. (Civil) · &ldquo;Sacred Values. Solid Foundations.&rdquo;
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of the page"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-brand-secondary/60 text-brand-text/75 hover:text-brand-accent hover:border-brand-accent/40 text-xs font-jakarta font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            Back to top
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Gold Accent Line */}
      <div className="h-1 w-full bg-brand-accent" />
    </footer>
  );
}
