import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="w-full bg-[#0B1120]/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo / Branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center font-black text-slate-900 shadow-lg shadow-amber-500/20 text-sm select-none">
            SVF
          </div>
          <div>
            <h1 className="text-sm font-black bg-gradient-to-r from-amber-400 via-orange-400 to-sky-400 bg-clip-text text-transparent tracking-tight">
              SHERRY VOLTFORGE
            </h1>
            <p className="text-[10px] text-slate-400 font-medium font-mono leading-none tracking-wider mt-0.5">
              SOLAR SUITE
            </p>
          </div>
        </div>

        {/* Global Metadata / Actions Status */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-lg px-2.5 py-1 text-[11px] font-mono text-slate-400">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_4px_#34d399]" />
            IEC 60364 Engine
          </div>
          <button 
            onClick={() => window.print()}
            className="text-xs font-bold bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 px-3.5 py-1.5 rounded-xl transition-all shadow-md shadow-slate-950/20 active:scale-95"
          >
            🖨️ Export PDF
          </button>
        </div>
      </div>
    </nav>
  );
};