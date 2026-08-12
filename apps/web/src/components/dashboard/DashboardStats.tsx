import { TrendingUp, Zap, DollarSign, Star } from 'lucide-react';

const stats = [
  { label: 'Total Revenue',      value: '1,240 XLM',  change: '+12.4%', icon: DollarSign, color: 'text-green-400' },
  { label: 'Total Requests',     value: '48,392',      change: '+8.1%',  icon: Zap,        color: 'text-brand-400' },
  { label: 'Active Services',    value: '5',           change: '+1',     icon: TrendingUp, color: 'text-cyan-400' },
  { label: 'Average Rating',     value: '4.8',         change: '+0.1',   icon: Star,       color: 'text-amber-400' },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map(({ label, value, change, icon: Icon, color }) => (
        <div key={label} className="card p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-400 text-sm">{label}</p>
              <p className="text-2xl font-bold text-white mt-1">{value}</p>
              <p className={`text-sm mt-1 ${color}`}>{change} this month</p>
            </div>
            <div className={`w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
