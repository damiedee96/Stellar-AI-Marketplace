import { Navbar } from '@/components/layout/Navbar';

export function MarketplaceHeader() {
  return (
    <>
      <Navbar />
      <div className="bg-slate-900 border-b border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-white">AI Service Marketplace</h1>
          <p className="text-slate-400 mt-1">
            Discover and purchase AI-powered services. Pay with Stellar.
          </p>
        </div>
      </div>
    </>
  );
}
