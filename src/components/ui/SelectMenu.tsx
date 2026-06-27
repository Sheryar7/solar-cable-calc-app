import React from 'react';

interface SelectMenuProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: [string, string][];
}

export const SelectMenu: React.FC<SelectMenuProps> = ({ label, value, onChange, options }) => {
  return (
    <label className="flex flex-col gap-1.5 w-full">
      <span className="text-xs font-medium text-slate-400 tracking-wide">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-white text-sm font-medium outline-none focus:border-amber-500/80 focus:ring-2 focus:ring-amber-500/10 transition-all cursor-pointer appearance-none"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
          backgroundSize: '16px'
        }}
      >
        {options.map(([val, lbl]) => (
          <option key={val} value={val} className="bg-slate-900 text-white">
            {lbl}
          </option>
        ))}
      </select>
    </label>
  );
};