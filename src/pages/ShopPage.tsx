import React, { useMemo, useState, useEffect } from 'react';
import { products } from '../data/products';
import type { Category } from '../types';
import { ProductGrid } from '../components/product/ProductGrid';
import { FilterPanel, type FilterState } from '../components/product/FilterPanel';

interface ShopPageProps {
  title: string;
  subtitle: string;
  fixedCategory?: Category;
  onlyNew?: boolean;
  bannerImage?: string;
}

const categorySubcategories: Record<Category, { value: string; label: string }[]> = {
  women: [
    { value: 'dresses', label: 'Dresses' },
    { value: 'tops', label: 'Tops' },
    { value: 'trousers', label: 'Trousers' },
    { value: 'skirts', label: 'Skirts' },
    { value: 'outerwear', label: 'Outerwear' },
    { value: 'essentials', label: 'Essentials' },
  ],
  men: [
    { value: 'shirts', label: 'Shirts' },
    { value: 't-shirts', label: 'T-Shirts' },
    { value: 'trousers', label: 'Trousers' },
    { value: 'jackets', label: 'Jackets' },
    { value: 'blazers', label: 'Blazers' },
    { value: 'essentials', label: 'Essentials' },
  ],
  streetwear: [
    { value: 'oversized-tees', label: 'Oversized Tees' },
    { value: 'hoodies', label: 'Hoodies' },
    { value: 'sweatshirts', label: 'Sweatshirts' },
    { value: 'cargo-trousers', label: 'Cargo Trousers' },
    { value: 'essentials', label: 'Essentials' },
  ],
  accessories: [
    { value: 'bags', label: 'Bags' },
    { value: 'belts', label: 'Belts' },
    { value: 'sunglasses', label: 'Sunglasses' },
    { value: 'small-goods', label: 'Accessories' },
  ],
};

export const ShopPage: React.FC<ShopPageProps> = ({
  title,
  subtitle,
  fixedCategory,
  onlyNew = false,
  bannerImage,
}) => {
  const [filters, setFilters] = useState<FilterState>({
    category: fixedCategory ?? 'all',
    subcategory: 'all',
    size: 'all',
    color: 'all',
    priceRange: 'all',
    sort: onlyNew ? 'newest' : 'recommended',
  });

  useEffect(() => {
    setFilters({
      category: fixedCategory ?? 'all',
      subcategory: 'all',
      size: 'all',
      color: 'all',
      priceRange: 'all',
      sort: onlyNew ? 'newest' : 'recommended',
    });
  }, [fixedCategory, onlyNew]);

  const baseList = useMemo(() => {
    return products.filter((p) => {
      if (onlyNew && !p.isNew) return false;
      if (fixedCategory && p.category !== fixedCategory) return false;
      return true;
    });
  }, [fixedCategory, onlyNew]);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    baseList.forEach((p) => p.colors.forEach((c) => set.add(c.name)));
    return Array.from(set).sort();
  }, [baseList]);

  const filteredProducts = useMemo(() => {
    const result = baseList.filter((p) => {
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.subcategory !== 'all' && p.subcategory !== filters.subcategory)
        return false;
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

    const sorted = [...result];
    if (filters.sort === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (filters.sort === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else {
      sorted.sort(
        (a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller))
      );
    }
    return sorted;
  }, [baseList, filters]);

  const activeSubcategories =
    fixedCategory
      ? categorySubcategories[fixedCategory]
      : filters.category !== 'all'
      ? categorySubcategories[filters.category]
      : [];

  return (
    <div className="pt-20 md:pt-24 pb-24">
      {bannerImage && (
        <div className="relative h-52 sm:h-72 w-full overflow-hidden bg-[#171717]">
          <img
            src={bannerImage}
            alt={title}
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/75 via-[#090909]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-8 text-[#F5F3EE]">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D9D1C5]">
              Autumn / Winter 2026
            </p>
            <h1 className="mt-1 font-serif text-4xl sm:text-6xl font-light">{title}</h1>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-10 md:pt-14 space-y-8">
        {!bannerImage && (
          <div className="space-y-3 pb-4">
            <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
              MAISON Archive
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#171717]">
              {title}
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#81796F] leading-relaxed">
              {subtitle}
            </p>
          </div>
        )}

        {bannerImage && (
          <p className="max-w-2xl text-sm sm:text-base text-[#81796F] leading-relaxed">
            {subtitle}
          </p>
        )}

        <FilterPanel
          filters={filters}
          onChange={setFilters}
          totalCount={filteredProducts.length}
          hideCategoryFilter={Boolean(fixedCategory)}
          subcategories={activeSubcategories}
          availableColors={availableColors}
        />

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-4 border border-[#D9D1C5] bg-[#FFFFFF]/40">
            <h2 className="font-serif text-2xl text-[#171717]">
              No matching garments found
            </h2>
            <p className="text-sm text-[#81796F]">
              Try adjusting your size, colour, or price filter criteria.
            </p>
            <button
              type="button"
              onClick={() =>
                setFilters({
                  category: fixedCategory ?? 'all',
                  subcategory: 'all',
                  size: 'all',
                  color: 'all',
                  priceRange: 'all',
                  sort: 'recommended',
                })
              }
              className="bg-[#171717] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F5F3EE]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <ProductGrid products={filteredProducts} columns={4} />
        )}
      </div>
    </div>
  );
};
