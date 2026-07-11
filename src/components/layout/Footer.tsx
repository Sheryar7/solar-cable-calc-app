import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="fixed bottom-0 left-1/2 right-1/2 z-40 w-screen -ml-[50vw] -mr-[50vw] border-t border-white/10 bg-[#06080f]/98 px-4 py-4 shadow-[0_-8px_30px_rgba(0,0,0,0.35)] sm:px-6 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-amber-500/70 via-transparent to-sky-400/70" />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 bg-transparent px-0 py-0 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1 text-slate-300 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400">
            SHERRY VOLTFORGE ENGINEERING SUITE
          </p>
          <p className="text-[11px] leading-5 text-slate-400 sm:text-[12px]">
            © {new Date().getFullYear()} All rights reserved. Built for solar installers, EPC teams, and grid consultants.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
            Compliance Standards
          </span>
          <div className="flex flex-wrap gap-2 text-[10px] font-medium text-slate-200">
            <span className="rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 transition-all hover:border-amber-400/40 hover:text-amber-300">
              IEC 60364-7-712
            </span>
            <span className="rounded-full border border-white/10 bg-slate-900/80 px-2.5 py-1 transition-all hover:border-sky-400/40 hover:text-sky-300">
              IEC 60364-5-52
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};