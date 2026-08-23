import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductCarousel({ products, loading, children }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group">
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-charcoal-600 hover:bg-pink-50 hover:text-pink-600 transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 hidden md:flex"
        aria-label="Scroll left"
      >
        <ChevronLeft size={20} />
      </button>
      <div ref={scrollRef} className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2">
        {children}
      </div>
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-charcoal-600 hover:bg-pink-50 hover:text-pink-600 transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 hidden md:flex"
        aria-label="Scroll right"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
