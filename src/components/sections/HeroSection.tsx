import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Autumn Winter 2026 Campaign Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#171717] text-[#F5F3EE]"
    >
      {/* Desktop Editorial Photography */}
      <picture>
        <source media="(min-width: 768px)" srcSet="/images/hero/hero-editorial.webp" />
        <img
          src="/images/hero/hero-mobile.webp"
          alt="MAISON Autumn Winter 2026 Campaign — woman wearing tailored charcoal wool coat over cream cashmere turtleneck in sunlit limestone gallery"
          className="absolute inset-0 h-full w-full object-cover object-center md:object-[68%_center]"
        />
      </picture>

      {/* Careful Editorial Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-[#090909]/25 to-[#090909]/40 md:bg-gradient-to-r md:from-[#090909]/78 md:via-[#090909]/38 md:to-transparent"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end md:justify-center px-6 sm:px-10 lg:px-14 pt-28 pb-12 md:py-24">
        <div className="max-w-xl space-y-5 sm:space-y-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-6 sm:w-8 bg-[#D9D1C5]/70" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] sm:tracking-[0.32em] text-[#D9D1C5] whitespace-nowrap">
              Autumn / Winter 2026 <span className="hidden sm:inline">&mdash; Collection IV</span>
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[74px] font-light leading-[1.03] tracking-tight text-[#F5F3EE]"
          >
            THE ART OF <br />
            <span className="italic font-normal text-[#D9D1C5]">QUIET LUXURY</span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-sm sm:text-base leading-relaxed text-[#D9D1C5]"
          >
            Timeless pieces crafted with intention. Where architectural heritage meets modern
            refinement.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center justify-center gap-3 bg-[#F5F3EE] px-8 py-4 text-[11px] uppercase tracking-[0.24em] text-[#171717] transition-colors hover:bg-[#D9D1C5]"
            >
              <span>Discover Collection</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/heritage"
              className="inline-flex items-center justify-center border border-[#F5F3EE]/45 px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE] hover:bg-white/10"
            >
              Explore the World of MAISON
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Right Scroll Hint */}
      <div className="pointer-events-none absolute bottom-20 right-10 hidden md:flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#D9D1C5]/80">
        <span>Elegance Beyond Seasons</span>
        <span className="h-px w-10 bg-[#D9D1C5]/50" />
      </div>
    </section>
  );
};
