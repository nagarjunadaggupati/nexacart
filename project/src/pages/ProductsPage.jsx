import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import ProductGrid from '@/components/ProductGrid';
import FilterSidebar from '@/components/FilterSidebar';
import SortDropdown from '@/components/SortDropdown';
import EmptyState from '@/components/EmptyState';
import { SearchX } from 'lucide-react';
import { products } from '@/data/products';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState('popularity');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);

  const itemsPerPage = 12;

  useEffect(() => {
    setLoading(true);
    if (categoryParam) {
      setFilters({ category: [categoryParam] });
    }
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.category?.length) {
      result = result.filter((p) => filters.category.includes(p.category));
    }
    if (filters.brand?.length) {
      result = result.filter((p) => filters.brand.includes(p.brand));
    }
    if (filters.minPrice != null) {
      result = result.filter((p) => p.price >= filters.minPrice);
    }
    if (filters.maxPrice != null) {
      result = result.filter((p) => p.price <= filters.maxPrice);
    }
    if (filters.minRating) {
      result = result.filter((p) => p.rating >= filters.minRating);
    }
    if (filters.minDiscount) {
      result = result.filter((p) => p.discount >= filters.minDiscount);
    }
    if (filters.inStock) {
      result = result.filter((p) => p.availability === 'In Stock');
    }

    switch (sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.reverse(); break;
      default: result.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }

    return result;
  }, [filters, sort]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  useEffect(() => { setPage(1); }, [filters, sort]);

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    ...(categoryParam ? [{ label: categoryParam }] : []),
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex items-center justify-between mt-3 mb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900">
            {categoryParam || 'All Products'}
          </h1>
          <p className="text-sm text-gray-500 mt-1">{filteredProducts.length} products found</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowFilters(true)} className="md:hidden flex items-center gap-1.5 border border-gray-300 rounded-lg px-3 py-2 text-sm font-medium text-charcoal-700">
            <SlidersHorizontal size={16} /> Filters
          </button>
          <SortDropdown sort={sort} setSort={setSort} />
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar - desktop */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="sticky top-32">
            <FilterSidebar filters={filters} setFilters={setFilters} products={products} />
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1 min-w-0">
          {filteredProducts.length === 0 && !loading ? (
            <EmptyState
              icon={SearchX}
              title="No products found"
              description="Try adjusting your filters to see more results"
              actionLabel="Clear Filters"
              onAction={() => setFilters({})}
            />
          ) : (
            <>
              <ProductGrid products={paginatedProducts} loading={loading} />
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-charcoal-700 hover:bg-pink-50 disabled:opacity-40 transition-colors"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${page === i + 1 ? 'bg-pink-600 text-white' : 'border border-gray-300 text-charcoal-700 hover:bg-pink-50'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-charcoal-700 hover:bg-pink-50 disabled:opacity-40 transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-[80] md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white overflow-y-auto animate-slide-in-right">
            <div className="sticky top-0 bg-white p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-lg">Filters</h3>
              <button onClick={() => setShowFilters(false)} className="text-charcoal-600"><X size={22} /></button>
            </div>
            <div className="p-4">
              <FilterSidebar filters={filters} setFilters={setFilters} products={products} onClose={() => setShowFilters(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
