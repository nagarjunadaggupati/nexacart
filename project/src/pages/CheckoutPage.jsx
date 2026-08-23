import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  MapPin, CreditCard, Wallet, Building2, Banknote, Check,
  Shield, ChevronRight, Plus
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

export default function CheckoutPage() {
  const { items, totalMRP, totalPrice, totalDiscount } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: '', mobile: '', address: '', city: '', state: '', pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [errors, setErrors] = useState({});

  const deliveryCharge = totalPrice > 499 ? 0 : 40;
  const finalTotal = totalPrice + deliveryCharge;

  const validate = () => {
    const errs = {};
    if (!address.name.trim()) errs.name = 'Name is required';
    if (!/^\d{10}$/.test(address.mobile)) errs.mobile = 'Enter a valid 10-digit mobile';
    if (!address.address.trim()) errs.address = 'Address is required';
    if (!address.city.trim()) errs.city = 'City is required';
    if (!address.state.trim()) errs.state = 'State is required';
    if (!/^\d{6}$/.test(address.pincode)) errs.pincode = 'Enter a valid 6-digit pincode';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fill all required fields', 'error');
      return;
    }
    if (items.length === 0) {
      showToast('Your cart is empty', 'error');
      return;
    }
    const orderId = 'NC' + Date.now().toString().slice(-8);
    const order = {
      id: orderId,
      items,
      address,
      total: finalTotal,
      paymentMethod,
      date: new Date().toLocaleDateString('en-IN'),
      status: 'Confirmed',
    };
    localStorage.setItem('nexcart-last-order', JSON.stringify(order));
    const orders = JSON.parse(localStorage.getItem('nexcart-orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('nexcart-orders', JSON.stringify(orders));
    navigate('/order-success');
  };

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Cart', to: '/cart' },
    { label: 'Checkout' },
  ];

  const paymentOptions = [
    { id: 'upi', label: 'UPI', desc: 'Pay using any UPI app', icon: Wallet },
    { id: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard, RuPay', icon: CreditCard },
    { id: 'netbanking', label: 'Net Banking', desc: 'All major banks supported', icon: Building2 },
    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive', icon: Banknote },
  ];

  if (items.length === 0) {
    return (
      <div className="container-app py-4 md:py-6">
        <Breadcrumb items={breadcrumbItems} />
        <div className="text-center py-20">
          <p className="text-charcoal-600 mb-4">Your cart is empty. Add items before checkout.</p>
          <Link to="/products" className="btn-primary px-6 py-2.5 inline-block">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-2xl md:text-3xl font-bold font-display text-charcoal-900 mt-3 mb-6">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Address */}
          <div className="card p-5">
            <h2 className="font-bold text-charcoal-800 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-pink-600" /> Delivery Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-charcoal-700 block mb-1">Full Name *</label>
                <input type="text" value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} className="input-field" placeholder="Enter your name" />
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-charcoal-700 block mb-1">Mobile Number *</label>
                <input type="tel" value={address.mobile} onChange={(e) => setAddress({ ...address, mobile: e.target.value })} className="input-field" placeholder="10-digit mobile" maxLength="10" />
                {errors.mobile && <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-charcoal-700 block mb-1">Address *</label>
                <textarea value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} className="input-field" rows="2" placeholder="House no, Street, Area" />
                {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-charcoal-700 block mb-1">City *</label>
                <input type="text" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} className="input-field" placeholder="City" />
                {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-charcoal-700 block mb-1">State *</label>
                <input type="text" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} className="input-field" placeholder="State" />
                {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-charcoal-700 block mb-1">Pincode *</label>
                <input type="text" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} className="input-field" placeholder="6-digit pincode" maxLength="6" />
                {errors.pincode && <p className="text-xs text-red-500 mt-1">{errors.pincode}</p>}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="card p-5">
            <h2 className="font-bold text-charcoal-800 mb-4">Order Summary</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg border border-gray-100" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-charcoal-800 line-clamp-1">{item.name}</h3>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold text-charcoal-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="card p-5">
            <h2 className="font-bold text-charcoal-800 mb-4 flex items-center gap-2">
              <CreditCard size={20} className="text-pink-600" /> Payment Method
            </h2>
            <div className="space-y-2">
              {paymentOptions.map((opt) => (
                <label key={opt.id} className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${paymentMethod === opt.id ? 'border-pink-500 bg-pink-50' : 'border-gray-200 hover:border-pink-300'}`}>
                  <input type="radio" name="payment" checked={paymentMethod === opt.id} onChange={() => setPaymentMethod(opt.id)} className="w-4 h-4 text-pink-600 focus:ring-pink-500" />
                  <opt.icon size={20} className="text-pink-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-charcoal-800">{opt.label}</p>
                    <p className="text-xs text-gray-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs text-gray-500">
              <Shield size={15} className="text-green-600" /> Your payment information is secure and encrypted
            </div>
          </div>
        </div>

        {/* Summary */}
        <div>
          <div className="card p-5 sticky top-32">
            <h2 className="font-bold text-charcoal-800 mb-4">Price Details</h2>
            <div className="space-y-2.5 text-sm border-t border-gray-100 pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Total MRP ({items.length} items)</span>
                <span className="text-charcoal-800 font-medium">₹{totalMRP.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span className="font-medium">− ₹{totalDiscount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Charge</span>
                <span className={deliveryCharge === 0 ? 'text-green-600 font-medium' : 'text-charcoal-800'}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-3 mt-3">
                <span className="font-bold text-charcoal-900">Total Payable</span>
                <span className="font-bold text-charcoal-900 text-lg">₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button type="submit" className="w-full btn-primary py-3 mt-5 flex items-center justify-center gap-2">
              Place Order <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
