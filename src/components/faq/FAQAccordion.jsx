import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import faqs from '../../data/faq';

/**
 * FAQAccordion
 * Accessible, animated accordion listing frequently asked questions.
 * Only one panel is open at a time for a clean reading experience.
 */
export default function FAQAccordion() {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  return (
    <div className="max-w-3xl mx-auto divide-y divide-black/10 dark:divide-white/10">
      {faqs.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-2">
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 py-4 text-left"
            >
              <span className="font-display text-base md:text-lg font-medium">{item.question}</span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <FiChevronDown className="text-xl text-primary dark:text-primary-dark shrink-0" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 opacity-70 leading-relaxed text-sm md:text-base">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
