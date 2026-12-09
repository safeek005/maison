import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { UIProvider } from './context/UIContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { HeritagePage } from './pages/HeritagePage';
import { LookbookPage } from './pages/LookbookPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <WishlistProvider>
          <UIProvider>
            <BrowserRouter>
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route
                    path="/shop"
                    element={
                      <ShopPage
                        title="Shop All"
                        subtitle="The complete MAISON Autumn / Winter 2026 wardrobe — tailored outerwear, natural knitwear, architectural streetwear, and leather goods."
                      />
                    }
                  />
                  <Route
                    path="/new-arrivals"
                    element={
                      <ShopPage
                        title="New Arrivals"
                        subtitle="Newly introduced seasonal silhouettes crafted in fine virgin wool, brushed twill, and heavyweight organic jersey."
                        onlyNew
                      />
                    }
                  />
                  <Route
                    path="/women"
                    element={
                      <ShopPage
                        title="Women"
                        subtitle="Sculpted silk dresses, double-faced wool coats, crisp organic shirting, and fluid tailored trousers."
                        fixedCategory="women"
                        bannerImage="/images/editorial/split-women.webp"
                      />
                    }
                  />
                  <Route
                    path="/men"
                    element={
                      <ShopPage
                        title="Men"
                        subtitle="Unstructured tailoring, heavyweight merino layers, crisp poplin shirts, and elongated overcoats."
                        fixedCategory="men"
                        bannerImage="/images/editorial/split-men.webp"
                      />
                    }
                  />
                  <Route
                    path="/streetwear"
                    element={
                      <ShopPage
                        title="Streetwear"
                        subtitle="Urban Expression — heavyweight 480gsm French terry hoodies, boxy drop-shoulder tees, and articulated cargo forms."
                        fixedCategory="streetwear"
                        bannerImage="/images/collections/urban-expression.webp"
                      />
                    }
                  />
                  <Route
                    path="/accessories"
                    element={
                      <ShopPage
                        title="Accessories"
                        subtitle="Full-grain vegetable-tanned bags, sculptural acetate eyewear, and minimalist finishing pieces."
                        fixedCategory="accessories"
                        bannerImage="/images/collections/everyday-form.webp"
                      />
                    }
                  />
                  <Route path="/collections" element={<CollectionsPage />} />
                  <Route path="/product/:id" element={<ProductDetailPage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                  <Route path="/heritage" element={<HeritagePage />} />
                  <Route path="/lookbook" element={<LookbookPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/privacy" element={<PolicyPage mode="privacy" />} />
                  <Route path="/terms" element={<PolicyPage mode="terms" />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Layout>
            </BrowserRouter>
          </UIProvider>
        </WishlistProvider>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
