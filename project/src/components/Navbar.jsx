import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search, Heart, ShoppingCart, User, Menu, X, ChevronDown,
  Home, Grid3x3, Package, LogOut, Settings, Bell, ShoppingBag
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { navCategories } from '@/data/categories';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleCategoryClick = (cat) => {
    if (cat === 'More') {
      navigate('/categories');
    } else {
      navigate(`/products?category=${encodeURIComponent(cat)}`);
    }
  };

  return (
    <>
      <header className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
        {/* Main navbar */}
        <div className="border-b border-gray-100">
          <div className="container-app">
            <div className="flex items-center gap-3 md:gap-6 h-16">
              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden text-charcoal-700"
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>

              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 shrink-0">
                <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="text-white" size={20} />
                </div>
                <span className="text-xl font-bold font-display text-charcoal-900 hidden sm:block">
                  Nex<span className="text-pink-600">Cart</span>
                </span>
              </Link>

              {/* Search bar - desktop */}
              <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for products, brands and more..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-4 pr-12 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:bg-white transition-all"
                  />
                  <button type="submit" className="absolute right-0 top-0 bottom-0 px-4 text-charcoal-500 hover:text-pink-600 transition-colors" aria-label="Search">
                    <Search size={20} />
                  </button>
                </div>
              </form>

              {/* Right actions */}
              <div className="flex items-center gap-2 md:gap-5 ml-auto">
                {/* Login - desktop */}
                <Link to="/login" className="hidden md:flex items-center gap-1.5 text-charcoal-700 hover:text-pink-600 font-medium text-sm transition-colors">
                  <User size={18} />
                  Login
                </Link>

                {/* User menu - desktop */}
                <div className="relative hidden md:block" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-1 text-charcoal-700 hover:text-pink-600 font-medium text-sm transition-colors"
                  >
                    <User size={18} />
                    <span>Account</span>
                    <ChevronDown size={14} />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-scale-in">
                      <Link to="/account" className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal-700 hover:bg-pink-50 hover:text-pink-600 transition-colors">
                        <User size={16} /> My Profile
                      </Link>
                      <Link to="/orders" className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal-700 hover:bg-pink-50 hover:text-pink-600 transition-colors">
                        <Package size={16} /> My Orders
                      </Link>
                      <Link to="/wishlist" className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal-700 hover:bg-pink-50 hover:text-pink-600 transition-colors">
                        <Heart size={16} /> Wishlist
                      </Link>
                      <Link to="/account" className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal-700 hover:bg-pink-50 hover:text-pink-600 transition-colors">
                        <Settings size={16} /> Settings
                      </Link>
                      <hr className="my-1 border-gray-100" />
                      <Link to="/login" className="flex items-center gap-3 px-4 py-2.5 text-sm text-charcoal-700 hover:bg-pink-50 hover:text-pink-600 transition-colors">
                        <LogOut size={16} /> Logout
                      </Link>
                    </div>
                  )}
                </div>

                {/* Wishlist */}
                <Link to="/wishlist" className="relative text-charcoal-700 hover:text-pink-600 transition-colors" aria-label="Wishlist">
                  <Heart size={22} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-pink-600 text-white text-[10px] font-bold rounded-full w-4.5 h-4.5 min-w-[18px] h-[18px] flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Cart */}
                <Link to="/cart" className="relative text-charcoal-700 hover:text-pink-600 transition-colors" aria-label="Cart">
                  <ShoppingCart size={22} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-pink-600 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {/* Mobile search */}
                <button onClick={() => navigate('/search')} className="md:hidden text-charcoal-700" aria-label="Search">
                  <Search size={22} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Category bar - desktop */}
        <div className="hidden md:block border-b border-gray-100 bg-white">
          <div className="container-app">
            <nav className="flex items-center gap-1 h-11 overflow-x-auto no-scrollbar">
              {navCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="px-3 py-1.5 text-sm font-medium text-charcoal-600 hover:text-pink-600 hover:bg-pink-50 rounded-md transition-all whitespace-nowrap"
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="absolute inset-0 bg-black/50 animate-fade-in" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl animate-slide-in-right flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-pink-50">
              <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="text-white" size={18} />
                </div>
                <span className="text-lg font-bold font-display">
                  Nex<span className="text-pink-600">Cart</span>
                </span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="text-charcoal-600" aria-label="Close menu">
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              <Link to="/login" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <User size={20} /> Login / Sign Up
              </Link>
              <hr className="my-1 border-gray-100" />
              <Link to="/" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <Home size={20} /> Home
              </Link>
              <Link to="/categories" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <Grid3x3 size={20} /> All Categories
              </Link>
              <Link to="/orders" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <Package size={20} /> My Orders
              </Link>
              <Link to="/wishlist" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <Heart size={20} /> Wishlist
              </Link>
              <Link to="/account" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <Settings size={20} /> My Account
              </Link>
              <Link to="/offers" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <Bell size={20} /> Offers
              </Link>
              <Link to="/help" className="flex items-center gap-3 px-4 py-3 text-charcoal-700 hover:bg-pink-50 transition-colors" onClick={() => setMobileOpen(false)}>
                <Package size={20} /> Help Center
              </Link>
              <hr className="my-1 border-gray-100" />
              <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Shop by Category</p>
              {navCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="block w-full text-left px-4 py-2.5 text-sm text-charcoal-600 hover:bg-pink-50 hover:text-pink-600 transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
