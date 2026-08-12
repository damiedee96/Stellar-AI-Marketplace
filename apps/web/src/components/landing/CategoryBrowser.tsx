import Link from 'next/link';
import { MessageSquare, ImageIcon, Code2, BarChart3, FileText, Mic, Database, Shield } from 'lucide-react';

const categories = [
  { label: 'Language & Chat',    icon: MessageSquare, href: '/marketplace?category=language',    count: 320 },
  { label: 'Image Generation',   icon: ImageIcon,     href: '/marketplace?category=image',       count: 215 },
  { label: 'Code Intelligence',  icon: Code2,         href: '/marketplace?category=code',        count: 178 },
  { label: 'Data & Analytics',   icon: BarChart3,     href: '/marketplace?category=data',        count: 143 },
  { label: 'Document AI',        icon: FileText,      href: '/marketplace?category=documents',   count: 97  },
  { label: 'Audio & Speech',     icon: Mic,           href: '/marketplace?category=audio',       count: 84  },
  { label: 'Knowledge Bases',    icon: Database,      href: '/marketplace?category=knowledge',   count: 61  },
  { label: 'Safety & Moderation',icon: Shield,        href: '/marketplace?category=safety',      count: 48  },
];

export function CategoryBrowser() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Browse by Category</h2>
          <p className="text-slate-400 mt-3">Find AI services tailored to your specific needs.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map(({ label, icon: Icon, href, count }) => (
            <Link
              key={label}
              href={href}
              className="card p-5 hover:border-brand-500/50 hover:bg-slate-800/50 transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center mb-3 group-hover:bg-brand-500/20 transition-colors">
                <Icon className="w-5 h-5 text-brand-400" />
              </div>
              <div className="font-medium text-slate-200 text-sm">{label}</div>
              <div className="text-slate-500 text-xs mt-1">{count} services</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
