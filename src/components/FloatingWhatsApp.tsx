'use client';

import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/918344051846?text=Hi%20Kitchaa%27s%20Enterprise,%20I%20need%20building%20approval%20help';

/**
 * Persistent floating WhatsApp CTA anchored to the viewport across the site.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Approval Help"
      title="Chat on WhatsApp for building approval help"
      className="fixed bottom-5 left-4 md:bottom-7 md:left-7 z-[8900] group inline-flex items-center gap-2.5 rounded-full bg-[#166534] hover:bg-[#14532D] text-white px-4 py-3 md:px-5 md:py-3.5 shadow-[0_8px_28px_rgba(20,83,45,0.5)] border border-white/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
    >
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
        <MessageCircle size={18} className="text-white" aria-hidden="true" />
        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-brand-accent ring-2 ring-[#166534]" />
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="text-[10px] font-jakarta font-bold uppercase tracking-wider text-white">
          WhatsApp{' '}
        </span>
        <span className="text-xs md:text-sm font-outfit font-bold tracking-tight text-white">
          Approval Help
        </span>
      </span>
    </a>
  );
}
