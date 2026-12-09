import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { products } from '../../data/products';
import { formatINR } from '../../utils/format';

const quickQueries = [
  'Cashmere',
  'Tailored Blazer',
  'Oversized',
  'Trench',
  'Leather Bag',
  'Merino',
];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-[#090909]/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Search MAISON Catalog"
            className="fixed top-0 left-0 right-0 z-50 bg-[#F5F3EE] text-[#171717] border-b border-[#D9D1C5] shadow-xl"
          >
            <div className="mx-auto max-w-5xl px-6 py-8 sm:py-10">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#81796F]">
                  Search Archive
                </span>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-2 -mr-2 text-[#171717] transition-opacity hover:opacity-60"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center border-b border-[#171717] pb-3"
              >
                <Search className="h-5 w-5 stroke-[1.4] text-[#81796F] mr-4" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search silhouettes, tailoring, cashmere, leather goods..."
                  className="w-full bg-transparent font-serif text-xl sm:text-3xl text-[#171717] placeholder:text-[#A8A39B] focus:outline-none"
                />
                {query.trim() && (
                  <button
                    type="submit"
                    className="ml-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] shrink-0 hover:opacity-65"
                  >
                    <span>View All</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>

              {/* Suggestions or Results */}
              {!query.trim() ? (
                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#81796F] mb-3">
                    Curated Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickQueries.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                        className="border border-[#D9D1C5] px-4 py-1.5 text-xs tracking-wide text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F5F3EE]"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="mt-8 py-6 text-center">
                  <p className="font-serif text-xl text-[#171717]">
                    No pieces found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-[#81796F]">
                    Try searching for coats, blazers, trousers, hoodies, or leather bags.
                  </p>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={closeSearch}
                      className="group space-y-2"
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#D9D1C5]/30">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <h4 className="text-xs font-medium text-[#171717] line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="text-xs text-[#81796F]">{formatINR(product.price)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
