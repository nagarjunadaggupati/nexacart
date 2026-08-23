import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('nexcart-cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedItems, setSavedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('nexcart-saved');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('nexcart-cart', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('nexcart-saved', JSON.stringify(savedItems));
  }, [savedItems]);

  const addToCart = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, originalPrice: product.originalPrice, image: product.images[0], quantity, brand: product.brand }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    if (quantity < 1) return;
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }, []);

  const saveForLater = useCallback((id) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) {
        setSavedItems((s) => (s.find((si) => si.id === id) ? s : [...s, { ...item, quantity: 1 }]));
      }
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const moveToCart = useCallback((id) => {
    setSavedItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item) {
        setItems((c) => {
          const existing = c.find((ci) => ci.id === id);
          if (existing) {
            return c.map((ci) => (ci.id === id ? { ...ci, quantity: ci.quantity + 1 } : ci));
          }
          return [...c, { ...item, quantity: 1 }];
        });
      }
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const removeFromSaved = useCallback((id) => {
    setSavedItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalMRP = items.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalDiscount = totalMRP - totalPrice;

  const value = {
    items, savedItems, addToCart, removeFromCart, updateQuantity,
    saveForLater, moveToCart, removeFromSaved, clearCart,
    cartCount, totalMRP, totalPrice, totalDiscount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
