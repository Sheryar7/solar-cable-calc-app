import React from 'react';

interface InputFieldProps {
  label: string;
  unit?: string;
  value: number;
  onChange: (val: number) => void;
  step?: number;
  min?: number;
  max?: number;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  unit,
  value,
  onChange,
  step = 1,
  min = 0,
  max,
}) => {
  return (
    <label className="flex flex-col gap-1.5 w-full">
      <span className="text-xs font-medium text-slate-400 tracking-wide">{label}</span>
      <div className="flex items-center gap-2 bg-slate-800/60 border border-slate-700/80 rounded-xl px-3.5 py-2.5 focus-within:border-amber-500/80 focus-within:ring-2 focus-within:ring-amber-500/10 transition-all">
        <input
          type="number"
          value={Number.isNaN(value) ? '' : value}
          step={step}
          min={min}
          max={max}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="flex-1 bg-transparent text-white text-sm font-mono font-medium outline-none w-0 min-w-0"
        />
        {unit && <span className="text-slate-500 text-xs font-semibold select-none shrink-0">{unit}</span>}
      </div>
    </label>
  );
};