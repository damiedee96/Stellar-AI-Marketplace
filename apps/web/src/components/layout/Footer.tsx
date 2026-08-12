import Link from 'next/link';
import { Zap, Github, Twitter } from 'lucide-react';

const footerLinks = {
  Marketplace: [
    { label: 'Browse Services', href: '/marketplace' },
    { label: 'Categories', href: '/marketplace?view=categories' },
    { label: 'Top Providers', href: '/providers' },
    { label: 'Featured', href: '/marketplace?featured=true' },
  ],
  Developers: [
    { label: 'API Docs', href: '/docs/api' },
    { label: 'SDK', href: '/docs/sdk' },
    { label: 'Publish a Service', href: '/dashboard/services/new' },
    { label: 'Soroban Contracts', href: '/docs/contracts' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  Legal: [
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-white">Stellar AI</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              The decentralized marketplace for AI-powered services, powered by Stellar.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="https://github.com/damiedee96/Stellar-AI-Marketplace" className="text-slate-500 hover:text-white transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" className="text-slate-500 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-white font-semibold text-sm mb-4">{section}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Stellar AI Marketplace. All rights reserved.
          </p>
          <p className="text-slate-600 text-sm">
            Built on{' '}
            <a href="https://stellar.org" className="text-brand-400 hover:text-brand-300" target="_blank" rel="noopener noreferrer">
              Stellar
            </a>
            {' '}+{' '}
            <a href="https://stellar.org/soroban" className="text-brand-400 hover:text-brand-300" target="_blank" rel="noopener noreferrer">
              Soroban
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
