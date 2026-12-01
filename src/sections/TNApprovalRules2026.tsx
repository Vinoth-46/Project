'use client';

import { useState } from 'react';
import { FileCheck2, ShieldCheck, Compass, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';

type PlotRange = 'up-to-2500' | 'above-2500';
type BuildingType = 'residential' | 'commercial';

/**
 * Section highlighting the 2026 Tamil Nadu building approval framework
 * (self-certification, third-party certification, and free plot check).
 */
export default function TNApprovalRules2026() {
  const [plotRange, setPlotRange] = useState<PlotRange>('up-to-2500');
  const [buildingType, setBuildingType] = useState<BuildingType>('residential');

  const isSelfCertEligible = plotRange === 'up-to-2500' && buildingType === 'residential';

  const recommendation = isSelfCertEligible
    ? {
        pathway: 'Eligible for 2026 TN Self-Certification',
        summary:
          'Your residential plot qualifies for fast-track online self-certification with licensed engineer plan sign-off and reduced waiting time.',
      }
    : {
        pathway: '2026 TN Third-Party Certification Recommended',
        summary:
          'Larger plots and commercial/multi-storey structures qualify for structured third-party engineering certification for faster compliant clearance.',
      };

  const whatsappPlotCheckUrl = `https://wa.me/918344051846?text=${encodeURIComponent(
    `Hi Kitchaa's Enterprise, I want a Free Plot Check under 2026 TN Building Approval Rules (${
      plotRange === 'up-to-2500' ? 'Plot up to 2,500 sq.ft' : 'Plot above 2,500 sq.ft'
    }, ${buildingType === 'residential' ? 'Residential' : 'Commercial / Multi-storey'}).`
  )}`;

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="tn-rules-2026"
      className="relative py-16 md:py-28 bg-brand-primary border-t border-brand-card overflow-hidden"
    >
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 border border-brand-accent/40 text-brand-accent text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full bg-brand-accent/10 font-jakarta">
            <Compass size={14} aria-hidden="true" />
            Tamil Nadu Regulatory Update
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold text-brand-text mb-4">
            New 2026 TN{' '}
            <span className="text-brand-accent font-extrabold">Building Approval Rules</span>
          </h2>
          <p className="text-brand-text/80 text-base md:text-lg font-inter leading-relaxed">
            New 2026 TN Building Approval Rules: <strong className="text-brand-text">self-certification</strong> &amp;{' '}
            <strong className="text-brand-text">third-party certification</strong>. Get a{' '}
            <strong className="text-brand-accent">Free plot check</strong> before you build.
          </p>
        </div>

        {/* Two Certification Pillars + Free Plot Check Blueprint Card */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Card 1: Self-Certification */}
          <div className="lg:col-span-4 bg-brand-secondary/70 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden hover:border-brand-accent/40 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-brand-primary border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                  <FileCheck2 size={24} aria-hidden="true" />
                </div>
                <span className="text-[10px] font-jakarta font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20">
                  Track 01
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-outfit font-bold text-brand-text mb-3">
                Self-Certification
              </h3>
              <p className="text-sm md:text-base text-brand-text/75 font-inter leading-relaxed mb-5">
                Streamlined single-window permit approval for eligible residential plots &amp; independent homes — cutting months of manual follow-up when drawings and setbacks are prepared accurately.
              </p>
            </div>
            <ul className="space-y-2.5 text-xs md:text-sm text-brand-text/80 font-inter border-t border-white/10 pt-5">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span>Fast-track online scrutiny for compliant residential plots</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span>Licensed engineer verification of FMB, Patta &amp; setbacks</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span>Zero rejection risk from incomplete documentation</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Third-Party Certification */}
          <div className="lg:col-span-4 bg-brand-secondary/70 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden hover:border-brand-accent/40 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-brand-primary border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                  <ShieldCheck size={24} aria-hidden="true" />
                </div>
                <span className="text-[10px] font-jakarta font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent border border-brand-accent/20">
                  Track 02
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-outfit font-bold text-brand-text mb-3">
                Third-Party Certification
              </h3>
              <p className="text-sm md:text-base text-brand-text/75 font-inter leading-relaxed mb-5">
                Independent technical audit and certification by a licensed civil engineer for larger residential, DTCP layout, and commercial buildings — ensuring full TN Combined Development &amp; Building Rules compliance.
              </p>
            </div>
            <ul className="space-y-2.5 text-xs md:text-sm text-brand-text/80 font-inter border-t border-white/10 pt-5">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span>Pre-verified structural &amp; zoning rule compliance</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span>DTCP, Municipality &amp; Panchayat coordination</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-brand-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span>Bank-loan ready drawings &amp; stage inspection support</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Free Plot Check Blueprint Panel */}
          <div className="lg:col-span-4 bg-gradient-to-br from-brand-secondary to-brand-primary border-2 border-brand-accent/50 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative shadow-[0_0_35px_rgba(250,204,21,0.12)]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-jakarta font-extrabold uppercase tracking-[0.18em] text-brand-accent">
                  Free Plot Check
                </span>
                <span className="text-[10px] font-mono text-brand-text/60 border border-white/10 px-2 py-0.5 rounded">
                  TN-2026
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-outfit font-bold text-brand-text mb-2">
                Check Your Plot Eligibility
              </h3>
              <p className="text-xs md:text-sm text-brand-text/70 font-inter mb-5">
                Select your plot details for an instant pathway check and book a free verification with Er. V. Nirmal.
              </p>

              {/* Interactive Selector */}
              <div className="space-y-3 mb-5">
                <div>
                  <p className="text-[11px] font-jakarta font-bold uppercase tracking-wider text-brand-text/65 mb-1.5">
                    Plot / Built-Up Size
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPlotRange('up-to-2500')}
                      className={`px-3 py-2 rounded-lg text-xs font-bold font-jakarta border transition-colors ${
                        plotRange === 'up-to-2500'
                          ? 'bg-brand-accent text-brand-primary border-brand-accent'
                          : 'bg-brand-primary/60 text-brand-text/80 border-white/10 hover:border-brand-accent/40'
                      }`}
                    >
                      Up to 2,500 sq.ft
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlotRange('above-2500')}
                      className={`px-3 py-2 rounded-lg text-xs font-bold font-jakarta border transition-colors ${
                        plotRange === 'above-2500'
                          ? 'bg-brand-accent text-brand-primary border-brand-accent'
                          : 'bg-brand-primary/60 text-brand-text/80 border-white/10 hover:border-brand-accent/40'
                      }`}
                    >
                      Above 2,500 sq.ft
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-jakarta font-bold uppercase tracking-wider text-brand-text/65 mb-1.5">
                    Project Category
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setBuildingType('residential')}
                      className={`px-3 py-2 rounded-lg text-xs font-bold font-jakarta border transition-colors ${
                        buildingType === 'residential'
                          ? 'bg-brand-accent text-brand-primary border-brand-accent'
                          : 'bg-brand-primary/60 text-brand-text/80 border-white/10 hover:border-brand-accent/40'
                      }`}
                    >
                      Residential
                    </button>
                    <button
                      type="button"
                      onClick={() => setBuildingType('commercial')}
                      className={`px-3 py-2 rounded-lg text-xs font-bold font-jakarta border transition-colors ${
                        buildingType === 'commercial'
                          ? 'bg-brand-accent text-brand-primary border-brand-accent'
                          : 'bg-brand-primary/60 text-brand-text/80 border-white/10 hover:border-brand-accent/40'
                      }`}
                    >
                      Commercial / G+2
                    </button>
                  </div>
                </div>
              </div>

              {/* Result Box */}
              <div className="p-3.5 rounded-xl bg-brand-primary/80 border border-brand-accent/30 mb-5">
                <p className="text-xs font-outfit font-bold text-brand-accent mb-1">
                  {recommendation.pathway}
                </p>
                <p className="text-xs text-brand-text/75 font-inter leading-relaxed">
                  {recommendation.summary}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-2.5">
              <a
                href={whatsappPlotCheckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-gold-filled !rounded-lg flex items-center justify-center gap-2 text-xs font-bold font-jakarta"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Free Plot Check on WhatsApp
              </a>
              <button
                type="button"
                onClick={scrollToContact}
                className="w-full py-2.5 px-4 rounded-lg border border-white/15 text-brand-text/90 hover:border-brand-accent hover:text-brand-accent text-xs font-bold uppercase tracking-wider font-jakarta flex items-center justify-center gap-2 transition-colors"
              >
                Request Plot Check via Email
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
