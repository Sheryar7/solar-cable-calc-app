import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-900/60 bg-slate-950/20 mt-12 py-6 text-center text-[10px] font-medium text-slate-500 tracking-wide space-y-1">
      <p>© {new Date().getFullYear()} Sherry VoltForge Engineering Suite. Built for Solar Installers & Grid Consultants.</p>
      <p className="font-mono text-slate-600">
        Compliance References: IEC 60364-7-712 (PV Systems) & IEC 60364-5-52 (Selection and Erection of Wiring).
      </p>
    </footer>
  );
};