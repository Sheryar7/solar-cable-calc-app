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
    <div className="flex justify-between items-center py-2 border-b border-slate-800/60 last:border-0">
      <span className="text-slate-400 text-xs font-medium">{label}</span>
      <span
        className={`text-sm font-mono tracking-tight ${
          highlight
            ? 'text-amber-400 font-bold'
            : isBold
            ? 'text-slate-100 font-semibold'
            : 'text-slate-300'
        }`}
      >
        {value}
      </span>
    </div>
  );
};