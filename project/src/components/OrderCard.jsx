import { Link } from 'react-router-dom';
import { Package, MapPin, ChevronRight } from 'lucide-react';

export default function OrderCard({ order }) {
  const statusColors = {
    Pending: 'bg-amber-100 text-amber-700',
    Confirmed: 'bg-blue-100 text-blue-700',
    Shipped: 'bg-purple-100 text-purple-700',
    'Out for Delivery': 'bg-orange-100 text-orange-700',
    Delivered: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="card p-4 md:p-5">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Order ID:</span>
          <span className="text-sm font-semibold text-charcoal-800">{order.id}</span>
        </div>
        <span className={`badge ${statusColors[order.status] || statusColors.Pending}`}>{order.status}</span>
      </div>
      <div className="flex gap-3 md:gap-4">
        <img src={order.image} alt={order.productName} className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-lg border border-gray-100 shrink-0" />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm md:text-base font-medium text-charcoal-800 line-clamp-2 mb-1">{order.productName}</h3>
          <p className="text-xs text-gray-500 mb-2">Ordered on {order.date}</p>
          <p className="text-sm font-bold text-charcoal-900">₹{order.price.toLocaleString('en-IN')}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 mt-4 pt-3 border-t border-gray-100">
        <Link to={`/orders/${order.id}`} className="flex items-center gap-1 text-sm font-medium text-pink-600 hover:text-pink-700 transition-colors">
          View Details <ChevronRight size={15} />
        </Link>
        {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
          <button className="flex items-center gap-1 text-sm font-medium text-charcoal-600 hover:text-pink-600 transition-colors ml-auto">
            <MapPin size={15} /> Track Order
          </button>
        )}
      </div>
    </div>
  );
}
