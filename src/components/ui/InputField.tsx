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
    <label className="flex w-full flex-col gap-1.5">
      <span className="text-xs font-medium tracking-wide text-slate-400">{label}</span>
      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition-all focus-within:border-amber-500/80 focus-within:ring-2 focus-within:ring-amber-500/15">
        <input
          type="number"
          value={Number.isNaN(value) ? '' : value}
          step={step}
          min={min}
          max={max}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="min-w-0 w-0 flex-1 bg-transparent text-sm font-mono font-medium text-white outline-none"
        />
        {unit && <span className="shrink-0 text-xs font-semibold text-slate-500">{unit}</span>}
      </div>
    </label>
  );
};