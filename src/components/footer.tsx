// src/components/footer.tsx

import React from "react";
import { Sun, ShieldCheck, Cpu, FileCheck2, Heart, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-slate-200/50 border-t-2 border-orange-500/80 mt-20 text-slate-800">
      {/* Top Engineering Capabilities Bar */}
      <div className="w-full px-6 md:px-12 py-5 border-b border-slate-300/70 bg-slate-100/80 backdrop-blur-sm">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm text-orange-600 border border-slate-200">
              <Sun className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">
              IEC 60364 / 62548 <span className="block text-[10px] font-normal text-slate-600">Standard PV Sizing</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm text-orange-600 border border-slate-200">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">
              Auto Electrical Protection <span className="block text-[10px] font-normal text-slate-600">DC/AC Breakers & SPD</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm text-orange-600 border border-slate-200">
              <Cpu className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">
              Voltage Drop Engine <span className="block text-[10px] font-normal text-slate-600">Strict &lt;3.0% Conductor Limits</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm text-orange-600 border border-slate-200">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <div className="text-xs font-bold text-slate-900">
              Print Single-Line Summary <span className="block text-[10px] font-normal text-slate-600">Export PDF Report</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Layout */}
      <div className="w-full px-6 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Brand & Mission Statement */}
        <div className="lg:col-span-5 space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-orange-600 text-white rounded-md font-black text-xs">
              SSA
            </div>
            <span className="text-base font-extrabold tracking-tight text-slate-900">
              Sherry Solar Calc App
            </span>
          </div>
          <p className="text-xs text-slate-600 font-medium leading-relaxed max-w-md">
            Professional multi-step solar photovoltaic engineering suite built for rapid array sizing, conductor cross-section calculation, battery autonomy estimation, and electrical protection design.
          </p>
        </div>

        {/* Engine Specs Badges */}
        <div className="lg:col-span-3 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
            System Parameters
          </span>
          <div className="space-y-1.5 text-xs font-mono text-slate-700">
            <div className="flex justify-between items-center bg-white/70 px-2.5 py-1 rounded border border-slate-300/80">
              <span className="text-slate-500 font-sans">Grid Base:</span>
              <span className="font-bold">230V / 400V</span>
            </div>
            <div className="flex justify-between items-center bg-white/70 px-2.5 py-1 rounded border border-slate-300/80">
              <span className="text-slate-500 font-sans">Derating Factor:</span>
              <span className="font-bold">1.25x Continuous</span>
            </div>
          </div>
        </div>

        {/* Engineering Disclaimer */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
            Design Notice
          </span>
          <p className="text-[11px] text-slate-600 leading-relaxed bg-amber-50/60 p-3 rounded-lg border border-amber-200/80 font-medium">
            Results derived from nominal engineering formulas. Field installations require verification against local codes (NEC / IEC) and utility interconnect regulations.
          </p>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="w-full px-6 md:px-12 py-4 bg-slate-300/40 border-t border-slate-300/70 text-xs text-slate-600 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="font-semibold text-slate-700">
          © {new Date().getFullYear()} Sherry Solar Calc App. <span className="font-normal text-slate-500">Engineering Utility Engine v1.0</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium">
          Crafted with <Heart className="w-3.5 h-3.5 text-orange-600 fill-orange-600" /> for Solar System Engineers
        </div>
      </div>
    </footer>
  );
}