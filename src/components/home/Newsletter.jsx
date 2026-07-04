import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail } from 'react-icons/fi';
import Button from '../common/Button';

/**
 * Newsletter
 * Eye-catching call-to-action band encouraging visitors to
 * subscribe for seasonal offers and new arrivals.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="px-4 md:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto rounded-[2.5rem] bg-gradient-to-r from-primary to-accent dark:from-primary-dark dark:to-accent-dark text-white px-6 md:px-16 py-14 text-center shadow-soft relative overflow-hidden"
      >
        <span className="absolute -top-8 -left-8 text-9xl opacity-10" aria-hidden="true">🌸</span>
        <span className="absolute -bottom-10 -right-6 text-9xl opacity-10" aria-hidden="true">🌺</span>

        <FiMail className="text-4xl mx-auto mb-4" />
        <h2 className="font-display text-2xl md:text-4xl font-bold">Stay in Full Bloom</h2>
        <p className="mt-3 opacity-90 max-w-lg mx-auto">
          Subscribe for exclusive offers, seasonal collections, and floral care tips delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 rounded-full text-textLight outline-none"
          />
          <Button type="submit" variant="secondary" className="!bg-white !text-primary dark:!text-primary-dark">
            Subscribe
          </Button>
        </form>
        {submitted && <p className="mt-3 text-sm">Thanks for joining our garden family! 🌿</p>}
      </motion.div>
    </section>
  );
}
