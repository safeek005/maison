import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { collections } from '../../data/collections';

export const FeaturedCollectionsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 md:py-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#D9D1C5] mb-12">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
            Seasonal Edits
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal text-[#171717]">
            Featured Collections
          </h2>
        </div>
        <Link
          to="/collections"
          className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#171717] transition-opacity hover:opacity-65"
        >
          <span>All Collections</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {collections.map((col, idx) => (
          <motion.article
            key={col.id}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: idx * 0.06 }}
            className="group flex flex-col"
          >
            <Link
              to={`/collections#${col.id}`}
              className="block aspect-[3/4] overflow-hidden bg-[#D9D1C5]/35"
            >
              <img
                src={col.image}
                alt={`${col.name} — ${col.subtitle}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </Link>
            <div className="mt-4 space-y-1">
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#81796F]">
                {col.season}
              </span>
              <h3 className="font-serif text-xl text-[#171717] group-hover:underline underline-offset-4 decoration-1">
                <Link to={`/collections#${col.id}`}>{col.name}</Link>
              </h3>
              <p className="text-xs leading-relaxed text-[#81796F] line-clamp-2">
                {col.subtitle}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
