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
    <div className="space-y-6">
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5">
        <h4 className="text-xs font-bold text-amber-400 tracking-widest uppercase text-center mb-4">Complete Plant Infrastructure Sizing Summary</h4>
        <div className="space-y-3">
          {summaryRows.map((row, idx) => (
            <div key={idx} className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div>
                <p className="text-sm font-bold text-slate-200">{row.name}</p>
                <p className="text-[11px] text-slate-500 font-mono mt-0.5">Continuous Sizing Target Load: {row.model.designCurrent.toFixed(2)} A</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-left sm:text-right font-mono">
                  <p className="text-xs text-slate-500">Gauge Size</p>
                  <p className="text-sm font-bold text-sky-400">{row.model.cableSize ? `${row.model.cableSize} mm²` : 'N/A'}</p>
                </div>
                <div className="text-left sm:text-right font-mono">
                  <p className="text-xs text-slate-500">Line VD%</p>
                  <p className={`text-sm font-bold ${row.model.isPassed ? 'text-emerald-400' : 'text-rose-400'}`}>{row.model.voltageDropPercent?.toFixed(2) ?? '—'}%</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border tracking-wider ${row.model.isPassed ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' : 'text-rose-400 border-rose-500/20 bg-rose-500/5'}`}>
                  {row.model.isPassed ? 'PASS' : 'CHECK'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {selectedInverter && (
          <div className="mt-4 pt-4 border-t border-slate-800/80">
            <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-2">Integrated Hardware Anchor</p>
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 flex justify-between items-center">
              <div>
                <p className="text-sm font-bold text-slate-200">{selectedInverter.brand} {selectedInverter.model}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{selectedInverter.ph === 1 ? 'Single-Phase' : 'Three-Phase'} Allocation System</p>
              </div>
              <div className="text-right font-mono">
                <p className="text-sm font-bold text-amber-400">{selectedInverter.power} kW</p>
                <p className={`text-[10px] font-bold uppercase ${isInverterCompatible ? 'text-emerald-400' : 'text-orange-400'}`}>{isInverterCompatible ? 'Compatible' : 'Inspect Details'}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Safety Breaker Sizing Rule Box */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <h4 className="text-xs font-bold text-sky-400 tracking-widest uppercase mb-3">OCPD / Overcurrent Protection Coordination Guide</h4>
        <div className="space-y-2 font-mono text-xs">
          {[
            { label: "DC Sub-String Protective Fuse Link", current: stringRes.designCurrent },
            { label: "DC Main Isolation Circuit Breaker (MCB)", current: mainDcRes.designCurrent },
            { label: "AC Main Influx Grid Circuit Breaker (MCCB)", current: acRes.designCurrent }
          ].map((item, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-slate-800 last:border-0">
              <span className="text-slate-400">{item.label}</span>
              <span className="text-slate-200 font-bold">≥ {item.current.toFixed(1)} A <span className="text-slate-500 font-normal font-sans">(Next standard rating up)</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};