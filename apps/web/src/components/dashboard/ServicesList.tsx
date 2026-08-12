import Link from 'next/link';
import { Plus, Edit, BarChart3, Zap } from 'lucide-react';

const services = [
  { id: '1', name: 'GPT-4 Proxy',      status: 'active',   requests: 12400, revenue: '248.00 XLM' },
  { id: '2', name: 'Code Reviewer',    status: 'active',   requests: 5800,  revenue: '290.00 XLM' },
  { id: '3', name: 'Doc Summarizer',   status: 'active',   requests: 9200,  revenue: '92.00 XLM'  },
  { id: '4', name: 'Image Classifier', status: 'inactive', requests: 320,   revenue: '16.00 XLM'  },
];

const statusStyle: Record<string, string> = {
  active:   'bg-green-500/10 text-green-400',
  inactive: 'bg-slate-700 text-slate-400',
  draft:    'bg-amber-500/10 text-amber-400',
};

export function ServicesList() {
  return (
    <div className="card">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
        <h3 className="text-white font-semibold">Your Services</h3>
        <Link href="/dashboard/services/new" className="btn-primary text-sm px-3 py-1.5 gap-1.5">
          <Plus className="w-3.5 h-3.5" />
          New Service
        </Link>
      </div>

      <div className="divide-y divide-slate-800">
        {services.map((svc) => (
          <div key={svc.id} className="flex items-center gap-4 px-5 py-4">
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-brand-400" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm">{svc.name}</p>
              <p className="text-slate-500 text-xs">{svc.requests.toLocaleString()} requests</p>
            </div>

            <span className={`badge text-xs ${statusStyle[svc.status]}`}>{svc.status}</span>
            <span className="text-white text-sm font-medium w-28 text-right">{svc.revenue}</span>

            <div className="flex items-center gap-1.5">
              <Link
                href={`/dashboard/services/${svc.id}/analytics`}
                className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="View analytics"
              >
                <BarChart3 className="w-4 h-4" />
              </Link>
              <Link
                href={`/dashboard/services/${svc.id}/edit`}
                className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Edit service"
              >
                <Edit className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
