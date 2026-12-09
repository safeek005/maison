import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles, Heart, ShoppingBag } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

export const AccountModal: React.FC = () => {
  const { isAccountOpen, closeAccount, openCart } = useUI();
  const { count: wishlistCount } = useWishlist();
  const { totalItems } = useCart();

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAccount}
            className="fixed inset-0 z-50 bg-[#090909]/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Private Client Portal"
            className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 bg-[#F5F3EE] text-[#171717] border border-[#D9D1C5] p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-[#D9D1C5] pb-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#81796F]">
                  MAISON Client Services
                </p>
                <h2 className="mt-1 font-serif text-2xl">Private Guest Profile</h2>
              </div>
              <button
                type="button"
                onClick={closeAccount}
                aria-label="Close account modal"
                className="p-1 text-[#81796F] hover:text-[#171717]"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="py-6 space-y-5">
              <div className="flex items-start gap-3 bg-[#FFFFFF] border border-[#D9D1C5]/80 p-4">
                <Sparkles className="h-4 w-4 mt-0.5 text-[#81796F] shrink-0" />
                <div className="text-xs leading-relaxed text-[#81796F]">
                  You are browsing the <strong className="text-[#171717]">MAISON Flagship Demo</strong>{' '}
                  developed by <strong className="text-[#171717]">SEVONA</strong>. Saved items and
                  bag selections persist locally in your browser without requiring sign-in.
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/wishlist"
                  onClick={closeAccount}
                  className="flex flex-col gap-2 border border-[#D9D1C5] bg-[#FFFFFF]/60 p-4 transition-colors hover:border-[#171717]"
                >
                  <Heart className="h-4 w-4 stroke-[1.4]" />
                  <span className="text-xs uppercase tracking-[0.18em]">Wishlist</span>
                  <span className="font-serif text-xl">{wishlistCount} Saved</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeAccount();
                    openCart();
                  }}
                  className="flex flex-col items-start gap-2 border border-[#D9D1C5] bg-[#FFFFFF]/60 p-4 text-left transition-colors hover:border-[#171717]"
                >
                  <ShoppingBag className="h-4 w-4 stroke-[1.4]" />
                  <span className="text-xs uppercase tracking-[0.18em]">Shopping Bag</span>
                  <span className="font-serif text-xl">{totalItems} Pieces</span>
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#D9D1C5]">
              <Link
                to="/contact"
                onClick={closeAccount}
                className="bg-[#171717] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
              >
                Client Concierge
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
