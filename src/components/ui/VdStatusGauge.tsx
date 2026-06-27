import React from 'react';

interface VdStatusGaugeProps {
  percentage: number | null;
  limit: number;
}

export const VdStatusGauge: React.FC<VdStatusGaugeProps> = ({ percentage, limit }) => {
  const isValid = percentage !== null && percentage <= limit;

  return (
    <div className="flex justify-between items-center pt-2.5 mt-1">
      <div className="flex flex-col">
        <span className="text-slate-400 text-xs font-medium">Voltage Drop Ratio</span>
        <span className="text-[10px] text-slate-500">Allowed Limit: ≤ {limit}%</span>
      </div>
      <div className="flex items-center gap-2.5">
        <span className={`font-mono text-sm font-bold ${isValid ? 'text-emerald-400' : 'text-rose-400'}`}>
          {percentage !== null ? `${percentage.toFixed(2)}%` : '—'}
        </span>
        <span
          className={`text-[10px] tracking-wider px-2 py-0.5 rounded-md font-bold border ${
            isValid
              ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
              : 'text-rose-400 border-rose-500/20 bg-rose-500/5'
          }`}
        >
          {isValid ? 'COMPLIANT' : 'CRITICAL'}
        </span>
      </div>
    </div>
  );
};