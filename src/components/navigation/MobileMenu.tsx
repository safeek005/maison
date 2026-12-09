import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { useUI } from '../../context/UIContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Women', to: '/women' },
  { label: 'Men', to: '/men' },
  { label: 'Streetwear', to: '/streetwear' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'Collections', to: '/collections' },
  { label: 'Lookbook', to: '/lookbook' },
  { label: 'Heritage', to: '/heritage' },
  { label: 'Contact', to: '/contact' },
];

export const MobileMenu: React.FC = () => {
  const { isMobileMenuOpen, closeMobileMenu } = useUI();

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeMobileMenu}
            className="fixed inset-0 z-50 bg-[#090909]/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed top-0 left-0 bottom-0 z-50 flex w-full max-w-sm flex-col justify-between bg-[#171717] text-[#F5F3EE] p-8 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-8 border-b border-white/10">
                <span className="font-serif text-2xl tracking-[0.26em] uppercase">MAISON</span>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-[#D9D1C5] transition-colors hover:text-white"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              <div className="mt-4 mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
                  AUTUMN / WINTER 2026
                </span>
              </div>

              <nav className="space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={closeMobileMenu}
                    className="group flex items-center justify-between py-2 border-b border-white/5 text-sm uppercase tracking-[0.2em] text-[#D9D1C5] transition-colors hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:translate-x-1 group-hover:opacity-100" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 space-y-2">
              <p className="text-xs text-[#A8A39B]">Elegance Beyond Seasons.</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]">
                SEVONA Flagship Demo
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
