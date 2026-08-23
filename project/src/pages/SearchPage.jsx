import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, SearchX } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import ProductGrid from '@/components/ProductGrid';
import FilterSidebar from '@/components/FilterSidebar';
import SortDropdown from '@/components/SortDropdown';
import EmptyState from '@/components/EmptyState';
import { searchProducts, products } from '@/data/products';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState('popularity');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [query, filters, sort]);

  const searchResults = useMemo(() => {
    let result = searchProducts(query);

    if (filters.category?.length) result = result.filter((p) => filters.category.includes(p.category));
    if (filters.brand?.length) result = result.filter((p) => filters.brand.includes(p.brand));
    if (filters.minPrice != null) result = result.filter((p) => p.price >= filters.minPrice);
    if (filters.maxPrice != null) result = result.filter((p) => p.price <= filters.maxPrice);
    if (filters.minRating) result = result.filter((p) => p.rating >= filters.minRating);
    if (filters.minDiscount) result = result.filter((p) => p.discount >= filters.minDiscount);
    if (filters.inStock) result = result.filter((p) => p.availability === 'In Stock');

    switch (sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.reverse(); break;
      default: result.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }
    return result;
  }, [query, filters, sort]);

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Search' },
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="mt-3 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <SearchIcon size={20} className="text-pink-600" />
          <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900">Search Results</h1>
        </div>
        {query ? (
          <p className="text-sm text-gray-500">
            Showing <strong className="text-charcoal-700">{searchResults.length}</strong> results for <strong className="text-pink-600">"{query}"</strong>
          </p>
        ) : (
          <p className="text-sm text-gray-500">Start typing to search for products</p>
        )}
      </div>

      <div className="flex gap-6">
        <aside className="hidden md:block w-64 shrink-0">
          <div className="sticky top-32">
            <FilterSidebar filters={filters} setFilters={setFilters} products={products} />
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          {searchResults.length === 0 && !loading ? (
            <EmptyState
              icon={SearchX}
              title="No products found"
              description={`We couldn't find any products matching "${query}". Try different keywords or browse our categories.`}
              actionLabel="Browse All Products"
              actionTo="/products"
            />
          ) : (
            <ProductGrid products={searchResults} loading={loading} />
          )}
        </div>
      </div>
    </div>
  );
}
