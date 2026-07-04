import { useEffect } from 'react';
import Hero from '../components/home/Hero';
import FeaturedCollection from '../components/home/FeaturedCollection';
import CategoriesPreview from '../components/home/CategoriesPreview';
import Newsletter from '../components/home/Newsletter';
import TestimonialsCarousel from '../components/testimonials/TestimonialsCarousel';
import SectionHeading from '../components/common/SectionHeading';

/**
 * Home Page
 * The landing experience: full-screen hero, featured flowers,
 * category previews, social proof, and newsletter capture.
 */
export default function Home() {
  useEffect(() => {
    document.title = 'Flora & Co. | Luxury European & Indian Flowers';
  }, []);

  return (
    <>
      <Hero />
      <FeaturedCollection />
      <CategoriesPreview />
      <section className="py-20 px-4 md:px-8">
        <SectionHeading
          eyebrow="Loved by thousands"
          title="What Our Customers Say"
          subtitle="From Amsterdam to Mumbai — real stories from flower lovers around the world."
        />
        <TestimonialsCarousel />
      </section>
      <Newsletter />
    </>
  );
}
