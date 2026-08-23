import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, MapPin, ArrowRight, ShoppingBag } from 'lucide-react';

export default function OrderSuccessPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('nexcart-last-order');
    if (saved) setOrder(JSON.parse(saved));
  }, []);

  const deliveryDate = new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="container-app py-8 md:py-12">
      <div className="max-w-2xl mx-auto">
        {/* Success animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4 animate-scale-in">
            <CheckCircle2 size={48} className="text-green-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900 mb-2">Order Placed Successfully!</h1>
          <p className="text-sm text-gray-500">Thank you for shopping with NexCart. Your order is confirmed.</p>
        </div>

        {order && (
          <div className="card p-6 space-y-5">
            {/* Order ID + delivery */}
            <div className="flex flex-col sm:flex-row justify-between gap-4 pb-4 border-b border-gray-100">
              <div>
                <p className="text-xs text-gray-500">Order ID</p>
                <p className="text-sm font-bold text-charcoal-800">{order.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Order Date</p>
                <p className="text-sm font-bold text-charcoal-800">{order.date}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Estimated Delivery</p>
                <p className="text-sm font-bold text-pink-600">{deliveryDate}</p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="font-semibold text-charcoal-800 mb-3">Order Timeline</h3>
              <div className="flex items-center justify-between relative">
                <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-200" />
                <div className="absolute top-4 left-0 h-0.5 bg-green-500" style={{ width: '25%' }} />
                {[
                  { icon: CheckCircle2, label: 'Ordered', done: true },
                  { icon: Package, label: 'Confirmed', done: true },
                  { icon: Truck, label: 'Shipped', done: false },
                  { icon: Truck, label: 'Out for Delivery', done: false },
                  { icon: MapPin, label: 'Delivered', done: false },
                ].map((step, i) => (
                  <div key={i} className="relative z-10 flex flex-col items-center gap-1.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.done ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'}`}>
                      <step.icon size={16} />
                    </div>
                    <span className={`text-[10px] font-medium ${step.done ? 'text-green-600' : 'text-gray-400'} text-center`}>{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Items */}
            <div className="border-t border-gray-100 pt-4">
              <h3 className="font-semibold text-charcoal-800 mb-3">Order Summary</h3>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg border border-gray-100" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-charcoal-800 line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-charcoal-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 pt-3 border-t border-gray-100">
                <span className="font-bold text-charcoal-900">Total Paid</span>
                <span className="font-bold text-charcoal-900 text-lg">₹{order.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Delivery address */}
            <div className="border-t border-gray-100 pt-4">
              <h3 className="font-semibold text-charcoal-800 mb-2 flex items-center gap-1.5"><MapPin size={16} className="text-pink-600" /> Delivery Address</h3>
              <p className="text-sm text-charcoal-700">{order.address.name}</p>
              <p className="text-sm text-gray-500">{order.address.address}, {order.address.city}, {order.address.state} - {order.address.pincode}</p>
              <p className="text-sm text-gray-500">Mobile: {order.address.mobile}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <Link to="/orders" className="flex-1 btn-outline py-3 flex items-center justify-center gap-2">
            View Orders
          </Link>
          <Link to="/products" className="flex-1 btn-primary py-3 flex items-center justify-center gap-2">
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
