import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-20 md:bottom-6 left-4 z-40 w-11 h-11 bg-pink-600 hover:bg-pink-700 text-white rounded-full shadow-pink flex items-center justify-center transition-all animate-fade-in"
      aria-label="Back to top"
    >
      <ArrowUp size={22} />
    </button>
  );
}
