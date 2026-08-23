import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function SectionHeader({ title, subtitle, viewAllLink, icon: Icon }) {
  return (
    <div className="flex items-end justify-between mb-4 md:mb-5">
      <div>
        <div className="flex items-center gap-2">
          {Icon && <Icon className="text-pink-600" size={22} />}
          <h2 className="text-xl md:text-2xl font-bold font-display text-charcoal-900">{title}</h2>
        </div>
        {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      {viewAllLink && (
        <Link to={viewAllLink} className="flex items-center gap-0.5 text-sm font-medium text-pink-600 hover:text-pink-700 transition-colors">
          View All <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}
