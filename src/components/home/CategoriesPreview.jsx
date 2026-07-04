import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';

const categories = [
  {
    name: 'European Flowers',
    desc: 'Tulips, roses & peonies from Holland to Provence.',
    image: 'https://images.pexels.com/photos/2480072/pexels-photo-2480072.jpeg?auto=compress&cs=tinysrgb&w=900&fit=crop',
  },
  {
    name: 'Indian Flowers',
    desc: 'Marigold, jasmine & lotus rooted in tradition.',
    image: 'https://images.pexels.com/photos/6447351/pexels-photo-6447351.jpeg?auto=compress&cs=tinysrgb&w=900&fit=crop',
  },
  {
    name: 'Seasonal Flowers',
    desc: 'Fresh blooms that follow nature\'s calendar.',
    image: 'https://images.pexels.com/photos/360972/pexels-photo-360972.jpeg?auto=compress&cs=tinysrgb&w=900&fit=crop',
  },
  {
    name: 'Exotic Flowers',
    desc: 'Rare, dramatic blooms from across the globe.',
    image: 'https://images.pexels.com/photos/64272/blossom-bloom-flower-red-64272.jpeg?auto=compress&cs=tinysrgb&w=900&fit=crop',
  },
];

/**
 * CategoriesPreview
 * Visual grid linking to the Categories page, giving a quick
 * overview of the four flower collections on offer.
 */
export default function CategoriesPreview() {
  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto bg-white/40 dark:bg-white/[0.02] rounded-[2.5rem]">
      <SectionHeading
        eyebrow="Explore"
        title="Shop by Category"
        subtitle="From the refined gardens of Europe to the vibrant fields of India — explore flowers suited to every mood and occasion."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <Link to="/categories" className="block relative h-72 rounded-3xl overflow-hidden group shadow-soft">
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 p-5 text-white">
                <h3 className="font-display text-xl font-semibold">{cat.name}</h3>
                <p className="text-sm opacity-85 mt-1">{cat.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}