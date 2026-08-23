import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ quantity, onDecrease, onIncrease, size = 'md' }) {
  const sizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };
  const iconSizes = { sm: 14, md: 16, lg: 18 };

  return (
    <div className="inline-flex items-center border border-gray-300 rounded-lg overflow-hidden">
      <button
        onClick={onDecrease}
        disabled={quantity <= 1}
        className={`${sizes[size]} flex items-center justify-center text-charcoal-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors`}
        aria-label="Decrease quantity"
      >
        <Minus size={iconSizes[size]} />
      </button>
      <span className={`w-10 text-center font-semibold text-charcoal-800 ${size === 'sm' ? 'text-sm' : 'text-base'}`}>
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className={`${sizes[size]} flex items-center justify-center text-charcoal-600 hover:bg-gray-100 transition-colors`}
        aria-label="Increase quantity"
      >
        <Plus size={iconSizes[size]} />
      </button>
    </div>
  );
}
