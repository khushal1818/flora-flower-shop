import FlowerCard from './FlowerCard';
import { motion } from 'framer-motion';

/**
 * FlowerGrid
 * Responsive grid that renders a list of FlowerCard components,
 * with a graceful empty state when no flowers match filters.
 */
export default function FlowerGrid({ flowers }) {
  if (!flowers.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20 opacity-60"
      >
        <p className="text-lg">No flowers found. Try a different search or category.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
      {flowers.map((flower, i) => (
        <FlowerCard key={flower.id} flower={flower} index={i} />
      ))}
    </div>
  );
}
