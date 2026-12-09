import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/910000000000?text=Hello%20MAISON%20Concierge%20(SEVONA%20Demo)%2C%20I%20would%20like%20assistance%20with%20a%20piece."
      target="_blank"
      rel="noreferrer"
      aria-label="Contact MAISON Concierge via WhatsApp (Demo Number)"
      title="Demo WhatsApp Concierge (+91 00000 00000 — Demo)"
      className="fixed bottom-6 right-6 z-30 flex items-center gap-2.5 bg-[#171717] text-[#F5F3EE] px-4 py-3 border border-white/15 shadow-lg transition-all duration-300 hover:bg-[#090909] hover:-translate-y-0.5"
    >
      <MessageCircle className="h-4 w-4 stroke-[1.5]" />
      <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em]">
        Concierge (Demo)
      </span>
    </a>
  );
};
