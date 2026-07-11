import React from 'react';
import { CalculationResult, Inverter } from '@/types';

interface SummaryTabProps {
  stringRes: CalculationResult;
  mainDcRes: CalculationResult;
  acRes: CalculationResult;
  selectedInverter: Inverter | null;
  isInverterCompatible: boolean;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({
  stringRes, mainDcRes, acRes, selectedInverter, isInverterCompatible
}) => {
  const summaryRows = [
    { name: "◎ DC Sub-String Line", model: stringRes },
    { name: "▣ DC Main Power Trunk", model: mainDcRes },
    { name: "⚡ AC System Output Line", model: acRes }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="panel-card rounded-[2rem] border-white/10 p-6">
        <div className="mb-6 text-center">
          <h4 className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-300">Complete Plant Infrastructure Sizing Summary</h4>
          <p className="mt-3 text-sm text-slate-400">Consolidated sizing outcomes with clear pass/fail feedback and hardware compatibility.</p>
        </div>
        <div className="space-y-4">
          {summaryRows.map((row, idx) => (
            <div key={idx} className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-5 shadow-[0_20px_60px_rgba(2,6,23,0.18)] transition-all hover:border-sky-400/20 hover:bg-slate-900/95">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-100">{row.name}</p>
                  <p className="mt-1 text-[11px] text-slate-500 font-mono">Continuous Sizing Target Load: {row.model.designCurrent.toFixed(2)} A</p>
                </div>
                <div className="flex flex-col gap-3 sm:text-right">
                  <div className="text-left font-mono sm:text-right">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-slate-500">Gauge Size</p>
                    <p className="mt-1 text-sm font-semibold text-sky-300">{row.model.cableSize ? `${row.model.cableSize} mm²` : 'N/A'}</p>
                  </div>
                  <div className="text-left font-mono sm:text-right">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-slate-500">Line VD%</p>
                    <p className={`mt-1 text-sm font-semibold ${row.model.isPassed ? 'text-emerald-400' : 'text-rose-400'}`}>{row.model.voltageDropPercent?.toFixed(2) ?? '—'}%</p>
                  </div>
                </div>
                <span className={`self-start rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] ${row.model.isPassed ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-300' : 'border-rose-500/20 bg-rose-500/5 text-rose-300'}`}>
                  {row.model.isPassed ? 'PASS' : 'CHECK'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {selectedInverter && (
          <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-5 shadow-[0_20px_60px_rgba(2,6,23,0.18)]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500 mb-3">Integrated Hardware Anchor</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-100">{selectedInverter.brand} {selectedInverter.model}</p>
                <p className="mt-1 text-[11px] text-slate-500">{selectedInverter.ph === 1 ? 'Single-Phase' : 'Three-Phase'} Allocation System</p>
              </div>
              <div className="text-left font-mono sm:text-right">
                <p className="text-sm font-semibold text-amber-300">{selectedInverter.power} kW</p>
                <p className={`mt-1 text-[10px] font-bold uppercase ${isInverterCompatible ? 'text-emerald-300' : 'text-orange-300'}`}>{isInverterCompatible ? 'Compatible' : 'Inspect Details'}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="panel-card rounded-[2rem] border-white/10 p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">OCPD / Overcurrent Protection Coordination Guide</h4>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">Recommended minima</span>
        </div>
        <div className="space-y-3 font-mono text-xs text-slate-300">
          {[
            { label: 'DC Sub-String Protective Fuse Link', current: stringRes.designCurrent },
            { label: 'DC Main Isolation Circuit Breaker (MCB)', current: mainDcRes.designCurrent },
            { label: 'AC Main Influx Grid Circuit Breaker (MCCB)', current: acRes.designCurrent }
          ].map((item, index) => (
            <div key={index} className="flex flex-col gap-2 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-slate-400">{item.label}</span>
              <span className="text-sm font-semibold text-slate-100">≥ {item.current.toFixed(1)} A <span className="text-slate-500 font-normal">(Next standard rating up)</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};