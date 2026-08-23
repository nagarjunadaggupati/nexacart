import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User, Package, Heart, MapPin, CreditCard, Ticket, Bell,
  HelpCircle, LogOut, ChevronRight, Settings, ShoppingBag
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

export default function AccountPage() {
  const [activeSection, setActiveSection] = useState('profile');
  const { wishlistCount } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package, link: '/orders' },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, link: '/wishlist', badge: wishlistCount },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
    { id: 'payments', label: 'Payment Methods', icon: CreditCard },
    { id: 'coupons', label: 'My Coupons', icon: Ticket },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'help', label: 'Help Center', icon: HelpCircle, link: '/help' },
  ];

  const handleLogout = () => {
    showToast('Logged out successfully', 'info');
    navigate('/');
  };

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'My Account' },
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-4">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="card p-5 sticky top-32">
            <div className="flex items-center gap-3 mb-5 pb-5 border-b border-gray-100">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white font-bold text-xl">
                U
              </div>
              <div>
                <p className="font-bold text-charcoal-800">NexCart User</p>
                <p className="text-xs text-gray-500">user@nexcart.com</p>
              </div>
            </div>

            <nav className="space-y-1">
              {menuItems.map((item) => {
                const content = (
                  <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${activeSection === item.id ? 'bg-pink-50 text-pink-600' : 'text-charcoal-600 hover:bg-gray-50'}`}>
                    <item.icon size={18} />
                    <span className="text-sm font-medium flex-1">{item.label}</span>
                    {item.badge > 0 && (
                      <span className="bg-pink-600 text-white text-xs font-bold rounded-full px-2 py-0.5">{item.badge}</span>
                    )}
                    <ChevronRight size={16} className="text-gray-300" />
                  </div>
                );
                return item.link ? (
                  <Link key={item.id} to={item.link}>{content}</Link>
                ) : (
                  <div key={item.id} onClick={() => setActiveSection(item.id)}>{content}</div>
                );
              })}
              <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500 hover:bg-red-50 transition-all">
                <LogOut size={18} />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeSection === 'profile' && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-charcoal-800 mb-5">My Profile</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-charcoal-700 block mb-1">Full Name</label>
                  <input type="text" defaultValue="NexCart User" className="input-field" />
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal-700 block mb-1">Email</label>
                  <input type="email" defaultValue="user@nexcart.com" className="input-field" />
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal-700 block mb-1">Mobile</label>
                  <input type="tel" defaultValue="9876543210" className="input-field" />
                </div>
                <div>
                  <label className="text-sm font-medium text-charcoal-700 block mb-1">Gender</label>
                  <select className="input-field">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <button onClick={() => showToast('Profile updated!')} className="btn-primary px-6 py-2.5 text-sm">Save Changes</button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'addresses' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-charcoal-800">Saved Addresses</h2>
                <button onClick={() => showToast('Add address feature coming soon', 'info')} className="btn-outline px-4 py-2 text-sm">+ Add New</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-2 border-pink-500 rounded-xl p-4 relative">
                  <span className="badge bg-pink-100 text-pink-700 mb-2">Home</span>
                  <p className="font-semibold text-charcoal-800">NexCart User</p>
                  <p className="text-sm text-charcoal-600 mt-1">123 MG Road, Indiranagar, Bengaluru, Karnataka - 560038</p>
                  <p className="text-sm text-charcoal-600 mt-1">Mobile: 9876543210</p>
                </div>
                <div className="border-2 border-gray-200 rounded-xl p-4">
                  <span className="badge bg-blue-100 text-blue-700 mb-2">Work</span>
                  <p className="font-semibold text-charcoal-800">NexCart User</p>
                  <p className="text-sm text-charcoal-600 mt-1">456 Tech Park, Whitefield, Bengaluru, Karnataka - 560066</p>
                  <p className="text-sm text-charcoal-600 mt-1">Mobile: 9876543210</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'payments' && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-charcoal-800 mb-5">Payment Methods</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-charcoal-800">•••• •••• •••• 4242</p>
                    <p className="text-xs text-gray-500">Expires 12/27</p>
                  </div>
                  <span className="badge bg-green-100 text-green-700">Default</span>
                </div>
                <div className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl">
                  <div className="w-12 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded flex items-center justify-center text-white text-xs font-bold">MC</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-charcoal-800">•••• •••• •••• 8888</p>
                    <p className="text-xs text-gray-500">Expires 08/26</p>
                  </div>
                </div>
                <button onClick={() => showToast('Add card feature coming soon', 'info')} className="w-full border-2 border-dashed border-gray-300 rounded-xl py-4 text-sm text-gray-500 hover:border-pink-400 hover:text-pink-600 transition-all">+ Add New Card</button>
              </div>
            </div>
          )}

          {activeSection === 'coupons' && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-charcoal-800 mb-5">My Coupons</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { code: 'NEW500', desc: 'Flat ₹500 off on first order', valid: 'Dec 31, 2026', bg: 'from-pink-500 to-rose-600' },
                  { code: 'FASHION60', desc: '60% off on fashion items', valid: 'Sep 15, 2026', bg: 'from-rose-500 to-pink-700' },
                ].map((c) => (
                  <div key={c.code} className={`bg-gradient-to-br ${c.bg} rounded-xl p-5 text-white`}>
                    <p className="text-2xl font-bold font-display">{c.code}</p>
                    <p className="text-sm text-white/80 mt-1">{c.desc}</p>
                    <p className="text-xs text-white/60 mt-3">Valid till {c.valid}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-charcoal-800 mb-5">Notifications</h2>
              <div className="space-y-3">
                {[
                  { title: 'Order Shipped', desc: 'Your order NC12345678 has been shipped', time: '2 hours ago', unread: true },
                  { title: 'Flash Sale Alert', desc: 'Up to 80% off on electronics. Shop now!', time: '5 hours ago', unread: true },
                  { title: 'Order Delivered', desc: 'Your order NC12345677 was delivered', time: '1 day ago', unread: false },
                  { title: 'New Coupon', desc: 'You got a new coupon: NEW500', time: '2 days ago', unread: false },
                ].map((n, i) => (
                  <div key={i} className={`flex gap-3 p-3 rounded-lg ${n.unread ? 'bg-pink-50' : ''}`}>
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.unread ? 'bg-pink-600' : 'bg-gray-300'}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-charcoal-800">{n.title}</p>
                      <p className="text-sm text-gray-500">{n.desc}</p>
                      <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
