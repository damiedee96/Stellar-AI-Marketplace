import { Star, Shield, Zap } from 'lucide-react';

interface ServiceHeaderProps {
  serviceId: string;
}

export function ServiceHeader({ serviceId }: ServiceHeaderProps) {
  return (
    <div className="card p-6">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-2xl bg-brand-500/10 flex items-center justify-center flex-shrink-0">
          <Zap className="w-8 h-8 text-brand-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-white">AI Service {serviceId}</h1>
            <span className="badge bg-green-500/10 text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block mr-1.5" />
              Active
            </span>
          </div>
          <p className="text-slate-400">
            A powerful AI service for automating complex tasks with natural language understanding and generation.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-3">
            <div className="flex items-center gap-1 text-amber-400 text-sm">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-medium">4.8</span>
              <span className="text-slate-500">(312 reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 text-sm">
              <Shield className="w-4 h-4 text-green-400" />
              <span>Verified Provider</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
