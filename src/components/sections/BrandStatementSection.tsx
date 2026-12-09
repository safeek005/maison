import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

export const BrandStatementSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-y border-[#D9D1C5] bg-[#FFFFFF]/55 py-24 md:py-36 px-6 sm:px-10">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl text-center space-y-6"
      >
        <p className="text-[10px] uppercase tracking-[0.35em] text-[#81796F]">
          House Manifesto
        </p>
        <blockquote className="font-serif text-3xl sm:text-5xl md:text-6xl font-light leading-[1.15] text-[#171717]">
          &ldquo;Less, but better. A considered approach to modern dressing.&rdquo;
        </blockquote>
        <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#81796F]">
          Designed in restrained neutral palettes and enduring natural fabrics, each MAISON
          piece balances architectural clarity with everyday ease.
        </p>
        <div className="pt-2">
          <Link
            to="/heritage"
            className="inline-block border-b border-[#171717] pb-1 text-[11px] uppercase tracking-[0.24em] text-[#171717] transition-opacity hover:opacity-60"
          >
            Read Our Philosophy
          </Link>
        </div>
      </motion.div>
    </section>
  );
};
