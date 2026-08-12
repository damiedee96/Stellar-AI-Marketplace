'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, Cpu, Zap } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-slate-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-stellar-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Commerce on Stellar</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            The Marketplace for{' '}
            <span className="bg-gradient-to-r from-brand-400 to-stellar-cyan bg-clip-text text-transparent">
              AI Services
            </span>
          </h1>

          <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Discover, access, and pay for AI-powered services using Stellar. Built for developers,
            businesses, and autonomous AI agents.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/marketplace" className="btn-primary px-6 py-3 text-base gap-2">
              Browse Marketplace
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/dashboard/services/new" className="btn-secondary px-6 py-3 text-base gap-2">
              <Cpu className="w-4 h-4" />
              Publish a Service
            </Link>
          </div>

          {/* Feature pills */}
          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {[
              { icon: Zap, label: 'Stellar Payments' },
              { icon: Cpu, label: 'AI-to-AI Commerce' },
              { icon: Sparkles, label: 'Pay-per-use' },
              { icon: Sparkles, label: 'Subscription Plans' },
              { icon: Zap, label: 'Soroban Smart Contracts' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/60 border border-slate-700 text-slate-400 text-sm"
              >
                <Icon className="w-3.5 h-3.5 text-brand-400" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
