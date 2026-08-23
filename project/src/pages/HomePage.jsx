import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, TrendingUp, Smartphone, Laptop, Shirt, Home as HomeIcon, Sparkles, Clock, Gift } from 'lucide-react';
import BannerSlider from '@/components/BannerSlider';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import ProductCarousel from '@/components/ProductCarousel';
import SectionHeader from '@/components/SectionHeader';
import { categories } from '@/data/categories';
import { products, getFlashSaleProducts, getTrendingProducts, getRecommendedProducts, getProductsByCategory } from '@/data/products';
import { offerBanners } from '@/data/banners';

export default function HomePage() {
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRecentlyViewed(products.slice(10, 18));
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const flashProducts = getFlashSaleProducts();
  const trendingProducts = getTrendingProducts();
  const recommended = getRecommendedProducts();
  const electronics = getProductsByCategory('Electronics');
  const fashion = getProductsByCategory('Fashion');
  const homeKitchen = [...getProductsByCategory('Home & Kitchen'), ...getProductsByCategory('Appliances')];

  return (
    <div className="space-y-8 md:space-y-10 pb-4">
      {/* Hero */}
      <section className="pt-4">
        <BannerSlider />
      </section>

      {/* Offer banners */}
      <section className="container-app">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {offerBanners.map((offer) => (
            <Link key={offer.id} to={offer.link} className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${offer.bg} p-4 md:p-5 text-white group card-hover`}>
              <div className="relative z-10">
                <p className="text-xs md:text-sm text-white/80">{offer.subtitle}</p>
                <h3 className="text-base md:text-lg font-bold font-display mt-1">{offer.title}</h3>
                <p className="text-sm md:text-base font-bold mt-2">{offer.discount}</p>
              </div>
              <img src={offer.image} alt={offer.title} className="absolute right-0 bottom-0 w-1/2 h-full object-cover opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500" />
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-app">
        <SectionHeader title="Shop by Category" subtitle="Browse our wide range of categories" />
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 md:gap-4">
          {categories.slice(0, 8).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="container-app">
        <div className="card p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
                <Zap className="text-pink-600" size={22} />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold font-display text-charcoal-900">Flash Sale</h2>
                <p className="text-xs text-pink-600 font-medium">Hurry, deals end soon!</p>
              </div>
            </div>
            <Link to="/offers" className="text-sm font-medium text-pink-600 hover:text-pink-700 transition-colors">View All</Link>
          </div>
          <ProductCarousel>
            {flashProducts.map((product) => (
              <div key={product.id} className="w-40 md:w-52 shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </ProductCarousel>
        </div>
      </section>

      {/* Trending Products */}
      <section className="container-app">
        <SectionHeader title="Trending Products" subtitle="What everyone's buying right now" icon={TrendingUp} viewAllLink="/products" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {trendingProducts.slice(0, 10).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Electronics Section */}
      <section className="container-app">
        <div className="card p-4 md:p-6">
          <SectionHeader title="Electronics" subtitle="Latest gadgets and tech" icon={Laptop} viewAllLink="/products?category=Electronics" />
          <ProductCarousel>
            {electronics.map((product) => (
              <div key={product.id} className="w-40 md:w-52 shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </ProductCarousel>
        </div>
      </section>

      {/* Fashion Section */}
      <section className="container-app">
        <div className="card p-4 md:p-6">
          <SectionHeader title="Fashion" subtitle="Trendy styles for everyone" icon={Shirt} viewAllLink="/products?category=Fashion" />
          <ProductCarousel>
            {fashion.map((product) => (
              <div key={product.id} className="w-40 md:w-52 shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </ProductCarousel>
        </div>
      </section>

      {/* Home & Kitchen */}
      <section className="container-app">
        <div className="card p-4 md:p-6">
          <SectionHeader title="Home & Kitchen" subtitle="Upgrade your living space" icon={HomeIcon} viewAllLink="/products?category=Home & Kitchen" />
          <ProductCarousel>
            {homeKitchen.map((product) => (
              <div key={product.id} className="w-40 md:w-52 shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </ProductCarousel>
        </div>
      </section>

      {/* Special Offers */}
      <section className="container-app">
        <SectionHeader title="Special Offers" subtitle="Don't miss out on these deals" icon={Gift} viewAllLink="/offers" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Extra 10% Off', desc: 'On all electronics with HDFC Bank cards', bg: 'from-pink-500 to-rose-600', link: '/offers' },
            { title: 'Free Shipping', desc: 'On orders above ₹499 across all categories', bg: 'from-rose-500 to-pink-700', link: '/offers' },
            { title: 'Buy 2 Get 1 Free', desc: 'On selected beauty and skincare products', bg: 'from-fuchsia-500 to-pink-600', link: '/offers' },
          ].map((offer, i) => (
            <Link key={i} to={offer.link} className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${offer.bg} p-6 text-white card-hover`}>
              <Gift className="absolute right-4 top-4 opacity-30" size={48} />
              <h3 className="text-xl font-bold font-display mb-2">{offer.title}</h3>
              <p className="text-sm text-white/80">{offer.desc}</p>
              <span className="inline-block mt-4 text-sm font-semibold underline">Grab Now</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recommended For You */}
      <section className="container-app">
        <SectionHeader title="Recommended For You" subtitle="Personalized picks just for you" icon={Sparkles} viewAllLink="/products" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {recommended.slice(0, 10).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      <section className="container-app">
        <div className="card p-4 md:p-6">
          <SectionHeader title="Recently Viewed" icon={Clock} />
          <ProductCarousel>
            {recentlyViewed.map((product) => (
              <div key={product.id} className="w-40 md:w-52 shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </ProductCarousel>
        </div>
      </section>
    </div>
  );
}
