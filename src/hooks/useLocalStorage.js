import { useState, useEffect } from 'react';

/**
 * useLocalStorage
 * A reusable hook that syncs React state with the browser's localStorage.
 * @param {string} key - localStorage key
 * @param {*} initialValue - fallback value if nothing is stored
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (error) {
      console.warn(`useLocalStorage: failed to read key "${key}"`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`useLocalStorage: failed to write key "${key}"`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
