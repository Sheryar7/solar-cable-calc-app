import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#030712]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-sky-500 font-black text-sm text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.25)] select-none">
            SVF
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight text-white">
              SHERRY VOLTFORGE
            </h1>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.28em] text-slate-400">
              Solar Engineering Suite
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-mono text-slate-300 md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
            IEC 60364 Engine
          </div>
          <button
            onClick={() => window.print()}
            className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-all hover:bg-white/10 hover:text-white active:scale-95"
          >
            🖨️ Export PDF
          </button>
        </div>
      </div>
    </nav>
  );
};