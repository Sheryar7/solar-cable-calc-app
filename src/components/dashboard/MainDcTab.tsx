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
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div>
          <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-1">
            Combiner Trunk Configurations
          </h4>
          <p className="text-[11px] text-slate-500">
            Note: Standard inputs like panel Isc and string Vmpp are bound to the String Tab definitions.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="Number of Parallel Strings (Np)" unit="strings" value={np} onChange={setNp} min={1} />
          <InputField label="One-Way DC Main Distance Run" unit="meters" value={lmain} onChange={setLmain} />
        </div>
      </div>

      <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 shadow-md">
        <h4 className="text-xs font-bold text-sky-400 tracking-wider uppercase mb-3">
          Sizing Engine Evaluations
        </h4>
        <div className="space-y-1">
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