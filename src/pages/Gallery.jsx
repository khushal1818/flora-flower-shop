import { useEffect } from 'react';
import SectionHeading from '../components/common/SectionHeading';
import MasonryGallery from '../components/gallery/MasonryGallery';

/**
 * Gallery Page
 * Visual showcase of flower photography in a masonry grid layout.
 */
export default function Gallery() {
  useEffect(() => {
    document.title = 'Gallery | Flora & Co.';
  }, []);

  return (
    <div className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Visual Stories"
        title="Our Flower Gallery"
        subtitle="A glimpse into the textures, colors, and craftsmanship behind every Flora & Co. arrangement."
      />
      <MasonryGallery />
    </div>
  );
}
