import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 pt-24 text-center space-y-5">
      <span className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
        Error 404
      </span>
      <h1 className="font-serif text-5xl sm:text-6xl text-[#171717]">
        Page Not Found
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-[#81796F]">
        The archive entry or silhouette you are seeking could not be located.
      </p>
      <Link
        to="/"
        className="bg-[#171717] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE] transition-colors hover:bg-[#090909]"
      >
        Return to MAISON
      </Link>
    </div>
  );
};
