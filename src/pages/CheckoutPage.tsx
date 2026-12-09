import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR, generateOrderReference } from '../utils/format';
import type { CheckoutFormData, DemoOrder } from '../types';

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [step, setStep] = useState<'form' | 'review'>('form');

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-28 px-6 text-center space-y-5">
        <h1 className="font-serif text-4xl text-[#171717]">Your Shopping Bag is Empty</h1>
        <p className="text-sm text-[#81796F]">
          Add pieces to your bag before proceeding to the demonstration checkout.
        </p>
        <Link
          to="/shop"
          className="inline-block bg-[#171717] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE]"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  const validate = () => {
    const next: Partial<Record<keyof CheckoutFormData, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email address.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10)
      next.phone = 'Enter a valid 10-digit phone number.';
    if (!form.address.trim()) next.address = 'Delivery address is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!/^\d{6}$/.test(form.pinCode.trim()))
      next.pinCode = 'Enter a valid 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setStep('review');
  };

  const handlePlaceDemoOrder = () => {
    const order: DemoOrder = {
      orderReference: generateOrderReference(),
      createdAt: new Date().toISOString(),
      customer: form,
      items: [...items],
      subtotal,
      shipping,
      total,
    };
    window.localStorage.setItem('maison_last_order_v1', JSON.stringify(order));
    clearCart();
    navigate('/order-confirmation', { state: { order } });
  };

  return (
    <div className="pt-20 md:pt-24 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-8 space-y-10">
        <div>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs text-[#81796F] hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Shopping Bag</span>
          </Link>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#171717]">
            Demonstration Checkout
          </h1>
        </div>

        {/* Demo Notice Banner */}
        <div className="flex items-start gap-3 border border-[#D9D1C5] bg-[#FFFFFF]/80 p-4 text-xs sm:text-sm text-[#171717]">
          <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-[#81796F]" />
          <p className="text-[#81796F]">
            <strong className="text-[#171717]">Demonstration Mode:</strong> This checkout
            simulates the luxury purchasing flow for SEVONA&rsquo;s MAISON showcase. No real
            payment details are requested and no financial transaction occurs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            {step === 'form' ? (
              <form onSubmit={handleReview} noValidate className="space-y-8">
                <section className="space-y-5">
                  <h2 className="font-serif text-2xl border-b border-[#D9D1C5] pb-3">
                    01. Contact Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="co-name"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="co-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="co-email"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="co-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="co-phone"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="co-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>
                </section>

                <section className="space-y-5">
                  <h2 className="font-serif text-2xl border-b border-[#D9D1C5] pb-3">
                    02. Delivery Address
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="co-address"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        Street Address / Residence *
                      </label>
                      <input
                        id="co-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-red-700">{errors.address}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="co-city"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        City *
                      </label>
                      <input
                        id="co-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs text-red-700">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="co-state"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        State *
                      </label>
                      <input
                        id="co-state"
                        type="text"
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                      {errors.state && (
                        <p className="mt-1 text-xs text-red-700">{errors.state}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="co-pin"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        PIN Code *
                      </label>
                      <input
                        id="co-pin"
                        type="text"
                        maxLength={6}
                        value={form.pinCode}
                        onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
                        placeholder="e.g. 400001"
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                      {errors.pinCode && (
                        <p className="mt-1 text-xs text-red-700">{errors.pinCode}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="co-notes"
                        className="block text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1.5"
                      >
                        Delivery Notes (Optional)
                      </label>
                      <input
                        id="co-notes"
                        type="text"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="w-full border border-[#D9D1C5] bg-[#FFFFFF]/70 px-4 py-3 text-sm focus:border-[#171717] focus:outline-none"
                      />
                    </div>
                  </div>
                </section>

                <button
                  type="submit"
                  className="bg-[#171717] px-9 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
                >
                  Review Demo Order
                </button>
              </form>
            ) : (
              <div className="border border-[#D9D1C5] bg-[#FFFFFF]/70 p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-[#D9D1C5] pb-4">
                  <h2 className="font-serif text-2xl">Review Your Demonstration Order</h2>
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="text-xs uppercase tracking-[0.18em] underline text-[#81796F] hover:text-[#171717]"
                  >
                    Edit Details
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1">
                      Recipient
                    </p>
                    <p className="font-medium">{form.fullName}</p>
                    <p className="text-[#81796F]">{form.email}</p>
                    <p className="text-[#81796F]">{form.phone}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1">
                      Shipping Destination
                    </p>
                    <p>{form.address}</p>
                    <p className="text-[#81796F]">
                      {form.city}, {form.state} &mdash; {form.pinCode}
                    </p>
                  </div>
                </div>

                <div className="bg-[#F5F3EE] p-4 text-xs text-[#81796F] border border-[#D9D1C5]">
                  Simulated Payment Method: <strong className="text-[#171717]">Demonstration Checkout (No Charge)</strong>
                </div>

                <button
                  type="button"
                  onClick={handlePlaceDemoOrder}
                  className="w-full flex items-center justify-center gap-2 bg-[#171717] py-4 text-[11px] uppercase tracking-[0.24em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
                >
                  <Check className="h-4 w-4" />
                  <span>Place Demonstration Order</span>
                </button>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-5">
            <div className="border border-[#D9D1C5] bg-[#FFFFFF]/70 p-6 sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl border-b border-[#D9D1C5] pb-4">
                Order Summary
              </h2>
              <ul className="divide-y divide-[#D9D1C5]/80 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color.name}`}
                    className="flex gap-4 py-3.5 first:pt-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-16 object-cover bg-[#D9D1C5]/30 shrink-0"
                    />
                    <div className="flex-1 text-sm">
                      <p className="font-medium text-[#171717]">{item.name}</p>
                      <p className="text-xs text-[#81796F]">
                        {item.color.name} &middot; {item.size} &middot; Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-medium">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5 border-t border-[#D9D1C5] pt-4 text-sm">
                <div className="flex justify-between text-[#81796F]">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#81796F]">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-[#D9D1C5] pt-3 text-base font-medium text-[#171717]">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
