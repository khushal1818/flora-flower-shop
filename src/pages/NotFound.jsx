import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';

/**
 * NotFound Page
 * Friendly 404 fallback for unmatched routes.
 */
export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <motion.span
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-6xl mb-4"
      >
        🥀
      </motion.span>
      <h1 className="font-display text-4xl font-bold">404 — Page Not Found</h1>
      <p className="opacity-70 mt-3 max-w-md">
        This bloom seems to have wilted. Let's get you back to fresher pastures.
      </p>
      <Link to="/" className="mt-7">
        <Button variant="primary">Back to Home</Button>
      </Link>
    </div>
  );
}
