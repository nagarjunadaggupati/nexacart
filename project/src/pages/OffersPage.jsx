import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Clock, Gift, Tag, ChevronRight } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import CouponCard from '@/components/CouponCard';
import { offers } from '@/data/offers';
import { products } from '@/data/products';

function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculate = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0 };
      return {
        hours: Math.floor(diff / (1000 * 60 * 60)) % 24,
        minutes: Math.floor(diff / (1000 * 60)) % 60,
        seconds: Math.floor(diff / 1000) % 60,
      };
    };
    setTimeLeft(calculate());
    const timer = setInterval(() => setTimeLeft(calculate()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="flex items-center gap-1.5">
      <span className="bg-charcoal-900 text-white text-xs font-bold rounded px-2 py-1">{pad(timeLeft.hours)}h</span>
      <span className="bg-charcoal-900 text-white text-xs font-bold rounded px-2 py-1">{pad(timeLeft.minutes)}m</span>
      <span className="bg-charcoal-900 text-white text-xs font-bold rounded px-2 py-1">{pad(timeLeft.seconds)}s</span>
    </div>
  );
}

export default function OffersPage() {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Offers' },
    { id: 'flash', label: 'Flash Sale' },
    { id: 'bank', label: 'Bank Offers' },
    { id: 'category', label: 'Category Offers' },
    { id: 'coupon', label: 'Coupon Codes' },
  ];

  const filteredOffers = activeTab === 'all' ? offers : offers.filter((o) => o.type === activeTab);
  const flashSaleProducts = products.filter((p) => p.tag === 'Flash Sale').slice(0, 6);

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Offers' },
  ];

  const flashEndDate = new Date(Date.now() + 8 * 3600000).toISOString();

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="mt-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900">Offers & Deals</h1>
        <p className="text-sm text-gray-500 mt-1">Save big with our exclusive offers and coupons</p>
      </div>

      {/* Flash sale banner */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 p-6 md:p-8 mb-8">
        <div className="relative z-10 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={24} />
            <h2 className="text-xl md:text-2xl font-bold font-display">Flash Sale Live Now!</h2>
          </div>
          <p className="text-pink-100 text-sm mb-4">Up to 80% off on top products. Hurry, limited time only!</p>
          <CountdownTimer targetDate={flashEndDate} />
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
          <img src={products[0].images[0]} alt="Flash sale" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Flash sale products */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold font-display text-charcoal-900 flex items-center gap-2">
            <Clock size={20} className="text-pink-600" /> Flash Sale Products
          </h2>
          <Link to="/products" className="text-sm font-medium text-pink-600 hover:text-pink-700">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {flashSaleProducts.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="card card-hover p-2 group">
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-50 mb-2">
                <img src={p.images[0]} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <p className="text-xs font-medium text-charcoal-700 line-clamp-1">{p.name}</p>
              <p className="text-sm font-bold text-pink-600">₹{p.price.toLocaleString('en-IN')}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 overflow-x-auto no-scrollbar mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === t.id ? 'border-pink-600 text-pink-600' : 'border-transparent text-charcoal-500 hover:text-charcoal-700'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Coupon cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOffers.map((offer) => (
          <CouponCard key={offer.id} offer={offer} />
        ))}
      </div>

      {/* Category offers */}
      <div className="mt-10">
        <h2 className="text-lg font-bold font-display text-charcoal-900 mb-4 flex items-center gap-2">
          <Gift size={20} className="text-pink-600" /> Special Category Offers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Electronics Bonanza', desc: 'Up to 70% off on laptops, phones & accessories', link: '/products?category=Electronics', bg: 'from-pink-500 to-rose-600' },
            { title: 'Fashion Fiesta', desc: 'Min 50% off on top fashion brands', link: '/products?category=Fashion', bg: 'from-rose-500 to-pink-700' },
            { title: 'Beauty Sale', desc: 'Buy 2 Get 1 Free + extra 20% off', link: '/products?category=Beauty', bg: 'from-fuchsia-500 to-pink-600' },
            { title: 'Home Makeover', desc: 'Up to 65% off on home & kitchen', link: '/products?category=Home & Kitchen', bg: 'from-pink-400 to-rose-500' },
            { title: 'Sports & Fitness', desc: 'Flat 40% off on all sports gear', link: '/products?category=Sports', bg: 'from-rose-400 to-pink-600' },
            { title: 'Appliance Deals', desc: 'Save big on home appliances', link: '/products?category=Appliances', bg: 'from-fuchsia-600 to-pink-700' },
          ].map((cat, i) => (
            <Link key={i} to={cat.link} className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${cat.bg} p-6 text-white card-hover`}>
              <Tag className="absolute right-4 top-4 opacity-30" size={36} />
              <h3 className="text-lg font-bold font-display mb-2">{cat.title}</h3>
              <p className="text-sm text-white/80">{cat.desc}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold">Shop Now <ChevronRight size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
