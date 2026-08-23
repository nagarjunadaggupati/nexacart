import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import CategoryCard from '@/components/CategoryCard';
import { categories } from '@/data/categories';

export default function CategoriesPage() {
  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Categories' },
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="mt-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900">All Categories</h1>
        <p className="text-sm text-gray-500 mt-1">Explore our wide range of product categories</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} variant="card" />
        ))}
      </div>
    </div>
  );
}
