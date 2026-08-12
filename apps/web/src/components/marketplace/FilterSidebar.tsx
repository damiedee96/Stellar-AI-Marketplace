'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { clsx } from 'clsx';

const categories = [
  'Language & Chat',
  'Image Generation',
  'Code Intelligence',
  'Data & Analytics',
  'Document AI',
  'Audio & Speech',
  'Knowledge Bases',
  'Safety & Moderation',
];

const paymentModels = [
  { label: 'Pay-per-use',  value: 'per_use' },
  { label: 'Subscription', value: 'subscription' },
  { label: 'Prepaid',      value: 'prepaid' },
];

interface FilterSidebarProps {
  selectedCategory?: string;
  selectedPayment?: string;
}

export function FilterSidebar({ selectedCategory, selectedPayment }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateFilter(key: string, value: string | undefined) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete('page');
    router.push(`/marketplace?${params.toString()}`);
  }

  return (
    <div className="space-y-6">
      {/* Category filter */}
      <div>
        <h3 className="text-white font-semibold text-sm mb-3">Category</h3>
        <div className="space-y-1">
          <button
            onClick={() => updateFilter('category', undefined)}
            className={clsx(
              'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
              !selectedCategory
                ? 'bg-brand-500/10 text-brand-400 font-medium'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            )}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilter('category', cat)}
              className={clsx(
                'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                selectedCategory === cat
                  ? 'bg-brand-500/10 text-brand-400 font-medium'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Payment model filter */}
      <div>
        <h3 className="text-white font-semibold text-sm mb-3">Payment Model</h3>
        <div className="space-y-1">
          <button
            onClick={() => updateFilter('payment', undefined)}
            className={clsx(
              'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
              !selectedPayment
                ? 'bg-brand-500/10 text-brand-400 font-medium'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            )}
          >
            All Models
          </button>
          {paymentModels.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => updateFilter('payment', value)}
              className={clsx(
                'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                selectedPayment === value
                  ? 'bg-brand-500/10 text-brand-400 font-medium'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
