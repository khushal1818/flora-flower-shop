import { useEffect } from 'react';
import SectionHeading from '../components/common/SectionHeading';
import FAQAccordion from '../components/faq/FAQAccordion';

/**
 * FAQ Page
 * Frequently asked questions presented as an accessible accordion.
 */
export default function FAQ() {
  useEffect(() => {
    document.title = 'FAQ | Flora & Co.';
  }, []);

  return (
    <div className="pt-28 pb-20 px-4 md:px-8">
      <SectionHeading
        eyebrow="Need Help?"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about ordering, delivery, and caring for your flowers."
      />
      <FAQAccordion />
    </div>
  );
}
