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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 items-start">
      <div className="lg:col-span-3 panel-card rounded-[2rem] border-white/10 p-6 animate-fade-in">
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-200">AC Coupling Settings</h4>
          <p className="text-sm text-slate-400">Tune inverter output, power factor, and AC cabling distance for the final grid connection.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

      <div className="lg:col-span-2 panel-card rounded-[2rem] border-white/10 p-6 shadow-[0_28px_80px_rgba(2,6,23,0.28)] animate-fade-in">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">AC Sizing Metrics</h4>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-300">Voltage drop insight</span>
        </div>
        <div className="space-y-2">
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