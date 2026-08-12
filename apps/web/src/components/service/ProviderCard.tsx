import Link from 'next/link';
import { Shield, Star, Package } from 'lucide-react';

interface ProviderCardProps {
  serviceId: string;
}

export function ProviderCard({ serviceId }: ProviderCardProps) {
  return (
    <div className="card p-6">
      <h2 className="text-white font-semibold mb-4">About the Provider</h2>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 font-bold text-lg">
          P
        </div>
        <div>
          <div className="text-white font-medium">Provider Name</div>
          <div className="flex items-center gap-1 text-green-400 text-xs">
            <Shield className="w-3 h-3" />
            Verified
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-800/50 rounded-lg p-3 text-center">
          <div className="text-white font-bold text-lg">4.9</div>
          <div className="text-slate-500 text-xs mt-0.5 flex items-center justify-center gap-1">
            <Star className="w-3 h-3 text-amber-400 fill-current" /> Avg Rating
          </div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3 text-center">
          <div className="text-white font-bold text-lg">12</div>
          <div className="text-slate-500 text-xs mt-0.5 flex items-center justify-center gap-1">
            <Package className="w-3 h-3" /> Services
          </div>
        </div>
      </div>

      <Link
        href="/providers/1"
        className="btn-secondary w-full justify-center text-sm"
      >
        View Provider Profile
      </Link>
    </div>
  );
}
