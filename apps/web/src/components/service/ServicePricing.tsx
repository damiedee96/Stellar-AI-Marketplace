'use client';

import { Zap, CreditCard, RefreshCw } from 'lucide-react';

interface ServicePricingProps {
  serviceId: string;
}

const plans = [
  {
    id: 'per_use',
    icon: Zap,
    label: 'Pay-per-use',
    price: '0.02 XLM',
    unit: '/ request',
    description: 'Only pay for what you use.',
    recommended: false,
  },
  {
    id: 'subscription',
    icon: RefreshCw,
    label: 'Subscription',
    price: '5.00 XLM',
    unit: '/ month',
    description: '1,000 requests included monthly.',
    recommended: true,
  },
  {
    id: 'prepaid',
    icon: CreditCard,
    label: 'Prepaid Credits',
    price: '10.00 XLM',
    unit: '600 requests',
    description: 'Buy credits, use anytime.',
    recommended: false,
  },
];

export function ServicePricing({ serviceId }: ServicePricingProps) {
  return (
    <div className="card p-6">
      <h2 className="text-white font-semibold mb-4">Choose a Plan</h2>
      <div className="space-y-3">
        {plans.map(({ id, icon: Icon, label, price, unit, description, recommended }) => (
          <div
            key={id}
            className={`rounded-xl border p-4 cursor-pointer transition-colors ${
              recommended
                ? 'border-brand-500 bg-brand-500/5'
                : 'border-slate-700 hover:border-slate-600'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-brand-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium text-sm">{label}</span>
                  {recommended && (
                    <span className="badge bg-brand-500/10 text-brand-400 text-xs">Popular</span>
                  )}
                </div>
                <div className="text-white font-bold mt-1">
                  {price} <span className="text-slate-400 font-normal text-sm">{unit}</span>
                </div>
                <p className="text-slate-500 text-xs mt-1">{description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="btn-primary w-full mt-5 py-3 gap-2">
        <Zap className="w-4 h-4" />
        Purchase with Stellar
      </button>

      <p className="text-slate-500 text-xs text-center mt-3">
        Payments settled on Stellar network via Soroban smart contracts.
      </p>
    </div>
  );
}
