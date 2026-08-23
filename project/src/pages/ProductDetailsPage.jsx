import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart, ShoppingCart, Zap, Truck, Shield, RotateCcw, Check,
  ChevronRight, Star, ThumbsUp, MessageCircle
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import PriceDisplay from '@/components/PriceDisplay';
import Rating from '@/components/Rating';
import QuantitySelector from '@/components/QuantitySelector';
import ProductCard from '@/components/ProductCard';
import ReviewCard from '@/components/ReviewCard';
import EmptyState from '@/components/EmptyState';
import { getProductById, getRelatedProducts } from '@/data/products';
import { getReviewsByProduct } from '@/data/reviews';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="container-app py-20">
        <EmptyState
          icon={SearchX}
          title="Product not found"
          description="The product you're looking for doesn't exist"
          actionLabel="Continue Shopping"
          actionTo="/products"
        />
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product);
  const productReviews = getReviewsByProduct(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast('Added to cart!');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    showToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist', 'info');
  };

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = productReviews.filter((r) => Math.floor(r.rating) === star).length;
    const pct = productReviews.length ? (count / productReviews.length) * 100 : 0;
    return { star, count, pct };
  });

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: product.category, to: `/products?category=${encodeURIComponent(product.category)}` },
    { label: product.name },
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-4">
        {/* Image gallery */}
        <div className="flex flex-col gap-3">
          <div className="card overflow-hidden rounded-xl bg-gray-50 aspect-square relative group">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 cursor-zoom-in"
            />
            {product.tag && (
              <span className="absolute top-3 left-3 badge bg-pink-600 text-white">{product.tag}</span>
            )}
          </div>
          <div className="flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-pink-500 ring-2 ring-pink-200' : 'border-gray-200 hover:border-pink-300'}`}
              >
                <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div>
          <p className="text-sm text-pink-600 font-medium mb-1">{product.brand}</p>
          <h1 className="text-xl md:text-2xl font-bold font-display text-charcoal-900 mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <Rating value={product.rating} size="md" showCount count={product.reviewCount} />
            <span className="text-sm text-green-600 font-medium flex items-center gap-1">
              <Check size={15} /> {product.availability}
            </span>
          </div>

          <div className="mb-4">
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} discount={product.discount} size="lg" />
          </div>

          {/* Offers */}
          <div className="card p-4 mb-4 bg-pink-50/50 border-pink-100">
            <h3 className="font-semibold text-charcoal-800 mb-2 flex items-center gap-1.5">
              <Zap size={18} className="text-pink-600" /> Available Offers
            </h3>
            <ul className="space-y-1.5 text-sm text-charcoal-600">
              <li className="flex items-start gap-2"><Check size={15} className="text-green-600 mt-0.5" /> Bank Offer: 10% Instant Discount on HDFC Credit Cards</li>
              <li className="flex items-start gap-2"><Check size={15} className="text-green-600 mt-0.5" /> No Cost EMI on cards above ₹3000</li>
              <li className="flex items-start gap-2"><Check size={15} className="text-green-600 mt-0.5" /> Special Price: Get extra ₹1000 off (price inclusive)</li>
              <li className="flex items-start gap-2"><Check size={15} className="text-green-600 mt-0.5" /> Free NexCart Plus membership with this order</li>
            </ul>
          </div>

          {/* Delivery */}
          <div className="flex items-center gap-2 mb-4 text-sm text-charcoal-600">
            <Truck size={18} className="text-pink-600" />
            <span>Free delivery by <strong>{new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</strong></span>
          </div>

          {/* Highlights */}
          <div className="mb-5">
            <h3 className="font-semibold text-charcoal-800 mb-2">Highlights</h3>
            <ul className="grid grid-cols-2 gap-1.5 text-sm text-charcoal-600">
              {product.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-1.5 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity + Actions */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm font-medium text-charcoal-700">Qty:</span>
            <QuantitySelector quantity={quantity} onDecrease={() => setQuantity((q) => Math.max(1, q - 1))} onIncrease={() => setQuantity((q) => q + 1)} />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={handleAddToCart} className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button onClick={handleBuyNow} className="flex-1 bg-charcoal-900 hover:bg-charcoal-800 text-white font-semibold rounded-lg py-3 flex items-center justify-center gap-2 transition-all active:scale-95">
              <Zap size={20} /> Buy Now
            </button>
            <button onClick={handleWishlist} className={`px-4 rounded-lg border-2 transition-all active:scale-95 flex items-center justify-center ${inWishlist ? 'border-pink-500 text-pink-600 bg-pink-50' : 'border-gray-300 text-charcoal-600 hover:border-pink-400'}`} aria-label="Wishlist">
              <Heart size={22} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex items-center justify-around mt-5 pt-5 border-t border-gray-100 text-xs text-gray-500">
            <div className="flex flex-col items-center gap-1"><Truck size={20} className="text-pink-600" /> Free Delivery</div>
            <div className="flex flex-col items-center gap-1"><RotateCcw size={20} className="text-pink-600" /> 7-Day Returns</div>
            <div className="flex flex-col items-center gap-1"><Shield size={20} className="text-pink-600" /> Warranty</div>
          </div>
        </div>
      </div>

      {/* Tabs: Description, Specs, Reviews, Q&A */}
      <div className="mt-10">
        <div className="flex gap-1 border-b border-gray-200 overflow-x-auto no-scrollbar">
          {[
            { key: 'description', label: 'Description' },
            { key: 'specifications', label: 'Specifications' },
            { key: 'reviews', label: `Reviews (${productReviews.length})` },
            { key: 'qa', label: 'Questions & Answers' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.key ? 'border-pink-600 text-pink-600' : 'border-transparent text-charcoal-500 hover:text-charcoal-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="py-6">
          {activeTab === 'description' && (
            <div className="max-w-3xl">
              <p className="text-charcoal-600 leading-relaxed">{product.description}</p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="max-w-3xl">
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <tr key={key} className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-sm font-medium text-charcoal-700 w-1/3">{key}</td>
                      <td className="py-3 text-sm text-charcoal-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold text-charcoal-800 mb-4">Ratings & Reviews</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-charcoal-900">{product.rating}</p>
                    <Rating value={product.rating} size="sm" />
                    <p className="text-xs text-gray-500 mt-1">{product.reviewCount} ratings</p>
                  </div>
                  <div className="flex-1 space-y-1">
                    {ratingBreakdown.map((r) => (
                      <div key={r.star} className="flex items-center gap-2 text-xs">
                        <span className="flex items-center gap-0.5 w-8"><Star size={12} className="fill-pink-500 text-pink-500" />{r.star}</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-pink-500 rounded-full" style={{ width: `${r.pct}%` }} />
                        </div>
                        <span className="w-8 text-right text-gray-500">{r.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-2 space-y-5">
                {productReviews.length > 0 ? (
                  productReviews.map((review) => <ReviewCard key={review.id} review={review} />)
                ) : (
                  <p className="text-sm text-gray-500">No reviews yet. Be the first to review!</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'qa' && (
            <div className="max-w-3xl space-y-4">
              {[
                { q: 'Is this product genuine?', a: 'Yes, all products on NexCart are 100% genuine and sourced directly from authorized sellers.' },
                { q: 'What is the warranty period?', a: 'This product comes with a standard manufacturer warranty. Please check the specifications tab for details.' },
                { q: 'Can I return this product?', a: 'Yes, you can return this product within 7 days of delivery. The product must be in its original condition.' },
              ].map((item, i) => (
                <div key={i} className="card p-4">
                  <div className="flex items-start gap-2 mb-2">
                    <MessageCircle size={18} className="text-pink-600 mt-0.5 shrink-0" />
                    <p className="text-sm font-medium text-charcoal-800">{item.q}</p>
                  </div>
                  <div className="flex items-start gap-2 pl-6">
                    <ThumbsUp size={14} className="text-gray-400 mt-1 shrink-0" />
                    <p className="text-sm text-charcoal-600">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl md:text-2xl font-bold font-display text-charcoal-900 mb-4">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
