import Link from 'next/link';
import { Star, Zap } from 'lucide-react';

// Placeholder featured services – in production fetched from the API
const featured = [
  {
    id: '1',
    name: 'GPT-4 Turbo Proxy',
    description: 'Enterprise-grade GPT-4 Turbo access with rate limiting, caching, and audit logs.',
    category: 'Language & Chat',
    price: '0.02 XLM / request',
    rating: 4.9,
    reviews: 312,
    provider: 'OpenAI Hub',
    badge: 'Top Rated',
  },
  {
    id: '2',
    name: 'Code Review Agent',
    description: 'Automated code reviews with security scanning, best practices, and refactoring suggestions.',
    category: 'Code Intelligence',
    price: '0.05 XLM / review',
    rating: 4.8,
    reviews: 189,
    provider: 'DevAI Labs',
    badge: 'Featured',
  },
  {
    id: '3',
    name: 'Document Summarizer',
    description: 'Extract key insights from PDFs, Word docs, and web pages in seconds.',
    category: 'Document AI',
    price: '0.01 XLM / page',
    rating: 4.7,
    reviews: 245,
    provider: 'DocMind',
    badge: 'New',
  },
];

export function FeaturedServices() {
  return (
    <section className="bg-slate-900/50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white">Featured Services</h2>
            <p className="text-slate-400 mt-2">Curated top-performing AI services.</p>
          </div>
          <Link href="/marketplace" className="text-brand-400 hover:text-brand-300 text-sm font-medium">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((service) => (
            <Link
              key={service.id}
              href={`/marketplace/${service.id}`}
              className="card p-6 hover:border-brand-500/40 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-200 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-brand-400" />
                </div>
                <span className="badge bg-brand-500/10 text-brand-400">{service.badge}</span>
              </div>

              <h3 className="text-white font-semibold text-lg group-hover:text-brand-300 transition-colors">
                {service.name}
              </h3>
              <p className="text-slate-400 text-sm mt-1 line-clamp-2">{service.description}</p>

              <div className="mt-4 flex items-center gap-2">
                <span className="badge bg-slate-800 text-slate-400">{service.category}</span>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold text-sm">{service.price}</div>
                  <div className="text-slate-500 text-xs mt-0.5">by {service.provider}</div>
                </div>
                <div className="flex items-center gap-1 text-amber-400 text-sm">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{service.rating}</span>
                  <span className="text-slate-500">({service.reviews})</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
