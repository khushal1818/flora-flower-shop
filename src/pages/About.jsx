import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGlobe, FiHeart, FiTruck, FiAward } from 'react-icons/fi';
import SectionHeading from '../components/common/SectionHeading';

const values = [
  { icon: FiGlobe, title: 'Global Sourcing', desc: 'Flowers flown fresh from Dutch fields and Indian farms.' },
  { icon: FiHeart, title: 'Crafted with Care', desc: 'Every arrangement hand-tied by expert florists.' },
  { icon: FiTruck, title: 'Swift Delivery', desc: 'Cold-chain logistics ensure peak freshness on arrival.' },
  { icon: FiAward, title: 'Premium Quality', desc: 'Only top-grade blooms make it into our collections.' },
];

/**
 * About Page
 * Tells the brand story, mission, and values behind Flora & Co.
 */
export default function About() {
  useEffect(() => {
    document.title = 'About Us | Flora & Co.';
  }, []);

  return (
    <div className="pt-28 pb-20">
      <section className="px-4 md:px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="uppercase tracking-[0.2em] text-xs font-semibold text-secondary dark:text-secondary-dark">
            Our Story
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold mt-3 leading-tight">
            Two Traditions, <span className="text-gradient">One Garden of Beauty</span>
          </h1>
          <p className="mt-6 opacity-75 leading-relaxed">
            Flora &amp; Co. was founded on a simple belief: that flowers carry stories, culture, and
            emotion across borders. We bring together the refined elegance of European florals —
            Dutch tulips, French peonies, English roses — with the vibrant soul of Indian blooms
            like marigold, jasmine, and lotus.
          </p>
          <p className="mt-4 opacity-75 leading-relaxed">
            Every stem in our collection is selected for its beauty, freshness, and the story it
            tells. From wedding ceremonies in Mumbai to anniversary bouquets in Amsterdam, our
            mission is to deliver a little piece of nature's luxury to every doorstep.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1487070183336-b863922373d4?q=80&w=1200&auto=format&fit=crop"
            alt="Florist arranging a luxury bouquet"
            className="rounded-[2.5rem] shadow-soft w-full h-[420px] object-cover"
          />
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-surfaceDark rounded-3xl shadow-soft px-6 py-4 hidden sm:block">
            <p className="font-display text-2xl font-bold text-primary dark:text-primary-dark">12+ Years</p>
            <p className="text-xs opacity-60">of floral craftsmanship</p>
          </div>
        </motion.div>
      </section>

      <section className="px-4 md:px-8 max-w-7xl mx-auto mt-24">
        <SectionHeading
          eyebrow="Why Flora & Co."
          title="What Sets Us Apart"
          subtitle="Our commitment to quality, sustainability, and craftsmanship in every arrangement."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white dark:bg-surfaceDark rounded-3xl p-7 text-center shadow-soft"
            >
              <v.icon className="text-3xl text-primary dark:text-primary-dark mx-auto mb-4" />
              <h3 className="font-display text-lg font-semibold">{v.title}</h3>
              <p className="text-sm opacity-70 mt-2">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
