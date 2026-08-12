import { Suspense } from 'react';
import { MarketplaceHeader } from '@/components/marketplace/MarketplaceHeader';
import { ServiceGrid } from '@/components/marketplace/ServiceGrid';
import { FilterSidebar } from '@/components/marketplace/FilterSidebar';
import { SearchBar } from '@/components/marketplace/SearchBar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketplace',
  description: 'Discover and purchase AI-powered services on the Stellar network.',
};

interface MarketplacePageProps {
  searchParams: {
    q?: string;
    category?: string;
    sort?: string;
    page?: string;
    payment?: string;
  };
}

export default function MarketplacePage({ searchParams }: MarketplacePageProps) {
  return (
    <div className="min-h-screen bg-slate-950">
      <MarketplaceHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar defaultValue={searchParams.q} />
        <div className="mt-8 flex gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebar
              selectedCategory={searchParams.category}
              selectedPayment={searchParams.payment}
            />
          </aside>
          <main className="flex-1 min-w-0">
            <Suspense fallback={<ServiceGridSkeleton />}>
              <ServiceGrid searchParams={searchParams} />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}

function ServiceGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="card p-5 animate-pulse">
          <div className="h-12 w-12 rounded-xl bg-slate-800 mb-4" />
          <div className="h-4 bg-slate-800 rounded w-3/4 mb-2" />
          <div className="h-3 bg-slate-800 rounded w-full mb-1" />
          <div className="h-3 bg-slate-800 rounded w-2/3 mb-4" />
          <div className="flex justify-between">
            <div className="h-5 bg-slate-800 rounded w-20" />
            <div className="h-8 bg-slate-800 rounded w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}
