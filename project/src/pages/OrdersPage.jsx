import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Package } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import OrderCard from '@/components/OrderCard';
import EmptyState from '@/components/EmptyState';
import { products } from '@/data/products';

const sampleOrders = [
  { id: 'NC20260801', productName: products[0].name, image: products[0].images[0], date: '2026-08-15', price: products[0].price, status: 'Delivered', quantity: 1 },
  { id: 'NC20260802', productName: products[7].name, image: products[7].images[0], date: '2026-08-18', price: products[7].price, status: 'Shipped', quantity: 1 },
  { id: 'NC20260803', productName: products[16].name, image: products[16].images[0], date: '2026-08-20', price: products[16].price, status: 'Out for Delivery', quantity: 2 },
  { id: 'NC20260804', productName: products[24].name, image: products[24].images[0], date: '2026-08-21', price: products[24].price, status: 'Pending', quantity: 1 },
  { id: 'NC20260728', productName: products[4].name, image: products[4].images[0], date: '2026-07-28', price: products[4].price, status: 'Cancelled', quantity: 1 },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('nexcart-orders') || '[]');
    const allOrders = [...saved.map((o) => ({
      id: o.id, productName: o.items[0]?.name || 'Product', image: o.items[0]?.image || '', date: o.date, price: o.total, status: o.status, quantity: o.items[0]?.quantity || 1,
    })), ...sampleOrders];
    setOrders(allOrders);
  }, []);

  const tabs = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled'];

  const filteredOrders = orders.filter((o) => {
    const matchTab = tab === 'All' || o.status === tab;
    const matchSearch = !search || o.id.toLowerCase().includes(search.toLowerCase()) || o.productName.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'My Orders' },
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900">My Orders</h1>
        <div className="relative w-full sm:w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or product"
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 overflow-x-auto no-scrollbar mb-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab === t ? 'border-pink-600 text-pink-600' : 'border-transparent text-charcoal-500 hover:text-charcoal-700'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No orders found"
          description={search ? "No orders match your search" : "You haven't placed any orders yet. Start shopping!"}
          actionLabel="Start Shopping"
          actionTo="/products"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
