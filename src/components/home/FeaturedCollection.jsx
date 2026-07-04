import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import FlowerCard from '../flowers/FlowerCard';
import Button from '../common/Button';
import flowers from '../../data/flowers';

/**
 * FeaturedCollection
 * Showcases a hand-picked subset of the full flower catalogue
 * on the home page, with a link through to the full Collection page.
 */
export default function FeaturedCollection() {
  const featured = flowers.slice(0, 4);

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Handpicked for you"
        title="Our Signature Collection"
        subtitle="A curated selection of the finest blooms from European gardens and Indian soil, chosen for their beauty, fragrance, and longevity."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {featured.map((flower, i) => (
          <FlowerCard key={flower.id} flower={flower} index={i} />
        ))}
      </div>
      <div className="flex justify-center mt-12">
        <Link to="/collection">
          <Button variant="outline">View Full Collection</Button>
        </Link>
      </div>
    </section>
  );
}
