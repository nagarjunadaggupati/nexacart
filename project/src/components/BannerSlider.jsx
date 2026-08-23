import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { banners } from '@/data/banners';

export default function BannerSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % banners.length);
  const prev = () => setCurrent((c) => (c - 1 + banners.length) % banners.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg h-[280px] sm:h-[340px] md:h-[420px]">
      {banners.map((banner, i) => (
        <div
          key={banner.id}
          className={`absolute inset-0 bg-gradient-to-r ${banner.bg} transition-opacity duration-500 ${i === current ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <div className="relative h-full flex items-center">
            <img src={banner.image} alt={banner.title} className="absolute right-0 top-0 bottom-0 w-1/2 object-cover opacity-30 hidden md:block" />
            <div className="relative container-app py-8 md:py-12 z-10 text-white max-w-xl">
              <p className="text-pink-100 text-sm md:text-base font-medium mb-2 animate-slide-up">{banner.subtitle}</p>
              <h2 className="text-3xl md:text-5xl font-bold font-display mb-3 md:mb-4 animate-slide-up">{banner.title}</h2>
              <p className="text-white/90 text-sm md:text-lg mb-5 md:mb-6 animate-slide-up">{banner.description}</p>
              <Link to={banner.ctaLink} className="inline-flex items-center gap-2 bg-white text-pink-600 font-bold px-6 py-3 rounded-lg hover:bg-pink-50 transition-all hover:scale-105 shadow-lg text-sm md:text-base animate-slide-up">
                {banner.ctaText}
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button onClick={prev} className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all" aria-label="Previous banner">
        <ChevronLeft size={24} />
      </button>
      <button onClick={next} className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-all" aria-label="Next banner">
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${i === current ? 'w-8 bg-white' : 'w-2 bg-white/50'}`}
            aria-label={`Go to banner ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
