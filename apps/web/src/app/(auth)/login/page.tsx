import { LoginForm } from '@/components/auth/LoginForm';
import { WalletConnect } from '@/components/auth/WalletConnect';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to Stellar AI Marketplace.',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Welcome back</h1>
          <p className="text-slate-400 mt-2">Sign in to access your account</p>
        </div>

        <div className="card p-8 space-y-6">
          <WalletConnect />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-700" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-900 px-2 text-slate-500">Or continue with email</span>
            </div>
          </div>

          <LoginForm />
        </div>

        <p className="text-center text-slate-500 text-sm mt-4">
          Don&apos;t have an account?{' '}
          <a href="/register" className="text-brand-400 hover:text-brand-300 font-medium">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
