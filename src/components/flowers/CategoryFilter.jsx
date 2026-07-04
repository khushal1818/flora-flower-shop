import { motion } from 'framer-motion';

/**
 * CategoryFilter
 * Pill-style filter buttons to narrow the flower grid by category.
 */
export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-10">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors border ${
            active === cat
              ? 'text-white border-transparent'
              : 'border-black/10 dark:border-white/15 hover:border-primary dark:hover:border-primary-dark'
          }`}
        >
          {active === cat && (
            <motion.span
              layoutId="category-pill"
              className="absolute inset-0 rounded-full bg-primary dark:bg-primary-dark -z-10"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          {cat}
        </button>
      ))}
    </div>
  );
}
