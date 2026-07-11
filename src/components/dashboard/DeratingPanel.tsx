import React from 'react';
import { InputField } from '../ui/InputField';

interface DeratingPanelProps {
  kt: number;
  setKt: (val: number) => void;
  kg: number;
  setKg: (val: number) => void;
  kd: number;
}

export const DeratingPanel: React.FC<DeratingPanelProps> = ({ kt, setKt, kg, setKg, kd }) => {
  return (
    <div className="animate-fade-in panel-card rounded-[2rem] border-white/10 p-6">
      <div className="mb-6 flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-300 shadow-[0_0_28px_rgba(56,189,248,0.18)]">
          ⚙️
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-slate-400">Environmental Derating</p>
          <p className="text-[11px] text-slate-500">IEC 60364-5-52 coefficients for thermal and grouping correction.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField 
          label="Ambient Temp Factor (Kt)" 
          value={kt} 
          onChange={setKt} 
          step={0.01} 
          min={0.4} 
          max={1.0} 
        />
        <InputField 
          label="Conduit Grouping Factor (Kg)" 
          value={kg} 
          onChange={setKg} 
          step={0.01} 
          min={0.3} 
          max={1.0} 
        />
      </div>
      <div className="mt-6 rounded-3xl bg-white/5 border border-white/10 px-4 py-3 text-sm font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <span className="block text-slate-400 text-xs uppercase tracking-[0.3em]">Combined Correction Coefficient</span>
        <span className="mt-1 text-amber-300 text-lg font-semibold">Kd = {kd.toFixed(3)}</span>
      </div>
    </div>
  );
};