import { Link } from 'react-router-dom';
import { categories } from '@/data/categories';
import * as Icons from 'lucide-react';

export default function CategoryCard({ category, variant = 'circle' }) {
  const Icon = Icons[category.icon] || Icons.ShoppingBag;

  if (variant === 'circle') {
    return (
      <Link to={`/products?category=${encodeURIComponent(category.name)}`} className="flex flex-col items-center gap-2 group">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-200 group-hover:border-pink-500 group-hover:shadow-pink flex items-center justify-center transition-all duration-300 group-hover:scale-105 overflow-hidden">
          {category.image ? (
            <img src={category.image} alt={category.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          ) : (
            <Icon className="text-pink-600" size={32} />
          )}
        </div>
        <span className="text-xs md:text-sm font-medium text-charcoal-700 group-hover:text-pink-600 transition-colors text-center">{category.name}</span>
      </Link>
    );
  }

  return (
    <Link to={`/products?category=${encodeURIComponent(category.name)}`} className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${category.color} aspect-[4/3] group card-hover`}>
      <img src={category.image} alt={category.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500" />
      <div className="relative h-full flex flex-col justify-end p-5 text-white">
        <Icon size={28} className="mb-2" />
        <h3 className="text-lg font-bold font-display">{category.name}</h3>
        <p className="text-sm text-white/80">Shop Now</p>
      </div>
    </Link>
  );
}
