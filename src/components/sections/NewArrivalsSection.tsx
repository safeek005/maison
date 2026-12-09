import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { products } from '../../data/products';
import { ProductGrid } from '../product/ProductGrid';

export const NewArrivalsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 md:py-28">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#D9D1C5] mb-10"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
            Curated Release
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#171717]">
            New Arrivals
          </h2>
        </div>
        <Link
          to="/new-arrivals"
          className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#171717] transition-opacity hover:opacity-65"
        >
          <span>View All Arrivals</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>

      <ProductGrid products={newArrivals} columns={4} />
    </section>
  );
};
