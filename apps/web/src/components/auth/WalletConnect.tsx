'use client';

import { useState } from 'react';
import { Wallet } from 'lucide-react';

export function WalletConnect() {
  const [isConnecting, setIsConnecting] = useState(false);

  async function handleConnect() {
    setIsConnecting(true);
    // TODO: Integrate with Freighter / Albedo wallet
    await new Promise((r) => setTimeout(r, 1500));
    setIsConnecting(false);
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting}
      className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-slate-600 bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
    >
      <Wallet className="w-5 h-5 text-brand-400" />
      {isConnecting ? 'Connecting Wallet...' : 'Connect Stellar Wallet'}
    </button>
  );
}
