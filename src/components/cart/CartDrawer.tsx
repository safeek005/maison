import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { formatINR } from '../../utils/format';

export const CartDrawer: React.FC = () => {
  const { items, subtotal, shipping, total, updateQuantity, removeItem } = useCart();
  const { isCartOpen, closeCart } = useUI();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#090909]/55 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col bg-[#F5F3EE] text-[#171717] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D9D1C5] px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl tracking-wide">Shopping Bag</h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#81796F]">
                  {items.reduce((a, b) => a + b.quantity, 0)} Selected Pieces
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="p-2 -mr-2 text-[#171717] transition-opacity hover:opacity-60"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-5">
                  <div className="flex h-16 w-16 items-center justify-center border border-[#D9D1C5] text-[#81796F]">
                    <ShoppingBag className="h-6 w-6 stroke-[1.25]" />
                  </div>
                  <div className="space-y-2 max-w-xs">
                    <h3 className="font-serif text-2xl">Your bag is empty</h3>
                    <p className="text-sm text-[#81796F] leading-relaxed">
                      Explore our latest Autumn / Winter silhouettes and timeless house essentials.
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="inline-flex items-center gap-3 bg-[#171717] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
                  >
                    <span>Continue Shopping</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#D9D1C5]/80">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.size}-${item.color.name}`}
                      className="flex gap-4 py-5 first:pt-0"
                    >
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={closeCart}
                        className="h-28 w-22 shrink-0 overflow-hidden bg-[#D9D1C5]/30"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.productId}`}
                              onClick={closeCart}
                              className="text-sm font-medium leading-snug hover:underline"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() =>
                                removeItem(item.productId, item.size, item.color.name)
                              }
                              aria-label={`Remove ${item.name}`}
                              className="text-[#81796F] transition-colors hover:text-[#171717]"
                            >
                              <Trash2 className="h-4 w-4 stroke-[1.4]" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#81796F]">
                            {item.color.name} &middot; Size {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[#D9D1C5]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.color.name,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[#171717] transition-colors hover:bg-[#D9D1C5]/40"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.color.name,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[#171717] transition-colors hover:bg-[#D9D1C5]/40"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-medium">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#D9D1C5] bg-[#FFFFFF]/60 px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#81796F]">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#81796F]">
                    <span>Complimentary Shipping (&ge; &#8377;5,000)</span>
                    <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#D9D1C5] font-medium text-[#171717]">
                    <span>Estimated Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={closeCart}
                    className="flex items-center justify-center border border-[#171717] py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F3EE]"
                  >
                    View Bag
                  </Link>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="flex items-center justify-center bg-[#171717] py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
