import { Link, useLocation } from 'react-router-dom';
import { Home, Grid3x3, Heart, ShoppingCart, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function MobileNav() {
  const location = useLocation();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const items = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/categories', icon: Grid3x3, label: 'Categories' },
    { to: '/wishlist', icon: Heart, label: 'Wishlist', badge: wishlistCount },
    { to: '/cart', icon: ShoppingCart, label: 'Cart', badge: cartCount },
    { to: '/account', icon: User, label: 'Account' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-lg">
      <div className="flex items-center justify-around h-16">
        {items.map((item) => {
          const active = location.pathname === item.to;
          return (
            <Link key={item.to} to={item.to} className="flex flex-col items-center gap-0.5 relative">
              <div className={`p-1.5 rounded-lg transition-colors ${active ? 'text-pink-600' : 'text-charcoal-500'}`}>
                <item.icon size={22} />
              </div>
              <span className={`text-[10px] font-medium ${active ? 'text-pink-600' : 'text-charcoal-500'}`}>{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute top-0 right-0 bg-pink-600 text-white text-[9px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
