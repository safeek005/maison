import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { lookbookEntries } from '../data/lookbook';
import { products } from '../data/products';
import { formatINR } from '../utils/format';

export const LookbookPage: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <div className="pt-20 md:pt-24">
      {/* Header */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-14 md:py-20 border-b border-[#D9D1C5]">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
          Seasonal Monograph &middot; Autumn / Winter 2026
        </p>
        <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#171717]">
            THE LOOKBOOK
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-[#81796F]">
            Six editorial studies examining drape, limestone light, and architectural stillness
            across Womenswear, Menswear, and Urban Expression.
          </p>
        </div>
      </section>

      {/* Editorial Stories */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-16 md:py-24 space-y-24 md:space-y-32">
        {lookbookEntries.map((entry, idx) => {
          const isReversed = idx % 2 === 1;
          const featured = entry.featuredProductIds
            .map((id) => products.find((p) => p.id === id))
            .filter(Boolean);

          return (
            <motion.article
              key={entry.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-7 overflow-hidden bg-[#D9D1C5]/30 ${
                  isReversed ? 'lg:order-2' : ''
                } ${entry.aspect === 'wide' ? 'aspect-[16/10]' : 'aspect-[3/4] max-h-[82vh]'}`}
              >
                <img
                  src={entry.image}
                  alt={`${entry.title} — ${entry.caption}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                className={`lg:col-span-5 space-y-6 ${isReversed ? 'lg:order-1' : ''}`}
              >
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#81796F]">
                  <span>Look {entry.number}</span>
                  <span>&middot;</span>
                  <span>{entry.season}</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#171717]">
                  {entry.title}
                </h2>

                <p className="text-sm italic text-[#81796F]">{entry.caption}</p>
                <p className="text-sm sm:text-base leading-relaxed text-[#171717]/85">
                  {entry.story}
                </p>

                {featured.length > 0 && (
                  <div className="pt-4 border-t border-[#D9D1C5] space-y-3">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#81796F]">
                      Featured in this Study
                    </p>
                    <ul className="divide-y divide-[#D9D1C5]/70">
                      {featured.map((prod) =>
                        prod ? (
                          <li key={prod.id}>
                            <Link
                              to={`/product/${prod.id}`}
                              className="group flex items-center justify-between py-2.5 text-sm transition-opacity hover:opacity-70"
                            >
                              <span className="font-serif text-lg">{prod.name}</span>
                              <span className="inline-flex items-center gap-2 text-xs text-[#81796F]">
                                <span>{formatINR(prod.price)}</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                              </span>
                            </Link>
                          </li>
                        ) : null
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
};
