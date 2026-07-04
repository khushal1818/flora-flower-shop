import { motion, AnimatePresence } from 'framer-motion';
import { GiFlowerPot } from 'react-icons/gi';

/**
 * LoadingScreen
 * A premium animated splash screen shown briefly while the app
 * boots up. Improves perceived performance and brand presence.
 */
export default function LoadingScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bgLight dark:bg-bgDark"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-primary dark:text-primary-dark text-6xl mb-4"
          >
            <GiFlowerPot />
          </motion.div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-gradient">
            Flora &amp; Co.
          </h1>
          <motion.div
            className="mt-6 h-1 w-40 rounded-full bg-gray-200 dark:bg-surfaceDark overflow-hidden"
          >
            <motion.div
              className="h-full bg-primary dark:bg-primary-dark"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
