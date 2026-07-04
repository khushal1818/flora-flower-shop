import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import testimonials from '../../data/testimonials';

import 'swiper/css';
import 'swiper/css/pagination';

/**
 * TestimonialsCarousel
 * Auto-playing Swiper carousel showcasing customer reviews,
 * with star ratings and avatar imagery.
 */
export default function TestimonialsCarousel() {
  return (
    <div className="max-w-5xl mx-auto px-4">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        spaceBetween={24}
        loop
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{ 768: { slidesPerView: 2 } }}
        className="!pb-12"
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.id}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-surfaceDark rounded-3xl p-7 shadow-soft h-full flex flex-col"
            >
              <div className="flex items-center gap-1 text-secondary dark:text-secondary-dark mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} className={i < Math.round(t.rating) ? 'fill-current' : 'opacity-30'} />
                ))}
              </div>
              <p className="opacity-80 leading-relaxed italic flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-3 mt-5">
                <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs opacity-60">{t.location}</p>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
