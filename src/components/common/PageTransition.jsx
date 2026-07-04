import { motion } from 'framer-motion';

/**
 * PageTransition
 * Wraps each route's page content with a consistent fade/slide
 * transition for a smooth navigation experience.
 */
export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
