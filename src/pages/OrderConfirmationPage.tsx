import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import type { DemoOrder } from '../types';
import { formatINR } from '../utils/format';

export const OrderConfirmationPage: React.FC = () => {
  const location = useLocation();
  const stateOrder = (location.state as { order?: DemoOrder } | null)?.order;

  let order: DemoOrder | undefined = stateOrder;
  if (!order) {
    try {
      const saved = window.localStorage.getItem('maison_last_order_v1');
      if (saved) order = JSON.parse(saved) as DemoOrder;
    } catch {
      order = undefined;
    }
  }

  if (!order) {
    return (
      <div className="pt-32 pb-28 px-6 text-center space-y-5">
        <h1 className="font-serif text-4xl text-[#171717]">No Recent Demo Order</h1>
        <p className="text-sm text-[#81796F]">
          Explore the MAISON catalogue to simulate an order experience.
        </p>
        <Link
          to="/shop"
          className="inline-block bg-[#171717] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-32 pb-24 px-6 sm:px-10">
      <div className="mx-auto max-w-3xl border border-[#D9D1C5] bg-[#FFFFFF]/75 p-8 sm:p-12 space-y-8">
        <div className="text-center space-y-3 border-b border-[#D9D1C5] pb-8">
          <CheckCircle2 className="mx-auto h-9 w-9 stroke-[1.4] text-[#171717]" />
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
            Demonstration Order Confirmed
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#171717]">
            Thank You, {order.customer.fullName}
          </h1>
          <p className="text-sm text-[#81796F]">
            Reference Number:{' '}
            <strong className="font-mono text-[#171717]">{order.orderReference}</strong>
          </p>
          <p className="text-xs text-[#81796F]">
            This is a simulated confirmation for SEVONA&rsquo;s MAISON flagship demonstration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1">
              Client Contact
            </p>
            <p>{order.customer.email}</p>
            <p className="text-[#81796F]">{order.customer.phone}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#81796F] mb-1">
              Delivery Address
            </p>
            <p>{order.customer.address}</p>
            <p className="text-[#81796F]">
              {order.customer.city}, {order.customer.state} &mdash; {order.customer.pinCode}
            </p>
          </div>
        </div>

        <div className="space-y-4 border-t border-[#D9D1C5] pt-6">
          <h2 className="font-serif text-2xl text-[#171717]">Summary of Pieces</h2>
          <ul className="divide-y divide-[#D9D1C5]/70">
            {order.items.map((item) => (
              <li
                key={`${item.productId}-${item.size}-${item.color.name}`}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-12 object-cover bg-[#D9D1C5]/30"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-[#81796F]">
                      {item.color.name} &middot; {item.size} &middot; Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium">{formatINR(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-1.5 border-t border-[#D9D1C5] pt-4 text-sm">
            <div className="flex justify-between text-[#81796F]">
              <span>Subtotal</span>
              <span>{formatINR(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#81796F]">
              <span>Shipping</span>
              <span>
                {order.shipping === 0 ? 'Complimentary' : formatINR(order.shipping)}
              </span>
            </div>
            <div className="flex justify-between pt-2 font-medium text-base text-[#171717]">
              <span>Demo Total</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 bg-[#171717] px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
