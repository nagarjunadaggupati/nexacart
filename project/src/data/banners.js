import { productImages as img } from './images';

export const banners = [
  {
    id: 'b1',
    title: 'Mega Pink Sale',
    subtitle: 'Up to 80% OFF on Electronics & Mobiles',
    description: 'Shop the latest smartphones, laptops, and gadgets at unbeatable prices. Limited time offer!',
    ctaText: 'Shop Now',
    ctaLink: '/products',
    image: img.phone,
    bg: 'from-pink-500 via-pink-600 to-rose-700',
  },
  {
    id: 'b2',
    title: 'Fashion Fiesta',
    subtitle: 'Min 50% OFF on Top Brands',
    description: 'Discover trendy fashion for men & women. From casuals to formals, find your perfect style.',
    ctaText: 'Explore Fashion',
    ctaLink: '/products?category=Fashion',
    image: img.fashion,
    bg: 'from-rose-400 via-pink-500 to-pink-700',
  },
  {
    id: 'b3',
    title: 'Beauty Bonanza',
    subtitle: 'Premium Beauty Products at Best Prices',
    description: 'Glow up with our exclusive range of skincare, makeup, and wellness products.',
    ctaText: 'Shop Beauty',
    ctaLink: '/products?category=Beauty',
    image: img.beauty,
    bg: 'from-pink-400 via-fuchsia-500 to-rose-600',
  },
  {
    id: 'b4',
    title: 'Home Essentials',
    subtitle: 'Transform Your Home - Up to 60% OFF',
    description: 'Upgrade your kitchen and home with premium appliances and essentials.',
    ctaText: 'Shop Home',
    ctaLink: '/products?category=Home & Kitchen',
    image: img.kitchen,
    bg: 'from-fuchsia-500 via-pink-600 to-rose-700',
  },
];

export const offerBanners = [
  { id: 'o1', title: 'Flash Sale', subtitle: 'Deals of the Day', discount: 'Up to 80% OFF', image: img.phone2, link: '/offers', bg: 'from-pink-500 to-rose-600' },
  { id: 'o2', title: 'Bank Offers', subtitle: 'Extra Savings', discount: '10% Instant Discount', image: img.laptop, link: '/offers', bg: 'from-rose-500 to-pink-700' },
  { id: 'o3', title: 'New Arrivals', subtitle: 'Fresh Fashion', discount: 'Min 40% OFF', image: img.fashion2, link: '/products?category=Fashion', bg: 'from-fuchsia-500 to-pink-600' },
  { id: 'o4', title: 'Beauty Deals', subtitle: 'Glow Up Sale', discount: 'Buy 2 Get 1 Free', image: img.beauty3, link: '/products?category=Beauty', bg: 'from-pink-400 to-rose-500' },
];
