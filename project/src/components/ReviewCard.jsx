import { ThumbsUp, BadgeCheck } from 'lucide-react';
import Rating from './Rating';

export default function ReviewCard({ review }) {
  return (
    <div className="border-b border-gray-100 pb-5 last:border-b-0">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold text-sm">
          {review.author.charAt(0)}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-charcoal-800">{review.author}</p>
            {review.verified && (
              <span className="flex items-center gap-0.5 text-xs text-green-600 font-medium">
                <BadgeCheck size={13} /> Verified
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500">{review.date}</p>
        </div>
      </div>
      <div className="mb-2">
        <Rating value={review.rating} size="sm" />
      </div>
      <h4 className="text-sm font-semibold text-charcoal-800 mb-1">{review.title}</h4>
      <p className="text-sm text-charcoal-600 mb-3">{review.review}</p>
      <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-pink-600 transition-colors">
        <ThumbsUp size={14} /> Helpful ({review.helpful})
      </button>
    </div>
  );
}
