import { Link } from 'react-router-dom';
import { Trash2, Heart, Minus, Plus } from 'lucide-react';
import PriceDisplay from './PriceDisplay';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart, saveForLater } = useCart();
  const { showToast } = useToast();

  return (
    <div className="flex gap-3 md:gap-4 p-3 md:p-4 border-b border-gray-100 last:border-b-0">
      <Link to={`/product/${item.id}`} className="shrink-0">
        <img src={item.image} alt={item.name} className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg border border-gray-100" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/product/${item.id}`}>
          <h3 className="text-sm md:text-base font-medium text-charcoal-800 hover:text-pink-600 transition-colors line-clamp-2 mb-1">{item.name}</h3>
        </Link>
        <p className="text-xs text-gray-500 mb-2">{item.brand}</p>
        <div className="mb-2">
          <PriceDisplay price={item.price} originalPrice={item.originalPrice} size="sm" />
        </div>
        <div className="flex items-center gap-3 md:gap-4 flex-wrap">
          <div className="inline-flex items-center border border-gray-300 rounded-lg">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="w-8 h-8 flex items-center justify-center text-charcoal-600 hover:bg-gray-100 disabled:opacity-40 transition-colors" aria-label="Decrease">
              <Minus size={14} />
            </button>
            <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-charcoal-600 hover:bg-gray-100 transition-colors" aria-label="Increase">
              <Plus size={14} />
            </button>
          </div>
          <button onClick={() => { removeFromCart(item.id); showToast('Item removed from cart', 'info'); }} className="flex items-center gap-1 text-sm text-charcoal-500 hover:text-red-500 transition-colors">
            <Trash2 size={15} /> Remove
          </button>
          <button onClick={() => { saveForLater(item.id); showToast('Saved for later', 'info'); }} className="flex items-center gap-1 text-sm text-charcoal-500 hover:text-pink-600 transition-colors">
            <Heart size={15} /> Save for Later
          </button>
        </div>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm md:text-base font-bold text-charcoal-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
        <p className="text-xs text-gray-400 line-through">₹{(item.originalPrice * item.quantity).toLocaleString('en-IN')}</p>
      </div>
    </div>
  );
}
