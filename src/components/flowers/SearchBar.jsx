import { FiSearch } from 'react-icons/fi';

/**
 * SearchBar
 * Simple controlled search input used on the Collection page
 * to filter flowers by name.
 */
export default function SearchBar({ value, onChange, placeholder = 'Search flowers...' }) {
  return (
    <div className="relative max-w-md w-full mx-auto mb-6">
      <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search flowers"
        className="w-full pl-11 pr-4 py-3 rounded-full bg-white dark:bg-surfaceDark shadow-soft outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark text-sm"
      />
    </div>
  );
}
