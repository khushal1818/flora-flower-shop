import { createContext, useContext, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const ThemeContext = createContext();

/**
 * ThemeProvider
 * Provides dark/light theme state to the entire app, persisted in localStorage.
 * Applies/removes the `dark` class on the <html> element for Tailwind's darkMode: 'class'.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('flora-theme', 'light');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
