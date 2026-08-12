import { notFound } from 'next/navigation';
import { ServiceHeader } from '@/components/service/ServiceHeader';
import { ServiceDetails } from '@/components/service/ServiceDetails';
import { ServicePricing } from '@/components/service/ServicePricing';
import { ServiceReviews } from '@/components/service/ServiceReviews';
import { ProviderCard } from '@/components/service/ProviderCard';
import type { Metadata } from 'next';

interface ServicePageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  // In production, fetch service data here
  return {
    title: `AI Service ${params.id}`,
    description: 'AI-powered service available on Stellar AI Marketplace.',
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            <ServiceHeader serviceId={params.id} />
            <ServiceDetails serviceId={params.id} />
            <ServiceReviews serviceId={params.id} />
          </div>
          {/* Sidebar */}
          <div className="space-y-6">
            <ServicePricing serviceId={params.id} />
            <ProviderCard serviceId={params.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
