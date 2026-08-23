import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import PriceDisplay from '@/components/PriceDisplay';
import Rating from '@/components/Rating';
import EmptyState from '@/components/EmptyState';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Wishlist' },
  ];

  if (items.length === 0) {
    return (
      <div className="container-app py-4 md:py-6">
        <Breadcrumb items={breadcrumbItems} />
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save items you love to your wishlist and find them all here later."
          actionLabel="Discover Products"
          actionTo="/products"
        />
      </div>
    );
  }

  const handleAddToCart = (item) => {
    addToCart({ ...item, images: [item.image] }, 1);
    removeFromWishlist(item.id);
    showToast('Moved to cart!');
  };

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900 mt-3 mb-6">
        My Wishlist <span className="text-gray-400 text-lg">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {items.map((item) => (
          <div key={item.id} className="card card-hover group overflow-hidden">
            <div className="relative aspect-square bg-gray-50 overflow-hidden">
              <Link to={`/product/${item.id}`}>
                <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </Link>
              <button
                onClick={() => { removeFromWishlist(item.id); showToast('Removed from wishlist', 'info'); }}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center shadow-sm transition-all"
                aria-label="Remove from wishlist"
              >
                <Heart size={16} fill="currentColor" />
              </button>
            </div>
            <div className="p-3">
              <p className="text-xs text-gray-500 mb-1">{item.brand}</p>
              <Link to={`/product/${item.id}`}>
                <h3 className="text-sm font-medium text-charcoal-800 line-clamp-2 mb-2 hover:text-pink-600 transition-colors min-h-[2.5rem]">
                  {item.name}
                </h3>
              </Link>
              <div className="mb-2">
                <Rating value={item.rating} size="xs" />
              </div>
              <div className="mb-3">
                <PriceDisplay price={item.price} originalPrice={item.originalPrice} discount={item.discount} size="sm" />
              </div>
              <button
                onClick={() => handleAddToCart(item)}
                className="w-full btn-primary py-2 text-sm flex items-center justify-center gap-1.5"
              >
                <ShoppingCart size={15} /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
