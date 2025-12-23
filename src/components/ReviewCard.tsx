import { NormalizedReview } from '@/lib/types';
import { useState } from 'react';

interface ReviewCardProps {
    review: NormalizedReview;
    onTogglePublic: (id: string, isPublic: boolean) => void;
}

export default function ReviewCard({ review, onTogglePublic }: ReviewCardProps) {
    const [isUpdating, setIsUpdating] = useState(false);

    const handleToggle = async () => {
        setIsUpdating(true);
        await onTogglePublic(review.id, !review.isPublic);
        setIsUpdating(false);
    };

    const formattedDate = new Date(review.date).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="font-semibold text-slate-900">{review.guestName}</h3>
                    <p className="text-sm text-slate-500">{review.listingName}</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${review.source === 'Hostaway' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100'}`}>
                        {review.source}
                    </span>
                    <div className="bg-emerald-50 text-emerald-700 font-bold px-2 py-1 rounded-lg text-sm">
                        {review.rating.toFixed(1)} ★
                    </div>
                </div>
            </div>

            <div className="mb-4">
                <p className="text-slate-700 text-sm leading-relaxed">{review.comment}</p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                <div className="text-xs text-slate-400">{formattedDate}</div>

                <button
                    onClick={handleToggle}
                    disabled={isUpdating}
                    className={`
            relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-slate-600 focus:ring-offset-2
            ${review.isPublic ? 'bg-emerald-500' : 'bg-slate-200'}
          `}
                    aria-pressed={review.isPublic}
                >
                    <span className="sr-only">Use setting</span>
                    <span
                        aria-hidden="true"
                        className={`
              pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
              ${review.isPublic ? 'translate-x-5' : 'translate-x-0'}
            `}
                    />
                </button>
            </div>
            {review.isPublic && <span className="text-xs text-emerald-600 font-medium absolute bottom-6 right-20">Visible on site</span>}
        </div>
    );
}
