import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag, FiStar, FiMapPin } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import LazyImage from '../common/LazyImage';

/**
 * FlowerCard
 * Displays a single flower product with image, origin, description,
 * price, rating, wishlist toggle, and add-to-cart action.
 * Includes a refined hover lift + image zoom micro-interaction.
 */
export default function FlowerCard({ flower, index = 0 }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wished = isWishlisted(flower.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white dark:bg-surfaceDark rounded-3xl overflow-hidden shadow-soft hover:shadow-glow transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <motion.div className="w-full h-full" whileHover={{ scale: 1.08 }} transition={{ duration: 0.5 }}>
          <LazyImage src={flower.image} alt={`${flower.name} flower`} className="w-full h-full" />
        </motion.div>

        <span className="absolute top-3 left-3 bg-secondary dark:bg-secondary-dark text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
          {flower.category}
        </span>

        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => toggleWishlist(flower)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wished}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-bgDark/90 flex items-center justify-center shadow"
        >
          <FiHeart
            className={`text-lg transition-colors ${
              wished ? 'fill-accent text-accent dark:text-accent-dark' : 'text-gray-600 dark:text-gray-300'
            }`}
          />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold">{flower.name}</h3>
          <span className="flex items-center gap-1 text-sm font-medium text-secondary dark:text-secondary-dark shrink-0">
            <FiStar className="fill-current" /> {flower.rating}
          </span>
        </div>
        <p className="flex items-center gap-1 text-xs opacity-60 mt-1">
          <FiMapPin /> {flower.country}
        </p>
        <p className="text-sm opacity-70 mt-2 line-clamp-2">{flower.description}</p>

        <div className="flex items-center justify-between mt-4">
          <span className="font-display text-xl font-bold text-primary dark:text-primary-dark">
            ${flower.price.toFixed(2)}
          </span>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => addToCart(flower)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary dark:bg-primary-dark text-white text-sm font-medium shadow hover:shadow-glow transition-shadow"
          >
            <FiShoppingBag /> Add
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
