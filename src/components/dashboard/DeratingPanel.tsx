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
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-amber-400 text-sm">⚙️</span>
        <h3 className="text-xs font-bold text-amber-400 tracking-widest uppercase">
          Environmental Derating (IEC 60364-5-52)
        </h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
      <div className="mt-3 flex items-center justify-between border-t border-slate-800/60 pt-2.5 text-xs font-mono">
        <span className="text-slate-500">Combined Correction Coefficient (Kd = Kt × Kg):</span>
        <span className="text-amber-500 font-bold">{kd.toFixed(3)}</span>
      </div>
    </div>
  );
};