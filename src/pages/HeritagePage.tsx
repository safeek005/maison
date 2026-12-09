import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const timeline = [
  {
    year: '2019',
    title: 'Founding Monograph',
    body: 'Established as an independent design studio dedicated to unhurried tailoring, quiet colour theory, and natural fibre integrity.',
  },
  {
    year: '2021',
    title: 'Material Discipline',
    body: 'Partnered with heritage mills for traceable virgin wool, GOTS-certified organic cotton poplin, and heavyweight 480gsm French terry.',
  },
  {
    year: '2024',
    title: 'Architectural Streetwear',
    body: 'Introduced Urban Expression — translating classical tailoring proportions into relaxed everyday jerseys and structured cargos.',
  },
  {
    year: '2026',
    title: 'Autumn / Winter Collection IV',
    body: 'A unified international wardrobe built around timeless silhouettes, tactile restraint, and enduring craftsmanship.',
  },
];

const pillars = [
  {
    number: '01',
    title: 'Considered Silhouettes',
    copy: 'Every shoulder seam, lapel roll, and trouser pleat is calibrated for natural movement rather than seasonal spectacle.',
  },
  {
    number: '02',
    title: 'Noble Fibres',
    copy: 'We prioritize breathable wool, mulberry silk, combed organic cotton, and vegetable-tanned leathers that age with grace.',
  },
  {
    number: '03',
    title: 'Quiet Permanence',
    copy: 'Restrained neutral tones — charcoal, limestone, warm beige, and stone — allow every piece to integrate seamlessly across years.',
  },
];

export const HeritagePage: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <div className="pt-20 md:pt-24">
      {/* Editorial Hero */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-14 md:py-20">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl space-y-5"
        >
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
            About MAISON &middot; House Philosophy
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] text-[#171717]">
            OUR PHILOSOPHY
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#81796F]">
            MAISON is built around the belief that true style transcends seasons. We create a
            considered wardrobe through refined silhouettes, thoughtful details, and timeless
            design.
          </p>
        </motion.div>

        <div className="mt-12 aspect-[16/9] w-full overflow-hidden bg-[#171717]">
          <img
            src="/images/editorial/heritage-atelier.webp"
            alt="MAISON Atelier cutting table with rolls of neutral wool and cashmere"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Three Pillars */}
      <section className="border-y border-[#D9D1C5] bg-[#FFFFFF]/55 py-20 md:py-28 px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
              Craftsmanship &amp; Intention
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-[#171717]">
              Design Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {pillars.map((pillar) => (
              <div key={pillar.number} className="space-y-4 border-t border-[#D9D1C5] pt-6">
                <span className="text-xs font-mono text-[#81796F]">{pillar.number}</span>
                <h3 className="font-serif text-2xl text-[#171717]">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-[#81796F]">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Craft Story */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[4/5] overflow-hidden bg-[#D9D1C5]/30">
            <img
              src="/images/collections/defined-by-details.webp"
              alt="Tailored charcoal wool garments from MAISON"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6 lg:pl-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
              Quality &amp; Discipline
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight text-[#171717]">
              Elegance Beyond Seasons
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#81796F]">
              Rather than chasing disposable micro-trends, our pattern makers refine the same
              essential architectures season after season. A structured overcoat cut to layer
              effortlessly over fine merino; a heavyweight jersey milled to hold its architectural
              drape after years of wear.
            </p>
            <p className="text-sm leading-relaxed text-[#81796F]">
              Presented as a flagship digital luxury experience designed and engineered by{' '}
              <strong className="text-[#171717] font-medium">SEVONA</strong>.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-3 bg-[#171717] px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
              >
                <span>Explore the Archive</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#171717] text-[#F5F3EE] py-20 md:py-28 px-6 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A8A39B]">Chronicle</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl">House Timeline</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {timeline.map((item) => (
              <div key={item.year} className="border-t border-white/15 pt-6 space-y-3">
                <span className="font-serif text-3xl text-[#D9D1C5]">{item.year}</span>
                <h3 className="text-sm uppercase tracking-[0.18em] text-[#F5F3EE]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A8A39B]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
