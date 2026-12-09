import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import type { Product, Size } from '../../types';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { formatINR } from '../../utils/format';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, priority = false }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addItem } = useCart();
  const { openCart, showToast } = useUI();

  const [hovered, setHovered] = useState(false);
  const [selectedSize, setSelectedSize] = useState<Size>(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [showQuickSizes, setShowQuickSizes] = useState(false);
  const [imgError, setImgError] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e: React.MouseEvent, size: Size) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem(product, size, product.colors[0], 1);
    setShowQuickSizes(false);
    openCart();
    showToast(`Added ${product.name} (${size}) to bag`);
  };

  return (
    <article
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setShowQuickSizes(false);
      }}
    >
      {/* Image Wrapper */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#D9D1C5]/35">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          {!imgError ? (
            <>
              <img
                src={primaryImage}
                alt={`${product.name} — ${product.category}`}
                loading={priority ? 'eager' : 'lazy'}
                onError={() => setImgError(true)}
                className={`h-full w-full object-cover object-center transition-all duration-700 ease-out ${
                  hovered && secondaryImage !== primaryImage
                    ? 'opacity-0 scale-105'
                    : 'opacity-100 group-hover:scale-[1.03]'
                }`}
              />
              {secondaryImage !== primaryImage && (
                <img
                  src={secondaryImage}
                  alt={`${product.name} alternate view`}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
                    hovered ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-100'
                  }`}
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#D9D1C5]/40 p-4 text-center">
              <span className="font-serif text-lg tracking-widest uppercase text-[#81796F]">
                MAISON
              </span>
              <span className="mt-1 text-xs text-[#81796F]">{product.name}</span>
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-[#171717] px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-[#F5F3EE]">
              New
            </span>
          )}
          {!product.isNew && product.isBestseller && (
            <span className="bg-[#F5F3EE]/95 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-[#171717]">
              Bestseller
            </span>
          )}
          {!product.inStock && (
            <span className="bg-[#81796F] px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-[#F5F3EE]">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
            showToast(
              wishlisted
                ? `Removed ${product.name} from wishlist`
                : `Saved ${product.name} to wishlist`
            );
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center bg-[#F5F3EE]/85 backdrop-blur-xs text-[#171717] transition-all hover:bg-[#171717] hover:text-[#F5F3EE]"
        >
          <Heart
            className={`h-3.5 w-3.5 stroke-[1.5] ${wishlisted ? 'fill-current' : ''}`}
          />
        </button>

        {/* Quick Add Overlay */}
        {product.inStock && (
          <div className="absolute inset-x-3 bottom-3 z-10">
            {!showQuickSizes ? (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (product.sizes.length === 1) {
                    handleQuickAdd(e, product.sizes[0]);
                  } else {
                    setShowQuickSizes(true);
                  }
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#F5F3EE]/95 backdrop-blur-xs py-2.5 text-[10px] uppercase tracking-[0.22em] text-[#171717] opacity-100 md:opacity-0 transition-all duration-300 md:group-hover:opacity-100 hover:bg-[#171717] hover:text-[#F5F3EE]"
              >
                <Plus className="h-3 w-3 stroke-[1.6]" />
                <span>Quick Add</span>
              </button>
            ) : (
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="bg-[#F5F3EE]/98 backdrop-blur-sm border border-[#D9D1C5] p-2.5 shadow-md"
              >
                <p className="mb-2 text-center text-[9px] uppercase tracking-[0.22em] text-[#81796F]">
                  Select Size
                </p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={(e) => {
                        setSelectedSize(size);
                        handleQuickAdd(e, size);
                      }}
                      className={`min-w-8 px-2 py-1 text-[10px] uppercase tracking-wider border transition-colors ${
                        selectedSize === size
                          ? 'border-[#171717] bg-[#171717] text-[#F5F3EE]'
                          : 'border-[#D9D1C5] text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]">
            {product.category}
          </span>
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 3).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-2.5 w-2.5 rounded-full border border-[#81796F]/40"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="font-serif text-lg leading-snug text-[#171717] transition-opacity hover:opacity-70"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-2.5 text-sm">
          <span className="font-medium text-[#171717]">{formatINR(product.price)}</span>
          {product.previousPrice && (
            <span className="text-xs text-[#81796F] line-through">
              {formatINR(product.previousPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
