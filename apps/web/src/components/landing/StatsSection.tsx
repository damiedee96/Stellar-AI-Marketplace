const stats = [
  { label: 'AI Services Listed', value: '1,200+' },
  { label: 'Active Providers', value: '340+' },
  { label: 'Transactions Settled', value: '$2.4M+' },
  { label: 'AI-to-AI Transactions', value: '28K+' },
];

export function StatsSection() {
  return (
    <section className="bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-white">{value}</div>
              <div className="text-slate-400 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
