import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiHeart, FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

/**
 * WishlistDrawer
 * Slide-in panel listing the user's saved/favorited flowers,
 * with quick actions to move items into the cart or remove them.
 */
export default function WishlistDrawer() {
  const { wishlist, isOpen, setIsOpen, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/40"
          onClick={() => setIsOpen(false)}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-bgLight dark:bg-surfaceDark flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/10 dark:border-white/10">
              <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                <FiHeart /> Wishlist ({wishlist.length})
              </h3>
              <button onClick={() => setIsOpen(false)} aria-label="Close wishlist">
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {wishlist.length === 0 ? (
                <p className="text-center opacity-60 mt-10">No favorites yet. Tap the heart on any flower 💛</p>
              ) : (
                wishlist.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: 30 }}
                    className="flex gap-3 bg-white dark:bg-bgDark rounded-2xl p-3 shadow-soft"
                  >
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-xs opacity-60">{item.country}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold text-primary dark:text-primary-dark">
                          ${item.price.toFixed(2)}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => addToCart(item)}
                            aria-label={`Add ${item.name} to cart`}
                            className="p-2 rounded-full bg-primary dark:bg-primary-dark text-white"
                          >
                            <FiShoppingBag className="text-sm" />
                          </button>
                          <button
                            onClick={() => toggleWishlist(item)}
                            aria-label={`Remove ${item.name} from wishlist`}
                            className="p-2 rounded-full border border-black/10 dark:border-white/15"
                          >
                            <FiTrash2 className="text-sm" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
