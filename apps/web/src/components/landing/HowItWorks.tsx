import { Search, CreditCard, Zap, BarChart2 } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'Browse or search the marketplace to find AI services that fit your use case.',
    step: '01',
  },
  {
    icon: CreditCard,
    title: 'Pay with Stellar',
    description: 'Pay per request, subscribe monthly, or load prepaid credits using Stellar assets.',
    step: '02',
  },
  {
    icon: Zap,
    title: 'Execute',
    description: 'Trigger the AI service via API after payment. Get results asynchronously or in real-time.',
    step: '03',
  },
  {
    icon: BarChart2,
    title: 'Track & Settle',
    description: 'View transparent usage history. Providers receive automated Stellar settlements.',
    step: '04',
  },
];

export function HowItWorks() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">How It Works</h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            From discovery to settlement — a seamless loop for buying and selling AI services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

          {steps.map(({ icon: Icon, title, description, step }) => (
            <div key={step} className="relative text-center">
              <div className="relative inline-block">
                <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-brand-400" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center">
                  {step.replace('0', '')}
                </span>
              </div>
              <h3 className="text-white font-semibold text-lg">{title}</h3>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
