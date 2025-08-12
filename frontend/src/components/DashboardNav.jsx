import React from 'react';

export default function DashboardNav({ isConnected }) {
  return (
    <nav className="sticky top-0 z-30 border-b border-white/10 bg-slate-900/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-cyan-400/20 neon-ring" />
          <h1 className="text-xl font-semibold tracking-wide neon-text">IoT Real-Time Dashboard</h1>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className={`h-2.5 w-2.5 rounded-full ${isConnected ? 'bg-emerald-400 pulse-dot' : 'bg-rose-400'}`}></span>
          <span className="text-slate-300">{isConnected ? 'Live' : 'Offline'}</span>
        </div>
      </div>
    </nav>
  );
}