import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const categoryPanels = [
  {
    title: 'WOMEN',
    subtitle: 'Tailored Outerwear & Fluid Silk',
    to: '/women',
    image: '/images/editorial/split-women.webp',
  },
  {
    title: 'MEN',
    subtitle: 'Architectural Suiting & Merino',
    to: '/men',
    image: '/images/editorial/split-men.webp',
  },
  {
    title: 'STREETWEAR',
    subtitle: 'Heavyweight Jersey & Volume',
    to: '/streetwear',
    image: '/images/collections/urban-expression.webp',
  },
  {
    title: 'ACCESSORIES',
    subtitle: 'Sculpted Leather & Eyewear',
    to: '/accessories',
    image: '/images/collections/everyday-form.webp',
  },
];

export const CategoryShowcaseSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-20 md:pb-28">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
            The Wardrobe
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-normal text-[#171717]">
            Shop by Category
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {categoryPanels.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: idx * 0.08 }}
          >
            <Link
              to={cat.to}
              className="group relative block aspect-[3/4] overflow-hidden bg-[#171717]"
            >
              <img
                src={cat.image}
                alt={`${cat.title} — ${cat.subtitle}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-[#090909]/15 to-transparent transition-opacity duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#F5F3EE]">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D9D1C5]">
                  {cat.subtitle}
                </p>
                <div className="mt-1.5 flex items-center justify-between">
                  <h3 className="font-serif text-2xl sm:text-3xl tracking-wide">
                    {cat.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-[#D9D1C5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
