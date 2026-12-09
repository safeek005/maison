import React, { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CartItem, Product, ProductColor, Size } from '../types';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  shipping: number;
  total: number;
  addItem: (product: Product, size: Size, color: ProductColor, quantity?: number) => void;
  updateQuantity: (productId: string, size: Size, colorName: string, quantity: number) => void;
  removeItem: (productId: string, size: Size, colorName: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 5000;
const STANDARD_SHIPPING = 250;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useLocalStorage<CartItem[]>('maison_cart_v1', []);

  const addItem = (product: Product, size: Size, color: ProductColor, quantity = 1) => {
    if (quantity < 1) return;
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.size === size &&
          item.color.name === color.name
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: Math.min(10, next[existingIndex].quantity + quantity),
        };
        return next;
      }

      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          category: product.category,
          size,
          color,
          quantity: Math.min(10, quantity),
        },
      ];
    });
  };

  const updateQuantity = (
    productId: string,
    size: Size,
    colorName: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeItem(productId, size, colorName);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.size === size &&
        item.color.name === colorName
          ? { ...item, quantity: Math.min(10, quantity) }
          : item
      )
    );
  };

  const removeItem = (productId: string, size: Size, colorName: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.size === size &&
            item.color.name === colorName
          )
      )
    );
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping =
      subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    const total = subtotal + shipping;
    return { totalItems, subtotal, shipping, total };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        ...summary,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
