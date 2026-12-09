import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { lookbookEntries } from '../../data/lookbook';

export const LookbookPreviewSection: React.FC = () => {
  const preview = lookbookEntries.slice(0, 4);

  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 md:py-28">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#D9D1C5] mb-12">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
            Editorial Stories
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal text-[#171717]">
            The Lookbook
          </h2>
        </div>
        <Link
          to="/lookbook"
          className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#171717] transition-opacity hover:opacity-65"
        >
          <span>Open Full Monograph</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <Link
          to="/lookbook"
          className="group md:col-span-5 block space-y-3"
        >
          <div className="aspect-[3/4] overflow-hidden bg-[#D9D1C5]/30">
            <img
              src={preview[0].image}
              alt={preview[0].title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <span className="font-serif text-xl">{preview[0].title}</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#81796F]">
              Look {preview[0].number}
            </span>
          </div>
        </Link>

        <Link
          to="/lookbook"
          className="group md:col-span-4 md:mt-14 block space-y-3"
        >
          <div className="aspect-[3/4] overflow-hidden bg-[#D9D1C5]/30">
            <img
              src={preview[1].image}
              alt={preview[1].title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <span className="font-serif text-xl">{preview[1].title}</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#81796F]">
              Look {preview[1].number}
            </span>
          </div>
        </Link>

        <Link
          to="/lookbook"
          className="group md:col-span-3 md:mt-28 block space-y-3"
        >
          <div className="aspect-[3/4] overflow-hidden bg-[#D9D1C5]/30">
            <img
              src={preview[3].image}
              alt={preview[3].title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <span className="font-serif text-xl">{preview[3].title}</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#81796F]">
              Look {preview[3].number}
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
};
