import { productImages as img } from './images';

export const categories = [
  { id: 'mobiles', name: 'Mobiles', icon: 'Smartphone', image: img.phone, color: 'from-pink-400 to-pink-600' },
  { id: 'electronics', name: 'Electronics', icon: 'Laptop', image: img.laptop, color: 'from-purple-400 to-purple-600' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', image: img.fashion, color: 'from-rose-400 to-rose-600' },
  { id: 'beauty', name: 'Beauty', icon: 'Sparkles', image: img.beauty, color: 'from-pink-300 to-pink-500' },
  { id: 'grocery', name: 'Grocery', icon: 'ShoppingCart', image: img.grocery, color: 'from-green-400 to-green-600' },
  { id: 'home-kitchen', name: 'Home & Kitchen', icon: 'Home', image: img.kitchen, color: 'from-amber-400 to-amber-600' },
  { id: 'appliances', name: 'Appliances', icon: 'Refrigerator', image: img.kitchen2, color: 'from-blue-400 to-blue-600' },
  { id: 'sports', name: 'Sports', icon: 'Dumbbell', image: img.sports, color: 'from-teal-400 to-teal-600' },
  { id: 'toys', name: 'Toys', icon: 'Gamepad2', image: img.fashion4, color: 'from-orange-400 to-orange-600' },
  { id: 'books', name: 'Books', icon: 'BookOpen', image: img.fashion2, color: 'from-indigo-400 to-indigo-600' },
  { id: 'automotive', name: 'Automotive', icon: 'Car', image: img.phone3, color: 'from-slate-400 to-slate-600' },
];

export const navCategories = [
  'Electronics', 'Mobiles', 'Fashion', 'Beauty', 'Home & Kitchen', 'Grocery', 'Appliances', 'Sports', 'Toys', 'More'
];

export const getCategoryByName = (name) => categories.find((c) => c.name === name || c.id === name);
