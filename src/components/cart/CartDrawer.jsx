import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import Button from '../common/Button';

/**
 * CartDrawer
 * Slide-in shopping cart panel showing line items, quantity controls,
 * subtotal, and checkout call-to-action.
 */
export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, totalPrice, totalItems } = useCart();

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
                <FiShoppingBag /> Your Cart ({totalItems})
              </h3>
              <button onClick={() => setIsOpen(false)} aria-label="Close cart">
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <p className="text-center opacity-60 mt-10">Your cart is empty. Time to add some blooms 🌷</p>
              ) : (
                items.map((item) => (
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
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="opacity-50 hover:opacity-100 hover:text-red-500"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                      <p className="text-xs opacity-60">{item.country}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 border border-black/10 dark:border-white/15 rounded-full px-2 py-1">
                          <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease quantity">
                            <FiMinus className="text-xs" />
                          </button>
                          <span className="text-sm w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase quantity">
                            <FiPlus className="text-xs" />
                          </button>
                        </div>
                        <span className="font-semibold text-primary dark:text-primary-dark">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-black/10 dark:border-white/10">
                <div className="flex justify-between mb-4 text-lg font-semibold">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <Button variant="primary" className="w-full" onClick={() => alert('Checkout flow coming soon!')}>
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
