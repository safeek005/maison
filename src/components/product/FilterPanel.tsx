import React from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Category, Size, SortOption } from '../../types';

export interface FilterState {
  category: Category | 'all';
  subcategory: string;
  size: Size | 'all';
  color: string;
  priceRange: 'all' | 'under-2500' | '2500-5000' | 'above-5000';
  sort: SortOption;
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  totalCount: number;
  hideCategoryFilter?: boolean;
  subcategories?: { value: string; label: string }[];
  availableColors: string[];
}

const sizes: (Size | 'all')[] = ['all', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
const categories: { value: Category | 'all'; label: string }[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'women', label: 'Women' },
  { value: 'men', label: 'Men' },
  { value: 'streetwear', label: 'Streetwear' },
  { value: 'accessories', label: 'Accessories' },
];

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onChange,
  totalCount,
  hideCategoryFilter = false,
  subcategories = [],
  availableColors,
}) => {
  const hasActiveFilters =
    (!hideCategoryFilter && filters.category !== 'all') ||
    filters.subcategory !== 'all' ||
    filters.size !== 'all' ||
    filters.color !== 'all' ||
    filters.priceRange !== 'all';

  const resetAll = () => {
    onChange({
      category: hideCategoryFilter ? filters.category : 'all',
      subcategory: 'all',
      size: 'all',
      color: 'all',
      priceRange: 'all',
      sort: 'recommended',
    });
  };

  return (
    <div className="space-y-6 border-y border-[#D9D1C5] py-5">
      {/* Top Bar: Subcategory Pills + Count + Sort */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 mr-2 text-[11px] uppercase tracking-[0.22em] text-[#81796F]">
            <SlidersHorizontal className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>Filter</span>
          </span>

          {!hideCategoryFilter &&
            categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() =>
                  onChange({ ...filters, category: cat.value, subcategory: 'all' })
                }
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                  filters.category === cat.value
                    ? 'border-[#171717] bg-[#171717] text-[#F5F3EE]'
                    : 'border-[#D9D1C5] text-[#171717] hover:border-[#171717]'
                }`}
              >
                {cat.label}
              </button>
            ))}

          {subcategories.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => onChange({ ...filters, subcategory: 'all' })}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                  filters.subcategory === 'all'
                    ? 'border-[#171717] bg-[#171717] text-[#F5F3EE]'
                    : 'border-[#D9D1C5] text-[#171717] hover:border-[#171717]'
                }`}
              >
                All
              </button>
              {subcategories.map((sub) => (
                <button
                  key={sub.value}
                  type="button"
                  onClick={() => onChange({ ...filters, subcategory: sub.value })}
                  className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                    filters.subcategory === sub.value
                      ? 'border-[#171717] bg-[#171717] text-[#F5F3EE]'
                      : 'border-[#D9D1C5] text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </>
          )}
        </div>

        <div className="flex items-center justify-between md:justify-end gap-5">
          <span className="text-xs text-[#81796F]">
            {totalCount} {totalCount === 1 ? 'Piece' : 'Pieces'}
          </span>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]"
            >
              Sort
            </label>
            <select
              id="sort-select"
              value={filters.sort}
              onChange={(e) =>
                onChange({ ...filters, sort: e.target.value as SortOption })
              }
              className="border border-[#D9D1C5] bg-[#F5F3EE] px-3 py-1.5 text-xs text-[#171717] focus:border-[#171717] focus:outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Secondary Controls: Size, Colour, Price */}
      <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#D9D1C5]/50">
        {/* Size */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="size-filter"
            className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]"
          >
            Size
          </label>
          <select
            id="size-filter"
            value={filters.size}
            onChange={(e) =>
              onChange({ ...filters, size: e.target.value as Size | 'all' })
            }
            className="border border-[#D9D1C5] bg-[#F5F3EE] px-3 py-1.5 text-xs text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            {sizes.map((s) => (
              <option key={s} value={s}>
                {s === 'all' ? 'All Sizes' : s}
              </option>
            ))}
          </select>
        </div>

        {/* Colour */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="color-filter"
            className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]"
          >
            Colour
          </label>
          <select
            id="color-filter"
            value={filters.color}
            onChange={(e) => onChange({ ...filters, color: e.target.value })}
            className="border border-[#D9D1C5] bg-[#F5F3EE] px-3 py-1.5 text-xs text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="all">All Colours</option>
            {availableColors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="price-filter"
            className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]"
          >
            Price
          </label>
          <select
            id="price-filter"
            value={filters.priceRange}
            onChange={(e) =>
              onChange({
                ...filters,
                priceRange: e.target.value as FilterState['priceRange'],
              })
            }
            className="border border-[#D9D1C5] bg-[#F5F3EE] px-3 py-1.5 text-xs text-[#171717] focus:border-[#171717] focus:outline-none"
          >
            <option value="all">All Prices</option>
            <option value="under-2500">Under &#8377;2,500</option>
            <option value="2500-5000">&#8377;2,500 &ndash; &#8377;5,000</option>
            <option value="above-5000">Above &#8377;5,000</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAll}
            className="ml-auto inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#81796F] transition-colors hover:text-[#171717]"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </div>
  );
};
