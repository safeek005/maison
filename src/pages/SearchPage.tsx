import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { products } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import { FilterPanel, type FilterState } from '../components/product/FilterPanel';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    subcategory: 'all',
    size: 'all',
    color: 'all',
    priceRange: 'all',
    sort: 'recommended',
  });

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.colors.forEach((c) => set.add(c.name)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (q) {
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.size !== 'all' && !p.sizes.includes(filters.size)) return false;
      if (
        filters.color !== 'all' &&
        !p.colors.some((c) => c.name === filters.color)
      )
        return false;
      if (filters.priceRange === 'under-2500' && p.price >= 2500) return false;
      if (
        filters.priceRange === '2500-5000' &&
        (p.price < 2500 || p.price > 5000)
      )
        return false;
      if (filters.priceRange === 'above-5000' && p.price <= 5000) return false;
      return true;
    });

    const sorted = [...list];
    if (filters.sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (filters.sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (filters.sort === 'newest')
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return sorted;
  }, [query, filters]);

  const handleSearchChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="pt-20 md:pt-24 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-10 space-y-8">
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
            Archive Search
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#171717]">
            Search MAISON
          </h1>

          <div className="mt-6 flex items-center border-b border-[#171717] pb-3 max-w-2xl">
            <Search className="h-5 w-5 text-[#81796F] mr-3" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search coats, blazers, silk dresses, hoodies, accessories..."
              aria-label="Search products"
              className="w-full bg-transparent font-serif text-2xl text-[#171717] placeholder:text-[#A8A39B] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search query"
                className="p-1 text-[#81796F] hover:text-[#171717]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <FilterPanel
          filters={filters}
          onChange={setFilters}
          totalCount={filtered.length}
          availableColors={availableColors}
        />

        {filtered.length === 0 ? (
          <div className="py-20 text-center border border-[#D9D1C5] bg-[#FFFFFF]/40 space-y-3">
            <h2 className="font-serif text-2xl text-[#171717]">No results found</h2>
            <p className="text-sm text-[#81796F]">
              No garments matched &ldquo;{query}&rdquo;. Try broadening your search or filters.
            </p>
          </div>
        ) : (
          <ProductGrid products={filtered} columns={4} />
        )}
      </div>
    </div>
  );
};
