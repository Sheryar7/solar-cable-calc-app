import React from 'react';
import { InputField } from '../ui/InputField';
import { SelectMenu } from '../ui/SelectMenu';
import { MetricRow } from '../ui/MetricRow';
import { VdStatusGauge } from '../ui/VdStatusGauge';
import { CalculationResult } from '@/types';
import { VOLTAGE_DROP_LIMITS } from '@/data/constants';

interface AcOutTabProps {
  pkw: number;
  setPkw: (val: number) => void;
  ph: string;
  setPh: (val: string) => void;
  pf: number;
  setPf: (val: number) => void;
  lac: number;
  setLac: (val: number) => void;
  result: CalculationResult;
}

export const AcOutTab: React.FC<AcOutTabProps> = ({
  pkw, setPkw,
  ph, setPh,
  pf, setPf,
  lac, setLac,
  result,
}) => {
  const currentLoadLabel = ph === '3' ? 'Load Current (3-Phase/400V)' : 'Load Current (1-Phase/230V)';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
        <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-1">
          AC Coupling Settings
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="Inverter Output Power" unit="kW" value={pkw} onChange={setPkw} step={0.5} />
          <InputField label="System Displacement Power Factor" value={pf} onChange={setPf} step={0.01} min={0.7} max={1.0} />
          <InputField label="One-Way AC Line Run Distance" unit="meters" value={lac} onChange={setLac} />
          <SelectMenu 
            label="Grid Utility Phases" 
            value={ph} 
            onChange={setPh} 
            options={[
              ['1', 'Single-Phase Supply (230V)'],
              ['3', 'Three-Phase Supply (400V)']
            ]} 
          />
        </div>
      </div>

      <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 shadow-md">
        <h4 className="text-xs font-bold text-sky-400 tracking-wider uppercase mb-3">
          AC Sizing Metrics
        </h4>
        <div className="space-y-1">
          <MetricRow label={currentLoadLabel} value={`${(result.designCurrent / 1.25).toFixed(2)} A`} />
          <MetricRow label="Calculated AC Design Current (× 1.25 Continuous)" value={`${result.designCurrent.toFixed(2)} A`} isBold />
          <MetricRow label="Corrected AC Required Capacity (Iz)" value={`${result.requiredIz.toFixed(2)} A`} />
          <MetricRow label="Recommended AC Wire Gauge" value={result.cableSize ? `${result.cableSize} mm²` : "Exceeds 300mm² limits"} highlight />
          
          {result.cableSize && (
            <>
              <MetricRow label="Raw Line Voltage Drop ΔV" value={`${result.voltageDrop?.toFixed(3) ?? '—'} V`} />
              <VdStatusGauge percentage={result.voltageDropPercent} limit={VOLTAGE_DROP_LIMITS.AC_OUTPUT} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};