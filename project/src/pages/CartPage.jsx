import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Tag, ShoppingBag, Heart, Trash2, ArrowRight } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import CartItem from '@/components/CartItem';
import EmptyState from '@/components/EmptyState';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

export default function CartPage() {
  const { items, savedItems, totalMRP, totalPrice, totalDiscount, updateQuantity, moveToCart, removeFromSaved } = useCart();
  const { showToast } = useToast();
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const navigate = useNavigate();

  const deliveryCharge = totalPrice > 499 ? 0 : 40;
  const finalTotal = totalPrice - appliedDiscount + deliveryCharge;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const validCodes = { FLASH80: 0.8, FASHION60: 0.6, NEW500: 500, HOME65: 0.65 };
    const code = coupon.toUpperCase().trim();
    if (validCodes[code]) {
      const discount = typeof validCodes[code] === 'number' && validCodes[code] < 1
        ? Math.round(totalPrice * (1 - validCodes[code]))
        : validCodes[code];
      setAppliedDiscount(Math.min(discount, totalPrice));
      showToast(`Coupon ${code} applied! You saved ₹${Math.min(discount, totalPrice).toLocaleString('en-IN')}`);
      setCoupon('');
    } else {
      showToast('Invalid coupon code', 'error');
    }
  };

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Cart' },
  ];

  if (items.length === 0 && savedItems.length === 0) {
    return (
      <div className="container-app py-4 md:py-6">
        <Breadcrumb items={breadcrumbItems} />
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything to your cart yet. Start shopping and fill it up!"
          actionLabel="Start Shopping"
          actionTo="/products"
        />
      </div>
    );
  }

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900 mt-3 mb-6">
        Shopping Cart {items.length > 0 && <span className="text-gray-400 text-lg">({items.length} {items.length === 1 ? 'item' : 'items'})</span>}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.length > 0 && (
            <div className="card">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}

          {/* Saved for later */}
          {savedItems.length > 0 && (
            <div className="card p-4">
              <h2 className="font-bold text-charcoal-800 mb-3 flex items-center gap-2">
                <Heart size={18} className="text-pink-600" /> Saved for Later ({savedItems.length})
              </h2>
              <div className="space-y-3">
                {savedItems.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-gray-100" />
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="text-sm font-medium text-charcoal-800 hover:text-pink-600 transition-colors line-clamp-1">{item.name}</h3>
                      </Link>
                      <p className="text-sm font-bold text-charcoal-900 mt-1">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { moveToCart(item.id); showToast('Moved to cart!'); }} className="btn-outline px-3 py-1.5 text-xs">
                        Move to Cart
                      </button>
                      <button onClick={() => { removeFromSaved(item.id); showToast('Removed', 'info'); }} className="p-2 text-charcoal-400 hover:text-red-500 transition-colors" aria-label="Remove">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Price summary */}
        <div>
          <div className="card p-5 sticky top-32">
            <h2 className="font-bold text-charcoal-800 mb-4">Price Details</h2>

            {/* Coupon */}
            <form onSubmit={handleApplyCoupon} className="mb-4">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-500" />
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Enter coupon code"
                    className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <button type="submit" className="btn-outline px-4 py-2 text-sm">Apply</button>
              </div>
              <p className="text-xs text-gray-400 mt-1.5">Try: FLASH80, NEW500, FASHION60</p>
            </form>

            <div className="space-y-2.5 text-sm border-t border-gray-100 pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Total MRP ({items.length} items)</span>
                <span className="text-charcoal-800 font-medium">₹{totalMRP.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Discount on MRP</span>
                <span className="font-medium">− ₹{totalDiscount.toLocaleString('en-IN')}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Coupon Discount</span>
                  <span className="font-medium">− ₹{appliedDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Charge</span>
                <span className={deliveryCharge === 0 ? 'text-green-600 font-medium' : 'text-charcoal-800'}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-3 mt-3">
                <span className="font-bold text-charcoal-900">Total Amount</span>
                <span className="font-bold text-charcoal-900 text-lg">₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full btn-primary py-3 mt-5 flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>

            <Link to="/products" className="block text-center text-sm text-pink-600 hover:text-pink-700 mt-3 transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
