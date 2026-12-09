import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const EditorialCampaignSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-[#171717] text-[#F5F3EE]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden">
          <img
            src="/images/collections/defined-by-details.webp"
            alt="MAISON Autumn Winter 2026 Tailoring Campaign — Defined by the Details"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#171717]/60 hidden lg:block"
          />
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="lg:col-span-5 px-6 sm:px-10 lg:px-14 py-16 lg:py-24 space-y-6"
        >
          <span className="text-[10px] uppercase tracking-[0.32em] text-[#A8A39B]">
            The Collection &middot; Campaign Film
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06]">
            DEFINED BY <br />
            <span className="italic text-[#D9D1C5]">THE DETAILS.</span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#A8A39B]">
            Horn buttons, hand-finished French seams, and brushed double-faced virgin wool.
            Every garment is proportioned to endure beyond passing cycles, prioritizing tactile
            weight and quiet composure.
          </p>
          <div className="pt-2">
            <Link
              to="/collections"
              className="group inline-flex items-center gap-3 border border-[#D9D1C5]/50 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#F5F3EE] hover:text-[#171717]"
            >
              <span>Explore Collections</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
