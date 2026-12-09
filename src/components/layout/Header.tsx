import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useUI } from '../../context/UIContext';

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  const { totalItems } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { openCart, openSearch, openMobileMenu, openAccount } = useUI();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isTransparent
          ? 'bg-transparent text-[#F5F3EE] border-b border-white/10'
          : 'bg-[#F5F3EE]/95 backdrop-blur-md text-[#171717] border-b border-[#D9D1C5]/70'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-[1600px] items-center justify-between px-4 sm:px-8 lg:pl-20 lg:pr-12">
        {/* Mobile menu trigger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="p-2 -ml-2 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Desktop Left Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-9">
          <Link
            to="/"
            className={`text-[11px] uppercase tracking-[0.24em] transition-opacity hover:opacity-60 ${
              pathname === '/' ? 'underline underline-offset-8 decoration-1' : ''
            }`}
          >
            HOME
          </Link>
          <div className="group relative">
            <Link
              to="/shop"
              className={`text-[11px] uppercase tracking-[0.24em] transition-opacity hover:opacity-60 ${
                pathname.startsWith('/shop') ||
                ['/women', '/men', '/streetwear', '/accessories', '/new-arrivals'].includes(pathname)
                  ? 'underline underline-offset-8 decoration-1'
                  : ''
              }`}
            >
              SHOP
            </Link>
            {/* Refined Dropdown */}
            <div className="pointer-events-none absolute left-0 top-full pt-4 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100">
              <div className="w-56 border border-[#D9D1C5] bg-[#F5F3EE] p-5 text-[#171717] shadow-sm">
                <ul className="space-y-3 text-[11px] uppercase tracking-[0.2em]">
                  <li>
                    <Link to="/shop" className="block transition-opacity hover:opacity-55">
                      Shop All
                    </Link>
                  </li>
                  <li>
                    <Link to="/new-arrivals" className="block transition-opacity hover:opacity-55">
                      New Arrivals
                    </Link>
                  </li>
                  <li>
                    <Link to="/women" className="block transition-opacity hover:opacity-55">
                      Women
                    </Link>
                  </li>
                  <li>
                    <Link to="/men" className="block transition-opacity hover:opacity-55">
                      Men
                    </Link>
                  </li>
                  <li>
                    <Link to="/streetwear" className="block transition-opacity hover:opacity-55">
                      Streetwear
                    </Link>
                  </li>
                  <li>
                    <Link to="/accessories" className="block transition-opacity hover:opacity-55">
                      Accessories
                    </Link>
                  </li>
                  <li className="border-t border-[#D9D1C5] pt-3">
                    <Link to="/collections" className="block transition-opacity hover:opacity-55">
                      Collections
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <Link
            to="/heritage"
            className={`text-[11px] uppercase tracking-[0.24em] transition-opacity hover:opacity-60 ${
              pathname === '/heritage' ? 'underline underline-offset-8 decoration-1' : ''
            }`}
          >
            HERITAGE
          </Link>
          <Link
            to="/lookbook"
            className={`text-[11px] uppercase tracking-[0.24em] transition-opacity hover:opacity-60 ${
              pathname === '/lookbook' ? 'underline underline-offset-8 decoration-1' : ''
            }`}
          >
            LOOKBOOK
          </Link>
        </nav>

        {/* Center Brand Wordmark */}
        <Link
          to="/"
          aria-label="MAISON Homepage"
          className="absolute left-1/2 -translate-x-1/2 font-serif text-xl sm:text-[28px] font-medium tracking-[0.22em] sm:tracking-[0.28em] uppercase transition-opacity hover:opacity-80"
        >
          MAISON
        </Link>

        {/* Right Minimal Icons */}
        <div className="flex items-center gap-2 sm:gap-5">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search catalog"
            className="p-1.5 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <Search className="h-[18px] w-[18px] stroke-[1.4]" />
          </button>

          <button
            type="button"
            onClick={openAccount}
            aria-label="Client account"
            className="hidden sm:inline-flex p-1.5 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <User className="h-[18px] w-[18px] stroke-[1.4]" />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} items)`}
            className="relative p-1.5 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <Heart className="h-[18px] w-[18px] stroke-[1.4]" />
            {wishlistCount > 0 && (
              <span
                className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-medium ${
                  isTransparent
                    ? 'bg-[#F5F3EE] text-[#171717]'
                    : 'bg-[#171717] text-[#F5F3EE]'
                }`}
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag (${totalItems} items)`}
            className="relative flex items-center gap-1.5 p-1.5 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            <ShoppingBag className="h-[18px] w-[18px] stroke-[1.4]" />
            <span className="text-[11px] tracking-[0.12em] font-medium">
              {totalItems > 0 ? totalItems : ''}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
