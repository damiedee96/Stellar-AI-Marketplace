'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import {
  LayoutDashboard, Package, BarChart3, Wallet, Star, Settings, Zap, Plus,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard',             label: 'Overview',   icon: LayoutDashboard },
  { href: '/dashboard/services',    label: 'Services',   icon: Package },
  { href: '/dashboard/analytics',   label: 'Analytics',  icon: BarChart3 },
  { href: '/dashboard/payments',    label: 'Payments',   icon: Wallet },
  { href: '/dashboard/reputation',  label: 'Reputation', icon: Star },
  { href: '/dashboard/settings',    label: 'Settings',   icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="px-4 h-16 flex items-center border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <div className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white text-sm">Stellar AI</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
              pathname === href
                ? 'bg-brand-500/10 text-brand-400 font-medium'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            )}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Publish CTA */}
      <div className="p-3 border-t border-slate-800">
        <Link href="/dashboard/services/new" className="btn-primary w-full justify-center gap-2 text-sm py-2">
          <Plus className="w-3.5 h-3.5" />
          New Service
        </Link>
      </div>
    </aside>
  );
}
