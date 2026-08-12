import { ArrowUpRight } from 'lucide-react';

const txns = [
  { id: '1', service: 'GPT-4 Proxy',     type: 'Per-use', amount: '0.02 XLM', status: 'settled', date: '2026-08-12' },
  { id: '2', service: 'Code Reviewer',   type: 'Per-use', amount: '0.05 XLM', status: 'settled', date: '2026-08-12' },
  { id: '3', service: 'Doc Summarizer',  type: 'Per-use', amount: '0.01 XLM', status: 'pending', date: '2026-08-11' },
  { id: '4', service: 'Image Gen',       type: 'Prepaid', amount: '5.00 XLM', status: 'settled', date: '2026-08-10' },
  { id: '5', service: 'Data Classifier', type: 'Sub',     amount: '2.50 XLM', status: 'settled', date: '2026-08-09' },
];

const statusColors: Record<string, string> = {
  settled: 'bg-green-500/10 text-green-400',
  pending: 'bg-amber-500/10 text-amber-400',
  failed:  'bg-red-500/10  text-red-400',
};

export function RecentTransactions() {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Recent Transactions</h3>
        <a href="/dashboard/payments" className="text-brand-400 hover:text-brand-300 text-sm flex items-center gap-1">
          View all <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="space-y-3">
        {txns.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{tx.service}</p>
              <p className="text-slate-500 text-xs">{tx.type} · {tx.date}</p>
            </div>
            <div className="flex items-center gap-3 ml-4">
              <span className="text-white text-sm font-medium">{tx.amount}</span>
              <span className={`badge text-xs ${statusColors[tx.status]}`}>{tx.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
