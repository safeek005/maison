import React from 'react';
import { Link } from 'react-router-dom';

export const LeftSidebar: React.FC = () => {
  return (
    <aside
      aria-label="Seasonal Campaign Indicator"
      className="fixed left-0 top-0 bottom-0 z-30 hidden lg:flex w-12 flex-col items-center justify-between bg-[#171717] pt-24 pb-8 text-[#F5F3EE] border-r border-white/10"
    >
      <Link
        to="/collections"
        className="text-[9px] uppercase tracking-[0.3em] text-[#A8A39B] transition-colors hover:text-[#F5F3EE] [writing-mode:vertical-rl] rotate-180"
      >
        COLLECTION IV
      </Link>

      <div className="flex flex-col items-center gap-5">
        <span className="h-10 w-px bg-[#81796F]/50" />
        <span className="text-[10px] uppercase tracking-[0.38em] text-[#F5F3EE] [writing-mode:vertical-rl] rotate-180">
          AUTUMN / WINTER 2026
        </span>
        <span className="h-10 w-px bg-[#81796F]/50" />
      </div>

      <Link
        to="/lookbook"
        className="text-[9px] uppercase tracking-[0.3em] text-[#A8A39B] transition-colors hover:text-[#F5F3EE] [writing-mode:vertical-rl] rotate-180"
      >
        SEVONA DEMO
      </Link>
    </aside>
  );
};
