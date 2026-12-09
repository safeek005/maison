import React from 'react';
import { Link } from 'react-router-dom';

interface PolicyPageProps {
  mode: 'privacy' | 'terms';
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="pt-24 md:pt-32 pb-24 px-6 sm:px-10">
      <article className="mx-auto max-w-3xl space-y-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
          MAISON Demonstration Notice
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#171717]">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h1>
        <p className="text-sm leading-relaxed text-[#81796F]">
          MAISON is a fictional contemporary luxury fashion house created by SEVONA Digital
          Studio to demonstrate bespoke e-commerce architecture, editorial art direction, and
          interactive shopping experiences.
        </p>
        <div className="space-y-4 border-t border-[#D9D1C5] pt-6 text-sm leading-relaxed text-[#171717]/85">
          {isPrivacy ? (
            <>
              <p>
                1. <strong>Local Persistence Only:</strong> Shopping bag items, wishlist
                selections, and demonstration order summaries are stored solely inside your
                browser&rsquo;s localStorage. No personal information is transmitted to external
                payment or marketing servers.
              </p>
              <p>
                2. <strong>Demonstration Forms:</strong> Contact, newsletter, and checkout
                forms validate inputs client-side for demonstration purposes without storing
                sensitive financial or identity data.
              </p>
            </>
          ) : (
            <>
              <p>
                1. <strong>Fictional Catalogue:</strong> All garments, prices in INR, and
                seasonal collections displayed on MAISON are fictional demonstration items
                curated for portfolio presentation by SEVONA.
              </p>
              <p>
                2. <strong>No Commercial Transactions:</strong> Checkout simulates order
                confirmation with a generated reference number and does not collect payment card
                details or initiate real deliveries.
              </p>
            </>
          )}
        </div>
        <div className="pt-6">
          <Link
            to="/shop"
            className="inline-block border-b border-[#171717] pb-1 text-[11px] uppercase tracking-[0.22em]"
          >
            Return to Archive
          </Link>
        </div>
      </article>
    </div>
  );
};
