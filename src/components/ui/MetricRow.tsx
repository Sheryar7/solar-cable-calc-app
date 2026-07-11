import React from 'react';

interface MetricRowProps {
  label: string;
  value: string;
  isBold?: boolean;
  highlight?: boolean;
}

export const MetricRow: React.FC<MetricRowProps> = ({
  label,
  value,
  isBold = false,
  highlight = false,
}) => {
  return (
    <div className="flex items-center justify-between border-b border-white/10 py-2 last:border-0">
      <span className="text-xs font-medium text-slate-400">{label}</span>
      <span
        className={`text-sm font-mono tracking-tight ${
          highlight
            ? 'font-bold text-amber-400'
            : isBold
            ? 'font-semibold text-slate-100'
            : 'text-slate-300'
        }`}
      >
        {value}
      </span>
    </div>
  );
};