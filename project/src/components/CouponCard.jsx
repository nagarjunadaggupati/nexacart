import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';

export default function CouponCard({ offer }) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(offer.code);
    setCopied(true);
    showToast('Coupon code copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative rounded-xl overflow-hidden bg-gradient-to-br ${offer.bg} p-5 text-white card-hover`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="badge bg-white/20 text-white">{offer.type}</span>
        </div>
        <span className="text-2xl font-bold font-display">{offer.discount}</span>
      </div>
      <h3 className="text-lg font-bold font-display mb-1">{offer.title}</h3>
      <p className="text-sm text-white/80 mb-4">{offer.description}</p>
      <div className="flex items-center gap-2">
        <div className="flex-1 border-2 border-dashed border-white/40 rounded-lg px-3 py-2 text-center">
          <span className="text-sm font-bold tracking-wider">{offer.code}</span>
        </div>
        <button onClick={handleCopy} className="bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition-colors" aria-label="Copy code">
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </div>
      <p className="text-xs text-white/60 mt-3">Valid till {offer.validTill}</p>
    </div>
  );
}
