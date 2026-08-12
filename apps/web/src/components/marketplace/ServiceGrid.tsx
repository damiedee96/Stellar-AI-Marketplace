import Link from 'next/link';
import { Star, Zap, ArrowRight } from 'lucide-react';

interface ServiceGridProps {
  searchParams: {
    q?: string;
    category?: string;
    sort?: string;
    page?: string;
    payment?: string;
  };
}

// Placeholder data – in production, this would be fetched from the API via the search params
const MOCK_SERVICES = Array.from({ length: 12 }, (_, i) => ({
  id: `service-${i + 1}`,
  name: `AI Service ${i + 1}`,
  description: 'A powerful AI service for automating complex tasks with natural language understanding.',
  category: ['Language & Chat', 'Code Intelligence', 'Document AI', 'Data & Analytics'][i % 4],
  pricing: {
    model: (['per_use', 'subscription', 'prepaid'] as const)[i % 3],
    amount: ((i + 1) * 0.01).toFixed(3),
    unit: 'XLM',
  },
  rating: parseFloat((4.5 + Math.random() * 0.5).toFixed(1)),
  reviewCount: Math.floor(Math.random() * 400) + 20,
  provider: { name: `Provider ${String.fromCharCode(65 + i)}` },
}));

export async function ServiceGrid({ searchParams }: ServiceGridProps) {
  // TODO: Replace with real API call using searchParams as filters
  const services = MOCK_SERVICES;

  if (services.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-400">No services found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-slate-400 text-sm">{services.length} services found</p>
        <select className="input w-auto text-sm" aria-label="Sort services">
          <option value="relevance">Most Relevant</option>
          <option value="rating">Top Rated</option>
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {services.map((service) => (
          <Link
            key={service.id}
            href={`/marketplace/${service.id}`}
            className="card p-5 hover:border-brand-500/40 transition-all duration-200 group flex flex-col"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand-400" />
              </div>
              <span className="badge bg-slate-800 text-slate-400 text-xs">{service.category}</span>
            </div>

            <h3 className="text-white font-semibold group-hover:text-brand-300 transition-colors">
              {service.name}
            </h3>
            <p className="text-slate-400 text-sm mt-1 line-clamp-2 flex-1">{service.description}</p>

            <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-white font-semibold text-sm">
                  {service.pricing.amount} {service.pricing.unit}
                  {service.pricing.model === 'per_use' && ' / req'}
                  {service.pricing.model === 'subscription' && ' / mo'}
                  {service.pricing.model === 'prepaid' && ' prepaid'}
                </div>
                <div className="text-slate-500 text-xs mt-0.5">by {service.provider.name}</div>
              </div>
              <div className="flex items-center gap-1 text-amber-400 text-sm">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{service.rating}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
