import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import { formatINR } from '../utils/format';

export const WishlistPage: React.FC = () => {
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const { openCart, showToast } = useUI();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleMoveToBag = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product || !product.inStock) return;
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    addItem(product, defaultSize, product.colors[0], 1);
    removeFromWishlist(product.id);
    openCart();
    showToast(`Moved ${product.name} (${defaultSize}) to bag`);
  };

  return (
    <div className="pt-20 md:pt-24 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-10 space-y-10">
        <div className="border-b border-[#D9D1C5] pb-8">
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#81796F]">
            Saved Selection
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-[#171717]">
            Wishlist ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center space-y-5 border border-[#D9D1C5] bg-[#FFFFFF]/45">
            <Heart className="mx-auto h-7 w-7 stroke-[1.3] text-[#81796F]" />
            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-[#171717]">Your wishlist is empty</h2>
              <p className="mx-auto max-w-md text-sm text-[#81796F]">
                Save your preferred silhouettes and seasonal pieces here for quick access.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-[#171717] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {savedProducts.map((product) => (
              <article key={product.id} className="flex flex-col border border-[#D9D1C5] bg-[#FFFFFF]/50">
                <Link
                  to={`/product/${product.id}`}
                  className="aspect-[3/4] overflow-hidden bg-[#D9D1C5]/30"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-4 space-y-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#81796F]">
                      {product.category}
                    </span>
                    <Link
                      to={`/product/${product.id}`}
                      className="mt-1 block font-serif text-lg text-[#171717] hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 text-sm font-medium">{formatINR(product.price)}</p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => handleMoveToBag(product.id)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#171717] py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE] transition-colors hover:bg-[#090909] disabled:bg-[#A8A39B]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{product.inStock ? 'Move to Bag' : 'Sold Out'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromWishlist(product.id);
                        showToast(`Removed ${product.name} from wishlist`);
                      }}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="border border-[#D9D1C5] px-3 text-[#81796F] hover:border-[#171717] hover:text-[#171717]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
