import { Star } from 'lucide-react';

export default function Rating({ value = 0, count, size = 'sm', showCount = false }) {
  const sizes = { xs: 'w-3 h-3', sm: 'w-3.5 h-3.5', md: 'w-4 h-4', lg: 'w-5 h-5' };
  const text = { xs: 'text-xs', sm: 'text-xs', md: 'text-sm', lg: 'text-base' };

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = value >= star;
          const half = value >= star - 0.5 && value < star;
          return (
            <div key={star} className="relative">
              <Star className={`${sizes[size]} text-gray-300`} />
              {(filled || half) && (
                <div className={`absolute inset-0 overflow-${half ? '[50%]' : 'full'}`}>
                  <Star className={`${sizes[size]} fill-pink-500 text-pink-500`} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <span className={`${text[size]} font-semibold text-charcoal-700`}>{value.toFixed(1)}</span>
      {showCount && count !== undefined && (
        <span className={`${text[size]} text-gray-500`}>({count.toLocaleString()})</span>
      )}
    </div>
  );
}
