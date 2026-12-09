import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, Ruler, Truck, ShieldCheck, ChevronDown, ArrowLeft } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import { formatINR, capitalizeWords } from '../utils/format';
import { ProductGrid } from '../components/product/ProductGrid';
import { SizeGuideModal } from '../components/product/SizeGuideModal';
import type { ProductColor, Size } from '../types';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { openCart, showToast } = useUI();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'details' | 'material' | 'shipping'>(
    'details'
  );

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : null);
      setSelectedColor(product.colors[0]);
      setQuantity(1);
      setSizeError(false);
    }
  }, [product]);

  const related = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          (p.category === product.category || p.collection === product.collection)
      )
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="pt-32 pb-28 px-6 text-center space-y-5">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
          Archive Error
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#171717]">
          Piece Not Found
        </h1>
        <p className="text-sm text-[#81796F]">
          The requested garment is no longer available or the product identifier is invalid.
        </p>
        <Link
          to="/shop"
          className="inline-block bg-[#171717] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE]"
        >
          Browse All Pieces
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const currentColor = selectedColor ?? product.colors[0];

  const handleAddToBag = () => {
    if (!product.inStock) return;
    if (!selectedSize) {
      setSizeError(true);
      showToast('Please select a size before adding to bag.');
      return;
    }
    addItem(product, selectedSize, currentColor, quantity);
    openCart();
    showToast(`Added ${product.name} (${selectedSize}) to bag`);
  };

  return (
    <div className="pt-20 md:pt-24 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#81796F]">
          <Link to="/shop" className="inline-flex items-center gap-1.5 hover:text-[#171717]">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Shop</span>
          </Link>
          <span>/</span>
          <Link to={`/${product.category}`} className="capitalize hover:text-[#171717]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#171717] truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-3 overflow-x-auto md:w-22 shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View angle ${idx + 1}`}
                  className={`aspect-[3/4] w-18 md:w-full shrink-0 overflow-hidden border transition-colors ${
                    activeImage === idx
                      ? 'border-[#171717]'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex-1 aspect-[3/4] overflow-hidden bg-[#D9D1C5]/30">
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-2 border-b border-[#D9D1C5] pb-6">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-[#81796F]">
                <span>{product.collection}</span>
                <span>&middot;</span>
                <span>{capitalizeWords(product.subcategory)}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#171717]">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-xl font-medium text-[#171717]">
                  {formatINR(product.price)}
                </span>
                {product.previousPrice && (
                  <span className="text-sm text-[#81796F] line-through">
                    {formatINR(product.previousPrice)}
                  </span>
                )}
                <span className="text-[11px] text-[#81796F]">Inclusive of all taxes</span>
              </div>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#171717]/85">
              {product.description}
            </p>

            {/* Colour Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.2em] text-[#81796F]">Colour</span>
                <span className="font-medium text-[#171717]">{currentColor.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select colour ${color.name}`}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                      currentColor.name === color.name
                        ? 'border-[#171717] scale-110'
                        : 'border-transparent hover:border-[#81796F]'
                    }`}
                  >
                    <span
                      className="h-6 w-6 rounded-full border border-[#81796F]/30"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`uppercase tracking-[0.2em] ${
                    sizeError ? 'text-red-700 font-medium' : 'text-[#81796F]'
                  }`}
                >
                  {sizeError ? 'Please Select a Size' : 'Select Size'}
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#171717] underline underline-offset-4 hover:opacity-65"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`py-3 text-xs uppercase tracking-wider border transition-colors ${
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

            {/* Quantity & Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <div className="inline-flex items-center border border-[#D9D1C5] bg-[#FFFFFF]/60">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-3.5 text-[#171717] hover:bg-[#D9D1C5]/40"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="px-3.5 py-3.5 text-[#171717] hover:bg-[#D9D1C5]/40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={handleAddToBag}
                  className={`flex-1 py-4 text-[11px] uppercase tracking-[0.24em] transition-colors ${
                    product.inStock
                      ? 'bg-[#171717] text-[#F5F3EE] hover:bg-[#090909]'
                      : 'bg-[#A8A39B] text-[#F5F3EE] cursor-not-allowed'
                  }`}
                >
                  {product.inStock ? 'Add to Shopping Bag' : 'Currently Unavailable'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    toggleWishlist(product.id);
                    showToast(
                      wishlisted
                        ? `Removed ${product.name} from wishlist`
                        : `Saved ${product.name} to wishlist`
                    );
                  }}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="flex items-center justify-center border border-[#D9D1C5] px-4 transition-colors hover:border-[#171717]"
                >
                  <Heart
                    className={`h-4 w-4 stroke-[1.5] ${wishlisted ? 'fill-current' : ''}`}
                  />
                </button>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-[#D9D1C5] border-y border-[#D9D1C5] pt-1">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'details' ? 'material' : 'details')
                  }
                  className="flex w-full items-center justify-between py-4 text-left text-xs uppercase tracking-[0.22em]"
                >
                  <span>Product Details</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === 'details' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'details' && (
                  <ul className="pb-4 space-y-1.5 text-sm text-[#81796F] list-disc pl-4">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('material')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs uppercase tracking-[0.22em]"
                >
                  <span>Material &amp; Care</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === 'material' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'material' && (
                  <div className="pb-4 space-y-2 text-sm text-[#81796F]">
                    <p>
                      <strong className="text-[#171717] font-medium">Composition:</strong>{' '}
                      {product.material}
                    </p>
                    <p>
                      <strong className="text-[#171717] font-medium">Care:</strong>{' '}
                      {product.care}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('shipping')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs uppercase tracking-[0.22em]"
                >
                  <span>Shipping &amp; Demo Information</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-4 space-y-2.5 text-sm text-[#81796F]">
                    <div className="flex items-start gap-2.5">
                      <Truck className="h-4 w-4 mt-0.5 shrink-0 text-[#171717]" />
                      <p>
                        Complimentary shipping on orders of &#8377;5,000 or more. Standard
                        delivery in 3&ndash;5 business days (Demo Simulation).
                      </p>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0 text-[#171717]" />
                      <p>
                        Fictional demonstration garment created for the MAISON flagship by
                        SEVONA.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24 pt-14 border-t border-[#D9D1C5]">
            <div className="mb-10">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#81796F]">
                Complete the Silhouette
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#171717]">
                You May Also Consider
              </h2>
            </div>
            <ProductGrid products={related} columns={4} />
          </section>
        )}
      </div>

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
};
