import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useUI } from '../../context/UIContext';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useUI();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    setEmail('');
    showToast('Subscribed to MAISON Private Dispatches.');
  };

  return (
    <section className="bg-[#D9D1C5]/35 border-t border-[#D9D1C5] py-20 md:py-24 px-6 sm:px-10">
      <div className="mx-auto max-w-2xl text-center space-y-5">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
          Private Correspondence
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#171717]">
          Join the MAISON Journal
        </h2>
        <p className="text-sm text-[#81796F] leading-relaxed">
          Early access to seasonal capsule drops, private showroom appointments, and editorial
          lookbooks.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-6 flex max-w-md items-center border-b border-[#171717] pb-2.5"
        >
          <label htmlFor="home-newsletter" className="sr-only">
            Email address
          </label>
          <input
            id="home-newsletter"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full bg-transparent text-sm text-[#171717] placeholder:text-[#81796F] focus:outline-none"
          />
          <button
            type="submit"
            className="ml-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#171717] shrink-0 transition-opacity hover:opacity-60"
          >
            <span>Subscribe</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </section>
  );
};
