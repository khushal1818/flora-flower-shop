import { useEffect } from 'react';
import SectionHeading from '../components/common/SectionHeading';
import TestimonialsCarousel from '../components/testimonials/TestimonialsCarousel';

/**
 * Testimonials Page
 * Dedicated page presenting customer reviews via the carousel component.
 */
export default function Testimonials() {
  useEffect(() => {
    document.title = 'Testimonials | Flora & Co.';
  }, []);

  return (
    <div className="pt-28 pb-20 px-4 md:px-8">
      <SectionHeading
        eyebrow="Voices of Flora & Co."
        title="Customer Testimonials"
        subtitle="Real experiences from flower lovers who trusted us with their most meaningful moments."
      />
      <TestimonialsCarousel />
    </div>
  );
}
