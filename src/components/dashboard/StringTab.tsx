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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 items-start">
      <div className="lg:col-span-3 panel-card rounded-[2rem] border-white/10 p-6 space-y-5 animate-fade-in">
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-200">String Configuration Parameters</h4>
          <p className="text-sm text-slate-400">Adjust the core string inputs to instantly evaluate cable sizing and voltage drop performance.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField label="Panel Short-Circuit Current (Isc)" unit="A" value={isc} onChange={setIsc} step={0.1} />
          <InputField label="Panel Max Power Voltage (Vmpp)" unit="V" value={vmpp} onChange={setVmpp} step={0.1} />
          <InputField label="Number of Panels in Series (Ns)" unit="panels" value={ns} onChange={setNs} min={1} />
          <InputField label="One-Way String Distance Run" unit="meters" value={lstr} onChange={setLstr} />
        </div>
      </div>

      <div className="lg:col-span-2 panel-card rounded-[2rem] border-white/10 p-6 shadow-[0_28px_80px_rgba(2,6,23,0.28)] animate-fade-in">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">Sizing Engine Evaluations</h4>
          <span className="rounded-full border border-sky-400/20 bg-sky-400/5 px-3 py-1 text-[11px] text-sky-200">Real-time output</span>
        </div>
        <div className="space-y-2">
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