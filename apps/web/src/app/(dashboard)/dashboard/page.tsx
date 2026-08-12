import { DashboardStats } from '@/components/dashboard/DashboardStats';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { ServicesList } from '@/components/dashboard/ServicesList';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Provider Dashboard',
  description: 'Manage your AI services, monitor usage, and track revenue.',
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Provider Dashboard</h1>
        <p className="text-slate-400 mt-1">Manage your AI services and track performance.</p>
      </div>

      <DashboardStats />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RevenueChart />
        <RecentTransactions />
      </div>

      <ServicesList />
    </div>
  );
}
