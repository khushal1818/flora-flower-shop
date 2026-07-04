import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHeading from '../components/common/SectionHeading';
import flowers from '../data/flowers';
import FlowerCard from '../components/flowers/FlowerCard';

const categoryInfo = [
  {
    key: 'European',
    title: 'European Flowers',
    desc: 'Refined blooms from the gardens of the Netherlands, France, Italy, and the UK — elegant, romantic, timeless.',
    banner: 'https://images.pexels.com/photos/2480072/pexels-photo-2480072.jpeg?auto=compress&cs=tinysrgb&w=1600&fit=crop',
  },
  {
    key: 'Indian',
    title: 'Indian Flowers',
    desc: 'Vibrant, fragrant, and deeply rooted in tradition — marigold, jasmine, lotus, and hibiscus.',
    banner: 'https://images.pexels.com/photos/6447351/pexels-photo-6447351.jpeg?auto=compress&cs=tinysrgb&w=1600&fit=crop',
  },
  {
    key: 'Seasonal',
    title: 'Seasonal Flowers',
    desc: 'Blooms that follow nature\'s rhythm, available at their peak freshness throughout the year.',
    banner: 'https://images.pexels.com/photos/360972/pexels-photo-360972.jpeg?auto=compress&cs=tinysrgb&w=1600&fit=crop',
  },
  {
    key: 'Exotic',
    title: 'Exotic Flowers',
    desc: 'Rare and dramatic species sourced from tropical regions across the globe.',
    banner: 'https://images.pexels.com/photos/64272/blossom-bloom-flower-red-64272.jpeg?auto=compress&cs=tinysrgb&w=1600&fit=crop',
  },
];

/**
 * Categories Page
 * Dedicated showcase for each of the four flower categories,
 * with a banner image and a sample grid of matching flowers.
 */
export default function Categories() {
  useEffect(() => {
    document.title = 'Categories | Flora & Co.';
  }, []);

  return (
    <div className="pt-28 pb-20">
      <div className="px-4 md:px-8 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Browse"
          title="Our Flower Categories"
          subtitle="Four distinct collections, each with its own character, origin, and story."
        />
      </div>

      {categoryInfo.map((cat, idx) => {
        const items = flowers.filter((f) => f.category === cat.key).slice(0, 4);
        return (
          <section key={cat.key} className={`px-4 md:px-8 max-w-7xl mx-auto mb-20`}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="relative rounded-[2.5rem] overflow-hidden h-56 md:h-64 mb-8"
            >
              <img src={cat.banner} alt={cat.title} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-12 text-white max-w-xl">
                <h2 className="font-display text-2xl md:text-3xl font-bold">{cat.title}</h2>
                <p className="mt-2 text-sm md:text-base opacity-90">{cat.desc}</p>
              </div>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {items.map((flower, i) => (
                <FlowerCard key={flower.id} flower={flower} index={i} />
              ))}
            </div>
            <div className="flex justify-end mt-4">
              <Link
                to="/collection"
                className="text-sm font-medium text-primary dark:text-primary-dark hover:underline"
              >
                See all {cat.title.toLowerCase()} →
              </Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}