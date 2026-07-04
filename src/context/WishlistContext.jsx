import { createContext, useContext, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const WishlistContext = createContext();

/**
 * WishlistProvider
 * Manages the user's wishlist of favorite flowers, persisted to localStorage.
 */
export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage('flora-wishlist', []);
  const [isOpen, setIsOpen] = useState(false);

  const toggleWishlist = (flower) => {
    setWishlist((prev) => {
      const exists = prev.find((i) => i.id === flower.id);
      if (exists) return prev.filter((i) => i.id !== flower.id);
      return [...prev, flower];
    });
  };

  const isWishlisted = (id) => wishlist.some((i) => i.id === id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted, isOpen, setIsOpen }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
