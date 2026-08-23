import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import PriceDisplay from './PriceDisplay';
import DiscountBadge from './DiscountBadge';
import Rating from './Rating';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`${product.name.slice(0, 30)}... added to cart!`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist', 'info');
  };

  return (
    <Link to={`/product/${product.id}`} className="card card-hover group block overflow-hidden">
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.tag && (
          <span className="absolute top-2 left-2 badge bg-pink-600 text-white shadow-sm">
            {product.tag}
          </span>
        )}
        <button
          onClick={handleWishlist}
          className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
            inWishlist ? 'bg-pink-600 text-white' : 'bg-white/90 text-charcoal-600 hover:bg-white'
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="p-3">
        <p className="text-xs text-gray-500 mb-1">{product.brand}</p>
        <h3 className="text-sm font-medium text-charcoal-800 line-clamp-2 mb-2 group-hover:text-pink-600 transition-colors min-h-[2.5rem]">
          {product.name}
        </h3>
        <div className="mb-2">
          <Rating value={product.rating} size="xs" showCount count={product.reviewCount} />
        </div>
        <div className="mb-3">
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} discount={product.discount} size="sm" />
        </div>
        <button
          onClick={handleAddToCart}
          className="w-full btn-primary py-2 text-sm flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </Link>
  );
}
