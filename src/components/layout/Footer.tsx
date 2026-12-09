import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useUI } from '../../context/UIContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useUI();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    setEmail('');
    showToast('Welcome to MAISON. Your private invitation is confirmed.');
  };

  return (
    <footer className="bg-[#171717] text-[#F5F3EE] lg:pl-12 border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block font-serif text-3xl tracking-[0.28em] uppercase text-[#F5F3EE]"
            >
              MAISON
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A8A39B]">
              Elegance beyond seasons. Contemporary luxury fashion defined by architectural
              silhouettes, noble natural fibres, and quiet permanence.
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#81796F]">
              Fictional Flagship Demo — Designed &amp; Developed by SEVONA
            </p>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#A8A39B]">Shop</h3>
            <ul className="space-y-2.5 text-sm text-[#D9D1C5]">
              <li>
                <Link to="/shop" className="transition-colors hover:text-white">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="transition-colors hover:text-white">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/women" className="transition-colors hover:text-white">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/men" className="transition-colors hover:text-white">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/streetwear" className="transition-colors hover:text-white">
                  Streetwear
                </Link>
              </li>
              <li>
                <Link to="/accessories" className="transition-colors hover:text-white">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* House & Service */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#A8A39B]">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D9D1C5]">
              <li>
                <Link to="/heritage" className="transition-colors hover:text-white">
                  About &amp; Heritage
                </Link>
              </li>
              <li>
                <Link to="/collections" className="transition-colors hover:text-white">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/lookbook" className="transition-colors hover:text-white">
                  Lookbook
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Client Concierge
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition-colors hover:text-white">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#A8A39B]">
              Private Journal
            </h3>
            <p className="text-sm text-[#A8A39B] leading-relaxed">
              Receive seasonal campaign previews, atelier dispatches, and private collection
              releases.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center border-b border-white/30 pb-2">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-transparent text-sm text-[#F5F3EE] placeholder:text-[#81796F] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="ml-2 p-1 text-[#F5F3EE] transition-transform hover:translate-x-1"
              >
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </form>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="MAISON Instagram (Demo)"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#D9D1C5] transition-colors hover:text-white"
              >
                <span>Instagram @maison.atelier</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col gap-4 pt-8 text-xs text-[#81796F] sm:flex-row sm:items-center sm:justify-between lg:pr-44">
          <div className="flex flex-wrap items-center gap-6">
            <span>&copy; {new Date().getFullYear()} MAISON. Fictional Demonstration Brand.</span>
            <Link to="/contact#faq" className="transition-colors hover:text-[#D9D1C5]">
              Customer Service
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-[#D9D1C5]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#D9D1C5]">
              Terms of Use
            </Link>
          </div>
          <span className="tracking-[0.16em] uppercase text-[10px] text-[#A8A39B]">
            Crafted by SEVONA Digital Studio
          </span>
        </div>
      </div>
    </footer>
  );
};
