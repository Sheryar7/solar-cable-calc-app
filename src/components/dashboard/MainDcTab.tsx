import React from 'react';
import { InputField } from '../ui/InputField';
import { MetricRow } from '../ui/MetricRow';
import { VdStatusGauge } from '../ui/VdStatusGauge';
import { CalculationResult } from '@/types';
import { VOLTAGE_DROP_LIMITS } from '@/data/constants';

interface MainDcTabProps {
  np: number;
  setNp: (val: number) => void;
  lmain: number;
  setLmain: (val: number) => void;
  result: CalculationResult;
  vstr: number;
  isc: number;
}

export const MainDcTab: React.FC<MainDcTabProps> = ({
  np, setNp,
  lmain, setLmain,
  result,
  vstr,
  isc,
}) => {
  const totalArrayCurrent = isc * np;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 items-start">
      <div className="lg:col-span-3 panel-card rounded-[2rem] border-white/10 p-6 animate-fade-in">
        <div className="space-y-3">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-200">Combiner Trunk Configurations</h4>
            <p className="mt-2 text-sm text-slate-400">Define parallel string counts and DC trunk routing to validate main cable selection.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField label="Number of Parallel Strings (Np)" unit="strings" value={np} onChange={setNp} min={1} />
            <InputField label="One-Way DC Main Distance Run" unit="meters" value={lmain} onChange={setLmain} />
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 panel-card rounded-[2rem] border-white/10 p-6 shadow-[0_28px_80px_rgba(2,6,23,0.28)] animate-fade-in">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">Sizing Engine Evaluations</h4>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">DC main insight</span>
        </div>
        <div className="space-y-2">
          <MetricRow label="Total Combined Array Current" value={`${totalArrayCurrent.toFixed(2)} A`} />
          <MetricRow label="Calculated Main Design Current (× 1.25 Continuous)" value={`${result.designCurrent.toFixed(2)} A`} isBold />
          <MetricRow label="Corrected Required Current Capacity (Iz)" value={`${result.requiredIz.toFixed(2)} A`} />
          <MetricRow label="Recommended Copper Trunk Size" value={result.cableSize ? `${result.cableSize} mm²` : "Exceeds 300mm² limits"} highlight />
          {result.cableSize && (
            <>
              <MetricRow label="Raw Physical Voltage Drop ΔV" value={`${result.voltageDrop?.toFixed(3) ?? '—'} V`} />
              <VdStatusGauge percentage={result.voltageDropPercent} limit={VOLTAGE_DROP_LIMITS.DC_MAIN} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};