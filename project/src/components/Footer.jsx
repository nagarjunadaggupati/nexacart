import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';

export default function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      showToast('Subscribed to NexCart newsletter!');
      setEmail('');
    }
  };

  const sections = [
    {
      title: 'About NexCart',
      links: [
        { label: 'About Us', to: '/help' },
        { label: 'Careers', to: '/help' },
        { label: 'NexCart Stories', to: '/help' },
        { label: 'Press', to: '/help' },
        { label: 'Blog', to: '/help' },
      ],
    },
    {
      title: 'Customer Service',
      links: [
        { label: 'Help Center', to: '/help' },
        { label: 'Track Order', to: '/orders' },
        { label: 'Returns & Refunds', to: '/help' },
        { label: 'Shipping', to: '/help' },
        { label: 'Cancellation', to: '/help' },
      ],
    },
    {
      title: 'Quick Links',
      links: [
        { label: 'My Account', to: '/account' },
        { label: 'My Orders', to: '/orders' },
        { label: 'Wishlist', to: '/wishlist' },
        { label: 'Cart', to: '/cart' },
        { label: 'Offers', to: '/offers' },
      ],
    },
    {
      title: 'Categories',
      links: [
        { label: 'Electronics', to: '/products?category=Electronics' },
        { label: 'Mobiles', to: '/products?category=Mobiles' },
        { label: 'Fashion', to: '/products?category=Fashion' },
        { label: 'Beauty', to: '/products?category=Beauty' },
        { label: 'Home & Kitchen', to: '/products?category=Home & Kitchen' },
      ],
    },
  ];

  return (
    <footer className="bg-charcoal-900 text-gray-300 mt-12">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-pink-600 to-rose-600 py-8">
        <div className="container-app">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-white">
              <h3 className="text-xl font-bold font-display mb-1">Subscribe to NexCart</h3>
              <p className="text-pink-100 text-sm">Get exclusive deals and offers delivered to your inbox</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="px-4 py-2.5 rounded-lg bg-white/95 text-charcoal-800 text-sm focus:outline-none focus:ring-2 focus:ring-white flex-1 md:w-64"
              />
              <button type="submit" className="bg-charcoal-900 hover:bg-charcoal-800 text-white px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 transition-colors">
                <Send size={16} /> Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="container-app py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold font-display text-white">
                Nex<span className="text-pink-400">Cart</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">Your one-stop shop for everything. Shop smart, live better with NexCart.</p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2"><Mail size={15} className="text-pink-400" /> support@nexcart.com</p>
              <p className="flex items-center gap-2"><Phone size={15} className="text-pink-400" /> 1800-123-4567</p>
              <p className="flex items-center gap-2"><MapPin size={15} className="text-pink-400" /> Bengaluru, Karnataka, India</p>
            </div>
          </div>
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-pink-400 transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Social + copyright */}
      <div className="border-t border-gray-800 py-6">
        <div className="container-app">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">© 2026 NexCart. All rights reserved.</p>
            <div className="flex items-center gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-pink-600 flex items-center justify-center text-gray-300 hover:text-white transition-all" aria-label="Social media">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
