import { MapPin, Phone, Edit2, Trash2, Check } from 'lucide-react';

export default function AddressCard({ address, selected, onSelect, onEdit, onDelete }) {
  return (
    <div className={`card p-4 cursor-pointer transition-all ${selected ? 'border-pink-500 ring-2 ring-pink-200' : 'hover:border-pink-300'}`} onClick={onSelect}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-pink-600" />
          <h4 className="font-semibold text-charcoal-800">{address.name}</h4>
          {address.type && <span className="badge bg-pink-100 text-pink-700">{address.type}</span>}
        </div>
        {selected && <Check size={18} className="text-pink-600" />}
      </div>
      <p className="text-sm text-charcoal-600 mb-1">{address.address}</p>
      <p className="text-sm text-charcoal-600">{address.city}, {address.state} - {address.pincode}</p>
      <p className="text-sm text-charcoal-600 mt-1 flex items-center gap-1.5">
        <Phone size={14} /> {address.mobile}
      </p>
      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
        <button onClick={(e) => { e.stopPropagation(); onEdit?.(address); }} className="flex items-center gap-1 text-xs text-charcoal-500 hover:text-pink-600 transition-colors">
          <Edit2 size={13} /> Edit
        </button>
        <button onClick={(e) => { e.stopPropagation(); onDelete?.(address); }} className="flex items-center gap-1 text-xs text-charcoal-500 hover:text-red-500 transition-colors">
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </div>
  );
}
