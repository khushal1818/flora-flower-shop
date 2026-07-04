import { motion } from 'framer-motion';
import LazyImage from '../common/LazyImage';
import galleryImages from '../../data/gallery';

/**
 * MasonryGallery
 * CSS-columns based masonry layout for the flower photography gallery,
 * with staggered scroll-reveal animation and hover zoom.
 */
export default function MasonryGallery() {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
      {galleryImages.map((img, i) => (
        <motion.div
          key={img.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: (i % 6) * 0.07 }}
          className="mb-5 rounded-2xl overflow-hidden shadow-soft break-inside-avoid group"
        >
          <div className={img.tall ? 'h-[420px]' : 'h-[260px]'}>
            <LazyImage
              src={img.src}
              alt={img.alt}
              className="w-full h-full group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
