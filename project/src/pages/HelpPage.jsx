import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Package, CreditCard, RotateCcw, Truck, MessageCircle,
  ChevronDown, Mail, Phone, MapPin, HelpCircle
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';

const faqData = [
  {
    category: 'Orders',
    icon: Package,
    questions: [
      { q: 'How can I track my order?', a: 'Go to My Orders page, find your order and click "Track Order" to see real-time status updates.' },
      { q: 'Can I modify my order after placing it?', a: 'Orders can be modified within 1 hour of placement. Go to My Orders and select the order you want to modify.' },
      { q: 'How do I cancel my order?', a: 'You can cancel your order from My Orders page before it gets shipped. If already shipped, you can return it after delivery.' },
      { q: 'What if I receive a damaged product?', a: 'We apologize for the inconvenience. You can request a replacement or refund within 7 days of delivery.' },
    ],
  },
  {
    category: 'Payments',
    icon: CreditCard,
    questions: [
      { q: 'What payment methods are accepted?', a: 'We accept UPI, Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking, and Cash on Delivery.' },
      { q: 'Is it safe to save my card details?', a: 'Yes, your card details are encrypted and stored securely. We never share your payment information with anyone.' },
      { q: 'How do I get a refund?', a: 'Refunds are processed within 5-7 business days to the original payment method.' },
      { q: 'Are there any EMI options?', a: 'Yes, No Cost EMI is available on select products for orders above ₹3000 with major bank credit cards.' },
    ],
  },
  {
    category: 'Returns & Refunds',
    icon: RotateCcw,
    questions: [
      { q: 'What is the return policy?', a: 'You can return most items within 7 days of delivery. The product must be unused and in its original packaging.' },
      { q: 'How do I initiate a return?', a: 'Go to My Orders, select the order, and click "Return". Fill in the reason and submit your request.' },
      { q: 'When will I get my refund?', a: 'Refunds are processed within 5-7 business days after we receive and inspect the returned product.' },
      { q: 'Can I exchange a product?', a: 'Yes, exchanges are available for size/color issues on fashion items within 7 days of delivery.' },
    ],
  },
  {
    category: 'Shipping',
    icon: Truck,
    questions: [
      { q: 'What are the delivery charges?', a: 'Free delivery on orders above ₹499. A flat ₹40 charge applies to orders below ₹499.' },
      { q: 'How long does delivery take?', a: 'Standard delivery takes 3-5 business days. Express delivery (1-2 days) is available in select cities.' },
      { q: 'Do you deliver to all locations?', a: 'We deliver to over 19,000 pin codes across India. Enter your pincode at checkout to check availability.' },
      { q: 'Can I change my delivery address?', a: 'You can change the address before the order is shipped from My Orders page.' },
    ],
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full py-3.5 text-left">
        <span className="text-sm font-medium text-charcoal-800 pr-4">{q}</span>
        <ChevronDown size={18} className={`text-gray-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="text-sm text-gray-500 pb-4 leading-relaxed animate-fade-in">{a}</p>}
    </div>
  );
}

export default function HelpPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Orders');

  const filteredFaqs = faqData.find((f) => f.category === activeCategory)?.questions.filter(
    (item) => !search || item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase())
  ) || [];

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Help Center' },
  ];

  return (
    <div className="container-app py-4 md:py-6">
      <Breadcrumb items={breadcrumbItems} />

      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-pink-500 via-rose-600 to-pink-700 p-8 md:p-12 mt-4 mb-8 text-white">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle size={28} />
            <h1 className="text-2xl md:text-3xl font-bold font-display">Help Center</h1>
          </div>
          <p className="text-pink-100 mb-6">How can we help you? Search our knowledge base or browse by category.</p>
          <div className="relative">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for help..."
              className="w-full bg-white rounded-lg pl-11 pr-4 py-3 text-charcoal-800 text-sm focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Category sidebar */}
        <aside className="lg:col-span-1">
          <div className="card p-3 sticky top-32">
            <nav className="space-y-1">
              {faqData.map((cat) => (
                <button
                  key={cat.category}
                  onClick={() => { setActiveCategory(cat.category); setSearch(''); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${activeCategory === cat.category ? 'bg-pink-50 text-pink-600' : 'text-charcoal-600 hover:bg-gray-50'}`}
                >
                  <cat.icon size={18} />
                  <span className="text-sm font-medium">{cat.category}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* FAQ content */}
        <div className="lg:col-span-3">
          <div className="card p-6">
            <h2 className="text-lg font-bold text-charcoal-800 mb-4 flex items-center gap-2">
              {(() => {
                const Icon = faqData.find((f) => f.category === activeCategory)?.icon;
                return Icon ? <Icon size={20} className="text-pink-600" /> : null;
              })()}
              {activeCategory} Help
            </h2>

            {filteredFaqs.length === 0 ? (
              <p className="text-sm text-gray-500 py-8 text-center">No results found for "{search}"</p>
            ) : (
              <div>
                {filteredFaqs.map((item, i) => (
                  <FAQItem key={i} q={item.q} a={item.a} />
                ))}
              </div>
            )}
          </div>

          {/* Contact support */}
          <div className="card p-6 mt-6">
            <h2 className="text-lg font-bold text-charcoal-800 mb-4 flex items-center gap-2">
              <MessageCircle size={20} className="text-pink-600" /> Contact Support
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-lg bg-pink-50">
                <Mail className="mx-auto text-pink-600 mb-2" size={24} />
                <p className="text-sm font-medium text-charcoal-800">Email Us</p>
                <p className="text-xs text-gray-500 mt-1">support@nexcart.com</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-pink-50">
                <Phone className="mx-auto text-pink-600 mb-2" size={24} />
                <p className="text-sm font-medium text-charcoal-800">Call Us</p>
                <p className="text-xs text-gray-500 mt-1">1800-123-4567</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-pink-50">
                <MapPin className="mx-auto text-pink-600 mb-2" size={24} />
                <p className="text-sm font-medium text-charcoal-800">Visit Us</p>
                <p className="text-xs text-gray-500 mt-1">Bengaluru, India</p>
              </div>
            </div>
            <div className="mt-4 text-center text-xs text-gray-400">
              Support hours: Monday to Sunday, 8:00 AM - 10:00 PM IST
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
