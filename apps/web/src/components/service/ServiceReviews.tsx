import { Star } from 'lucide-react';

interface ServiceReviewsProps {
  serviceId: string;
}

const MOCK_REVIEWS = [
  {
    id: '1',
    author: 'dev_alice',
    rating: 5,
    comment: 'Incredibly fast and accurate. The pay-per-use model is very fair for our use case.',
    date: '2026-07-15',
  },
  {
    id: '2',
    author: 'build_bob',
    rating: 5,
    comment: 'Integrated into our agent pipeline in under an hour. Stellar payments work flawlessly.',
    date: '2026-07-02',
  },
  {
    id: '3',
    author: 'ml_charlie',
    rating: 4,
    comment: 'Great service overall. Occasional latency spikes but the quality is top-notch.',
    date: '2026-06-20',
  },
];

export function ServiceReviews({ serviceId }: ServiceReviewsProps) {
  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold text-white mb-5">Reviews</h2>
      <div className="space-y-5">
        {MOCK_REVIEWS.map((review) => (
          <div key={review.id} className="border-b border-slate-800 last:border-0 pb-5 last:pb-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400 text-sm font-bold">
                  {review.author[0].toUpperCase()}
                </div>
                <span className="text-white text-sm font-medium">{review.author}</span>
              </div>
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-slate-400 text-sm">{review.comment}</p>
            <p className="text-slate-600 text-xs mt-1">{review.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
