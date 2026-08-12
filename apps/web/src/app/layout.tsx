import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { QueryProvider } from '@/providers/QueryProvider';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Stellar AI Marketplace',
    template: '%s | Stellar AI Marketplace',
  },
  description:
    'Discover, access, and pay for AI-powered services using the Stellar network. The decentralized marketplace for AI commerce.',
  keywords: ['AI marketplace', 'Stellar', 'Soroban', 'AI services', 'decentralized', 'AI agents'],
  openGraph: {
    title: 'Stellar AI Marketplace',
    description: 'Decentralized marketplace for AI-powered services on Stellar',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <QueryProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#1e2030',
                  color: '#e2e8f0',
                  border: '1px solid #334155',
                },
              }}
            />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
