import React from 'react';
import { collections } from '../data/collections';
import { products } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';

export const CollectionsPage: React.FC = () => {
  return (
    <div className="pt-20 md:pt-24 pb-24">
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-12 md:py-16 border-b border-[#D9D1C5]">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
          Curated Edits &middot; Autumn / Winter 2026
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-light text-[#171717]">
          COLLECTIONS
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#81796F] leading-relaxed">
          Five cohesive wardrobe chapters built around enduring tailoring, relaxed essentials,
          and architectural streetwear proportions.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {collections.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="border border-[#D9D1C5] px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F5F3EE]"
            >
              {c.name}
            </a>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 divide-y divide-[#D9D1C5]">
        {collections.map((col) => {
          const colProducts = products.filter((p) => p.collection === col.name);
          return (
            <section key={col.id} id={col.id} className="py-16 md:py-24 scroll-mt-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
                <div className="lg:col-span-5 aspect-[3/4] overflow-hidden bg-[#D9D1C5]/30">
                  <img
                    src={col.image}
                    alt={col.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 space-y-5 lg:pl-8">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
                    {col.season}
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl text-[#171717]">
                    {col.name}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#81796F]">
                    {col.subtitle}
                  </p>
                  <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#171717]/80">
                    {col.description}
                  </p>
                  <p className="text-xs text-[#81796F]">
                    {colProducts.length} Featured Pieces in Archive
                  </p>
                </div>
              </div>

              <ProductGrid products={colProducts} columns={4} />
            </section>
          );
        })}
      </div>
    </div>
  );
};
