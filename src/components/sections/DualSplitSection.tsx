import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const DualSplitSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-20 md:pb-28">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link
          to="/women"
          className="group relative aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-[#171717]"
        >
          <img
            src="/images/editorial/split-women.webp"
            alt="Shop MAISON Women Collection"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090909]/75 via-transparent to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10 text-[#F5F3EE]">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#D9D1C5]">
              Womenswear Archive
            </span>
            <h3 className="mt-2 font-serif text-3xl sm:text-5xl font-light">
              Sculpted Fluidity
            </h3>
            <div className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-white/50 pb-1">
              <span>Shop Women</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>

        <Link
          to="/men"
          className="group relative aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-[#171717]"
        >
          <img
            src="/images/editorial/split-men.webp"
            alt="Shop MAISON Men Collection"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090909]/75 via-transparent to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10 text-[#F5F3EE]">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#D9D1C5]">
              Menswear Archive
            </span>
            <h3 className="mt-2 font-serif text-3xl sm:text-5xl font-light">
              Relaxed Precision
            </h3>
            <div className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] border-b border-white/50 pb-1">
              <span>Shop Men</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
};
