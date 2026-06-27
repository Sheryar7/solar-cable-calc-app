import React from 'react';
import { InputField } from '../ui/InputField';
import { MetricRow } from '../ui/MetricRow';
import { VdStatusGauge } from '../ui/VdStatusGauge';
import { CalculationResult } from '@/types';
import { VOLTAGE_DROP_LIMITS } from '@/data/constants';

interface StringTabProps {
  isc: number;
  setIsc: (val: number) => void;
  vmpp: number;
  setVmpp: (val: number) => void;
  ns: number;
  setNs: (val: number) => void;
  lstr: number;
  setLstr: (val: number) => void;
  result: CalculationResult;
  vstr: number;
}

export const StringTab: React.FC<StringTabProps> = ({
  isc, setIsc,
  vmpp, setVmpp,
  ns, setNs,
  lstr, setLstr,
  result,
  vstr,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      {/* Inputs Column Block */}
      <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
        <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-1">
          String Configuration Parameters
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="Panel Short-Circuit Current (Isc)" unit="A" value={isc} onChange={setIsc} step={0.1} />
          <InputField label="Panel Max Power Voltage (Vmpp)" unit="V" value={vmpp} onChange={setVmpp} step={0.1} />
          <InputField label="Number of Panels in Series (Ns)" unit="panels" value={ns} onChange={setNs} min={1} />
          <InputField label="One-Way String Distance Run" unit="meters" value={lstr} onChange={setLstr} />
        </div>
      </div>

      {/* Mathematical Output Result Evaluation Block */}
      <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 shadow-md">
        <h4 className="text-xs font-bold text-sky-400 tracking-wider uppercase mb-3">
          Sizing Engine Evaluations
        </h4>
        <div className="space-y-1">
          <MetricRow label="Total Calculated String Voltage (Ns × Vmpp)" value={`${vstr.toFixed(1)} V`} />
          <MetricRow label="Calculated Design Current (Isc × 1.25 Continuous)" value={`${result.designCurrent.toFixed(2)} A`} isBold />
          <MetricRow label="Corrected Required Current Capacity (Iz)" value={`${result.requiredIz.toFixed(2)} A`} />
          <MetricRow label="Recommended Copper Core Size" value={result.cableSize ? `${result.cableSize} mm²` : "Exceeds 300mm² limits"} highlight />
          
          {result.cableSize && (
            <>
              <MetricRow label="Raw Physical Voltage Drop ΔV" value={`${result.voltageDrop?.toFixed(3) ?? '—'} V`} />
              <VdStatusGauge percentage={result.voltageDropPercent} limit={VOLTAGE_DROP_LIMITS.DC_STRING} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};