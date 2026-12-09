import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { LeftSidebar } from './LeftSidebar';
import { Footer } from './Footer';
import { MobileMenu } from '../navigation/MobileMenu';
import { CartDrawer } from '../cart/CartDrawer';
import { SearchOverlay } from '../search/SearchOverlay';
import { AccountModal } from '../common/AccountModal';
import { Toast } from '../common/Toast';
import { WhatsAppButton } from '../common/WhatsAppButton';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#171717]">
      <Header />
      <LeftSidebar />
      <MobileMenu />
      <CartDrawer />
      <SearchOverlay />
      <AccountModal />
      <Toast />
      <WhatsAppButton />

      <main className="flex-1 lg:pl-12">{children}</main>

      <Footer />
    </div>
  );
};
