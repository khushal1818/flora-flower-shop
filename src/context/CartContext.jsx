import { createContext, useContext, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const CartContext = createContext();

/**
 * CartProvider
 * Manages shopping cart items, persisted to localStorage.
 * Exposes helpers to add, remove, update quantity, and compute totals.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('flora-cart', []);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (flower) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === flower.id);
      if (existing) {
        return prev.map((i) => (i.id === flower.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...flower, qty: 1 }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const clearCart = () => setItems([]);

  const { totalItems, totalPrice } = useMemo(() => {
    return items.reduce(
      (acc, item) => ({
        totalItems: acc.totalItems + item.qty,
        totalPrice: acc.totalPrice + item.qty * item.price,
      }),
      { totalItems: 0, totalPrice: 0 }
    );
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalItems,
        totalPrice,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
