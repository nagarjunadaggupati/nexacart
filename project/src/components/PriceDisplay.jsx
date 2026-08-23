export default function PriceDisplay({ price, originalPrice, discount, size = 'md' }) {
  const sizes = {
    sm: { price: 'text-sm', original: 'text-xs', discount: 'text-xs' },
    md: { price: 'text-lg', original: 'text-sm', discount: 'text-sm' },
    lg: { price: 'text-2xl', original: 'text-base', discount: 'text-base' },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={`${s.price} font-bold text-charcoal-900`}>₹{price.toLocaleString('en-IN')}</span>
      {originalPrice && originalPrice > price && (
        <span className={`${s.original} text-gray-400 line-through`}>₹{originalPrice.toLocaleString('en-IN')}</span>
      )}
      {discount && discount > 0 && (
        <span className={`${s.discount} font-semibold text-green-600`}>{discount}% off</span>
      )}
    </div>
  );
}
