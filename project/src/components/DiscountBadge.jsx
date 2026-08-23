export default function DiscountBadge({ discount, className = '' }) {
  if (!discount || discount <= 0) return null;
  return (
    <span className={`badge bg-green-100 text-green-700 ${className}`}>
      {discount}% OFF
    </span>
  );
}
