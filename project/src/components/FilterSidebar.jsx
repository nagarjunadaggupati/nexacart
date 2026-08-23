import { Star, X } from 'lucide-react';

export default function FilterSidebar({ filters, setFilters, products, onClose }) {
  const brands = [...new Set(products.map((p) => p.brand))].sort();
  const categories = [...new Set(products.map((p) => p.category))].sort();
  const maxPrice = Math.max(...products.map((p) => p.price), 10000);

  const toggleArrayFilter = (key, value) => {
    setFilters((prev) => {
      const arr = prev[key] || [];
      return { ...prev, [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value] };
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 md:p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-charcoal-900 text-lg">Filters</h3>
        {onClose && (
          <button onClick={onClose} className="md:hidden text-charcoal-600" aria-label="Close filters">
            <X size={20} />
          </button>
        )}
      </div>

      <div className="space-y-5">
        {/* Category */}
        <div>
          <h4 className="font-semibold text-sm text-charcoal-700 mb-2">Category</h4>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2 cursor-pointer text-sm text-charcoal-600 hover:text-pink-600 transition-colors">
                <input
                  type="checkbox"
                  checked={filters.category?.includes(cat) || false}
                  onChange={() => toggleArrayFilter('category', cat)}
                  className="w-4 h-4 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                />
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Brand */}
        <div>
          <h4 className="font-semibold text-sm text-charcoal-700 mb-2">Brand</h4>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer text-sm text-charcoal-600 hover:text-pink-600 transition-colors">
                <input
                  type="checkbox"
                  checked={filters.brand?.includes(brand) || false}
                  onChange={() => toggleArrayFilter('brand', brand)}
                  className="w-4 h-4 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                />
                {brand}
              </label>
            ))}
          </div>
        </div>

        {/* Price */}
        <div>
          <h4 className="font-semibold text-sm text-charcoal-700 mb-2">Price Range</h4>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={(e) => setFilters((prev) => ({ ...prev, minPrice: e.target.value ? Number(e.target.value) : null }))}
              className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
            <span className="text-gray-400">-</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: e.target.value ? Number(e.target.value) : null }))}
              className="w-full border border-gray-300 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-pink-500"
            />
          </div>
          <input
            type="range"
            min="0"
            max={maxPrice}
            value={filters.maxPrice || maxPrice}
            onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
            className="w-full mt-3 accent-pink-600"
          />
        </div>

        {/* Rating */}
        <div>
          <h4 className="font-semibold text-sm text-charcoal-700 mb-2">Rating</h4>
          <div className="space-y-1.5">
            {[4, 3, 2, 1].map((r) => (
              <label key={r} className="flex items-center gap-2 cursor-pointer text-sm text-charcoal-600 hover:text-pink-600 transition-colors">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.minRating === r}
                  onChange={() => setFilters((prev) => ({ ...prev, minRating: r }))}
                  className="w-4 h-4 border-gray-300 text-pink-600 focus:ring-pink-500"
                />
                <span className="flex items-center gap-1">
                  <Star size={14} className="fill-pink-500 text-pink-500" /> {r} & above
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Discount */}
        <div>
          <h4 className="font-semibold text-sm text-charcoal-700 mb-2">Discount</h4>
          <div className="space-y-1.5">
            {[10, 20, 30, 50].map((d) => (
              <label key={d} className="flex items-center gap-2 cursor-pointer text-sm text-charcoal-600 hover:text-pink-600 transition-colors">
                <input
                  type="radio"
                  name="discount"
                  checked={filters.minDiscount === d}
                  onChange={() => setFilters((prev) => ({ ...prev, minDiscount: d }))}
                  className="w-4 h-4 border-gray-300 text-pink-600 focus:ring-pink-500"
                />
                {d}% or more
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div>
          <h4 className="font-semibold text-sm text-charcoal-700 mb-2">Availability</h4>
          <label className="flex items-center gap-2 cursor-pointer text-sm text-charcoal-600 hover:text-pink-600 transition-colors">
            <input
              type="checkbox"
              checked={filters.inStock || false}
              onChange={(e) => setFilters((prev) => ({ ...prev, inStock: e.target.checked }))}
              className="w-4 h-4 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
            />
            In Stock Only
          </label>
        </div>

        <button
          onClick={() => setFilters({})}
          className="w-full btn-outline py-2 text-sm"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
}
