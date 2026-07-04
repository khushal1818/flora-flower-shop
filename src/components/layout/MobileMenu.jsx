import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { FiX } from 'react-icons/fi';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/collection', label: 'Collection' },
  { to: '/categories', label: 'Categories' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

/**
 * MobileMenu
 * Full-screen animated navigation drawer for small screens.
 */
export default function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-bgLight dark:bg-surfaceDark px-8 py-8 flex flex-col"
          >
            <div className="flex justify-end">
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="p-2 text-2xl text-textLight dark:text-textDark"
              >
                <FiX />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-6">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={link.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `text-xl font-display font-medium ${
                        isActive
                          ? 'text-primary dark:text-primary-dark'
                          : 'text-textLight dark:text-textDark'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
