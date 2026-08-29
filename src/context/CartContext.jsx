import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { getProductByIdSync as getProductById } from '../services/api.js';
import { useToast } from './ToastContext.jsx';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // items: [{ productId, quantity }] — totals are always derived from this + product data,
  // never stored separately, so they can't drift out of sync with quantities.
  const [items, setItems] = useLocalStorage('ecommerce_cart', []);
  const { showToast } = useToast();

  const addToCart = useCallback(
    (product, quantity = 1) => {
      if (!product.isActive || product.stockQuantity <= 0) {
        showToast(`${product.name} is out of stock.`, 'error');
        return;
      }
      setItems((current) => {
        const existing = current.find((i) => i.productId === product.id);
        const existingQty = existing ? existing.quantity : 0;
        const nextQty = Math.min(existingQty + quantity, product.stockQuantity);

        if (existingQty > 0 && nextQty === existingQty) {
          showToast(`You already have the maximum stock of ${product.name} in your cart.`, 'error');
          return current;
        }

        if (existing) {
          return current.map((i) => (i.productId === product.id ? { ...i, quantity: nextQty } : i));
        }
        return [...current, { productId: product.id, quantity: nextQty }];
      });
      showToast(`${product.name} added to cart.`, 'success');
    },
    [setItems, showToast]
  );

  const updateQuantity = useCallback(
    (productId, quantity) => {
      const product = getProductById(productId);
      const max = product ? product.stockQuantity : 99;
      setItems((current) =>
        current.map((i) =>
          i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(quantity, max)) } : i
        )
      );
    },
    [setItems]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setItems((current) => current.filter((i) => i.productId !== productId));
    },
    [setItems]
  );

  const clearCart = useCallback(() => setItems([]), [setItems]);

  // Derived data — computed fresh from items + live product records every render.
  const detailedItems = useMemo(
    () =>
      items
        .map((i) => {
          const product = getProductById(i.productId);
          if (!product) return null;
          const quantity = Math.min(i.quantity, product.stockQuantity || i.quantity);
          return {
            ...i,
            quantity,
            product,
            subtotal: Number((product.price * quantity).toFixed(2)),
          };
        })
        .filter(Boolean),
    [items]
  );

  const itemCount = useMemo(() => detailedItems.reduce((sum, i) => sum + i.quantity, 0), [detailedItems]);
  const total = useMemo(
    () => Number(detailedItems.reduce((sum, i) => sum + i.subtotal, 0).toFixed(2)),
    [detailedItems]
  );

  const value = useMemo(
    () => ({
      items: detailedItems,
      itemCount,
      total,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [detailedItems, itemCount, total, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
