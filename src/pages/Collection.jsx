import { useEffect, useMemo, useState } from 'react';
import SectionHeading from '../components/common/SectionHeading';
import SearchBar from '../components/flowers/SearchBar';
import CategoryFilter from '../components/flowers/CategoryFilter';
import FlowerGrid from '../components/flowers/FlowerGrid';
import flowers, { categories } from '../data/flowers';

/**
 * Collection Page
 * The full flower catalogue with live search and category filtering.
 */
export default function Collection() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    document.title = 'Flower Collection | Flora & Co.';
  }, []);

  const filtered = useMemo(() => {
    return flowers.filter((f) => {
      const matchesCategory = activeCategory === 'All' || f.category === activeCategory;
      const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <div className="pt-28 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="The Full Catalogue"
        title="Flower Collection"
        subtitle="Browse our complete range of European, Indian, seasonal, and exotic flowers — each one selected for its quality and character."
      />
      <SearchBar value={query} onChange={setQuery} placeholder="Search by flower name..." />
      <CategoryFilter categories={categories} active={activeCategory} onChange={setActiveCategory} />
      <FlowerGrid flowers={filtered} />
    </div>
  );
}
