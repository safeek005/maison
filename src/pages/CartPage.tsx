import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';

export const CartPage: React.FC = () => {
  const { items, subtotal, shipping, total, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  return (
    <div className="pt-20 md:pt-24 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-10 space-y-10">
        <div className="border-b border-[#D9D1C5] pb-8">
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
            Order Selection
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#171717]">
            Shopping Bag
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center space-y-5 border border-[#D9D1C5] bg-[#FFFFFF]/45">
            <ShoppingBag className="mx-auto h-7 w-7 stroke-[1.3] text-[#81796F]" />
            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-[#171717]">Your shopping bag is empty</h2>
              <p className="mx-auto max-w-md text-sm text-[#81796F]">
                Discover refined outerwear, tailored essentials, and modern accessories in the archive.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-[#171717] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE]"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 divide-y divide-[#D9D1C5]">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color.name}`}
                  className="flex gap-5 py-6 first:pt-0"
                >
                  <Link
                    to={`/product/${item.productId}`}
                    className="h-36 w-28 shrink-0 overflow-hidden bg-[#D9D1C5]/30"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#81796F]">
                          {item.category}
                        </span>
                        <Link
                          to={`/product/${item.productId}`}
                          className="mt-1 block font-serif text-2xl text-[#171717] hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#81796F]">
                          Colour: {item.color.name} &middot; Size: {item.size}
                        </p>
                        <p className="mt-1 text-xs text-[#81796F]">
                          Unit Price: {formatINR(item.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(item.productId, item.size, item.color.name)
                        }
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#81796F] hover:text-[#171717]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="inline-flex items-center border border-[#D9D1C5] bg-[#FFFFFF]/60">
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
                          className="px-3 py-2 hover:bg-[#D9D1C5]/40"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-4 text-sm font-medium">{item.quantity}</span>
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
                          className="px-3 py-2 hover:bg-[#D9D1C5]/40"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-medium text-base">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-[#D9D1C5] bg-[#FFFFFF]/70 p-8 space-y-6">
                <h2 className="font-serif text-2xl text-[#171717] border-b border-[#D9D1C5] pb-4">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-[#81796F]">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#81796F]">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#D9D1C5] pt-4 text-base font-medium text-[#171717]">
                    <span>Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-[#171717] py-4 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
                >
                  Proceed to Demo Checkout
                </button>
                <Link
                  to="/shop"
                  className="block text-center text-[11px] uppercase tracking-[0.2em] text-[#81796F] hover:text-[#171717]"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
