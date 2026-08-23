import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, MapPin, Clock, ArrowRight } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import EmptyState from '@/components/EmptyState';
import { products } from '@/data/products';

export default function OrderDetailsPage() {
  const { id } = useParams();

  const sampleOrders = [
    { id: 'NC20260801', productName: products[0].name, image: products[0].images[0], date: '2026-08-15', price: products[0].price, status: 'Delivered', quantity: 1, address: { name: 'NexCart User', address: '123 MG Road, Indiranagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560038', mobile: '9876543210' } },
    { id: 'NC20260802', productName: products[7].name, image: products[7].images[0], date: '2026-08-18', price: products[7].price, status: 'Shipped', quantity: 1, address: { name: 'NexCart User', address: '123 MG Road, Indiranagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560038', mobile: '9876543210' } },
    { id: 'NC20260803', productName: products[16].name, image: products[16].images[0], date: '2026-08-20', price: products[16].price, status: 'Out for Delivery', quantity: 2, address: { name: 'NexCart User', address: '123 MG Road, Indiranagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560038', mobile: '9876543210' } },
    { id: 'NC20260804', productName: products[24].name, image: products[24].images[0], date: '2026-08-21', price: products[24].price, status: 'Pending', quantity: 1, address: { name: 'NexCart User', address: '123 MG Road, Indiranagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560038', mobile: '9876543210' } },
  ];

  const savedOrders = JSON.parse(localStorage.getItem('nexcart-orders') || '[]');
  const savedOrder = savedOrders.find((o) => o.id === id);
  const order = savedOrder
    ? { id: savedOrder.id, productName: savedOrder.items[0]?.name || 'Product', image: savedOrder.items[0]?.image || '', date: savedOrder.date, price: savedOrder.total, status: savedOrder.status, quantity: savedOrder.items[0]?.quantity || 1, address: savedOrder.address }
    : sampleOrders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="container-app py-20">
        <EmptyState icon={Package} title="Order not found" description="This order doesn't exist" actionLabel="View All Orders" actionTo="/orders" />
      </div>
    );
  }

  const statusSteps = [
    { icon: CheckCircle2, label: 'Ordered', desc: `Order placed on ${order.date}` },
    { icon: Package, label: 'Confirmed', desc: 'Your order has been confirmed' },
    { icon: Truck, label: 'Shipped', desc: 'Order has been shipped' },
    { icon: Truck, label: 'Out for Delivery', desc: 'Out for delivery today' },
    { icon: MapPin, label: 'Delivered', desc: 'Order delivered successfully' },
  ];

  const statusIndex = { Pending: 0, Confirmed: 1, Shipped: 2, 'Out for Delivery': 3, Delivered: 4, Cancelled: 0 };
  const currentStep = statusIndex[order.status] ?? 0;

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'My Orders', to: '/orders' },
    { label: order.id },
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="flex items-center justify-between mt-3 mb-6 flex-wrap gap-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900">Order Details</h1>
          <p className="text-sm text-gray-500 mt-1">Order ID: <strong className="text-charcoal-700">{order.id}</strong></p>
        </div>
        <span className={`badge ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'} text-sm px-3 py-1`}>
          {order.status}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Product info */}
          <div className="card p-5">
            <h2 className="font-bold text-charcoal-800 mb-4">Product Information</h2>
            <div className="flex gap-4">
              <img src={order.image} alt={order.productName} className="w-20 h-20 object-cover rounded-lg border border-gray-100" />
              <div className="flex-1">
                <Link to={`/products`} className="text-sm font-medium text-charcoal-800 hover:text-pink-600 transition-colors">{order.productName}</Link>
                <p className="text-xs text-gray-500 mt-1">Quantity: {order.quantity}</p>
                <p className="text-sm font-bold text-charcoal-900 mt-1">₹{order.price.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          {order.status !== 'Cancelled' && (
            <div className="card p-5">
              <h2 className="font-bold text-charcoal-800 mb-5">Order Timeline</h2>
              <div className="space-y-0">
                {statusSteps.map((step, i) => {
                  const done = i <= currentStep;
                  const isLast = i === statusSteps.length - 1;
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${done ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                          <step.icon size={18} />
                        </div>
                        {!isLast && <div className={`w-0.5 h-10 ${done ? 'bg-green-500' : 'bg-gray-200'}`} />}
                      </div>
                      <div className="pt-2 pb-8">
                        <p className={`text-sm font-semibold ${done ? 'text-charcoal-800' : 'text-gray-400'}`}>{step.label}</p>
                        <p className={`text-xs ${done ? 'text-gray-500' : 'text-gray-400'}`}>{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {order.status === 'Cancelled' && (
            <div className="card p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <Clock className="text-red-500" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-charcoal-800">Order Cancelled</p>
                  <p className="text-sm text-gray-500">This order was cancelled. Refund will be processed within 5-7 business days.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Delivery address */}
          <div className="card p-5">
            <h2 className="font-bold text-charcoal-800 mb-3 flex items-center gap-2"><MapPin size={18} className="text-pink-600" /> Delivery Address</h2>
            <p className="text-sm font-medium text-charcoal-800">{order.address.name}</p>
            <p className="text-sm text-gray-500 mt-1">{order.address.address}</p>
            <p className="text-sm text-gray-500">{order.address.city}, {order.address.state} - {order.address.pincode}</p>
            <p className="text-sm text-gray-500 mt-1">Mobile: {order.address.mobile}</p>
          </div>

          {/* Price details */}
          <div className="card p-5">
            <h2 className="font-bold text-charcoal-800 mb-3">Price Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Item Price (x{order.quantity})</span><span className="text-charcoal-800">₹{(order.price * order.quantity).toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Delivery Charge</span><span className="text-green-600 font-medium">FREE</span></div>
              <div className="flex justify-between border-t border-gray-100 pt-2 mt-2"><span className="font-bold text-charcoal-900">Total</span><span className="font-bold text-charcoal-900">₹{(order.price * order.quantity).toLocaleString('en-IN')}</span></div>
            </div>
          </div>

          <Link to="/products" className="btn-primary w-full py-3 flex items-center justify-center gap-2">
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
