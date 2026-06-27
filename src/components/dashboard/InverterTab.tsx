import React from 'react';
import { InputField } from '../ui/InputField';
import { SelectMenu } from '../ui/SelectMenu';
import { BRANDS, INVERTERS } from '@/data/inverters';
import { Inverter } from '@/types';

interface InverterTabProps {
  panelWp: number;
  setPanelWp: (val: number) => void;
  iType: string;
  setIType: (val: string) => void;
  iPh: string;
  setIPh: (val: string) => void;
  selId: string;
  setSelId: (val: string) => void;
  totalPanels: number;
  sysKwp: number;
  vstr: number;
  vocEst: number;
  selectedInverter: Inverter | null;
  isDcVoltageSafe: boolean;
  inverterPowerRatio: number | null;
  isRatioOptimal: boolean;
  isInverterCompatible: boolean;
}

export const InverterTab: React.FC<InverterTabProps> = ({
  panelWp, setPanelWp,
  iType, setIType,
  iPh, setIPh,
  selId, setSelId,
  totalPanels, sysKwp, vstr, vocEst,
  selectedInverter, isDcVoltageSafe, inverterPowerRatio, isRatioOptimal, isInverterCompatible
}) => {
  
  const filteredInverters = INVERTERS.filter(inv => {
    if (iType !== 'any' && inv.type !== iType) return false;
    if (iPh !== 'any' && inv.ph !== parseInt(iPh)) return false;
    return true;
  });

  const priceColors = { Budget: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5", Mid: "text-amber-400 border-amber-500/20 bg-amber-500/5", Premium: "text-violet-400 border-violet-500/20 bg-violet-500/5" };

  return (
    <div className="space-y-6">
      {/* Current Structural Snapshot */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5">
        <h4 className="text-xs font-bold text-sky-400 tracking-widest uppercase mb-3">Your Configured PV Power Plant Array</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800/60"><p className="text-[10px] text-slate-500 font-medium">Total Panels</p><p className="text-sm font-mono font-bold text-white mt-0.5">{totalPanels}</p></div>
          <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800/60"><p className="text-[10px] text-slate-500 font-medium">Array Nameplate</p><p className="text-sm font-mono font-bold text-amber-400 mt-0.5">{sysKwp.toFixed(2)} kWp</p></div>
          <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800/60"><p className="text-[10px] text-slate-500 font-medium">Nominal DC Voltage</p><p className="text-sm font-mono font-bold text-white mt-0.5">{vstr.toFixed(1)} V</p></div>
          <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-800/60"><p className="text-[10px] text-slate-500 font-medium">Estimated Voc (Cold Open)</p><p className="text-sm font-mono font-bold text-orange-400 mt-0.5">~ {vocEst.toFixed(1)} V</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Dropdown Filters Block */}
        <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-2xl p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-300 tracking-wider uppercase mb-1">Catalog Filters</h4>
          <InputField label="Individual Panel Wattage" unit="Wp" value={panelWp} onChange={setPanelWp} min={100} />
          <SelectMenu label="Architectural Type" value={iType} onChange={setIType} options={[ ['any', 'All Types'], ['hybrid', 'Hybrid (Battery Support)'], ['on-grid', 'Grid-Tied Only'] ]} />
          <SelectMenu label="Phase Output Isolation" value={iPh} onChange={setIPh} options={[ ['any', 'All Electrical Phases'], ['1', 'Single-Phase (230V)'], ['3', 'Three-Phase (400V)'] ]} />
          
          <div className="pt-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-400 tracking-wide">Select Local Market Hardware Model</span>
              <select
                value={selId}
                onChange={(e) => setSelId(e.target.value)}
                className="w-full bg-slate-800 text-white border-2 border-slate-700 rounded-xl p-3 text-sm outline-none focus:border-amber-500/80 transition-all cursor-pointer"
              >
                <option value="">── Tap to inspect engineering compatibility ──</option>
                {BRANDS.map(brand => {
                  const items = filteredInverters.filter(i => i.brand === brand);
                  if (items.length === 0) return null;
                  return (
                    <optgroup key={brand} label={`▸ ${brand}`} className="bg-slate-900 font-sans font-bold text-slate-400">
                      {items.map(i => (
                        <option key={i.id} value={i.id} className="text-white font-mono font-normal">
                          {i.model} ({i.power}kW · {i.ph === 1 ? "1-Ph" : "3-Ph"})
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            </label>
          </div>
        </div>

        {/* Dynamic Parameter Evaluation Sheet Block */}
        <div className="lg:col-span-3">
          {selectedInverter ? (
            <div className={`border rounded-2xl p-5 space-y-4 shadow-lg backdrop-blur-md transition-all ${isInverterCompatible ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-rose-500/5 border-rose-500/20'}`}>
              <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{selectedInverter.brand} <span className="text-sm font-medium text-slate-400 font-mono ml-1">{selectedInverter.model}</span></h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${priceColors[selectedInverter.price]}`}>{selectedInverter.price} Segment</span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-sky-500/20 text-sky-400 bg-sky-500/5">{selectedInverter.type.toUpperCase()}</span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-slate-700 text-slate-400">{selectedInverter.ph === 1 ? "Single-Phase" : "Three-Phase"}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-mono font-black text-amber-400 leading-none">{selectedInverter.power}<span className="text-xs font-bold text-slate-400 ml-1">kW</span></p>
                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border mt-2 ${isInverterCompatible ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' : 'text-rose-400 border-rose-500/20 bg-rose-500/5'}`}>
                    {isInverterCompatible ? '✓ SYSTEM FIT' : '⚠ OVERSIZED / RISK'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center text-xs">
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-2.5"><p className="text-slate-500 text-[10px]">Rated Power</p><p className="font-mono font-bold text-white mt-0.5">{selectedInverter.power} kW</p></div>
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-2.5"><p className="text-slate-500 text-[10px]">Peak Efficiency</p><p className="font-mono font-bold text-sky-400 mt-0.5">{selectedInverter.eff}%</p></div>
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-2.5"><p className="text-slate-500 text-[10px]">MPPT Trackers</p><p className="font-mono font-bold text-slate-300 mt-0.5">{selectedInverter.mppt} Channels</p></div>
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-2.5"><p className="text-slate-500 text-[10px]">Abs Max Input V</p><p className="font-mono font-bold text-rose-400 mt-0.5">{selectedInverter.maxDcV} V</p></div>
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-2.5"><p className="text-slate-500 text-[10px]">Warranty</p><p className="font-mono font-bold text-emerald-400 mt-0.5">{selectedInverter.war} Years</p></div>
                <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-2.5"><p className="text-slate-500 text-[10px]">Phase Config</p><p className="font-mono font-bold text-white mt-0.5">{selectedInverter.ph} Phase</p></div>
              </div>

              <div className="space-y-3 pt-1">
                <div className={`p-3 rounded-xl border ${isDcVoltageSafe ? 'bg-emerald-500/5 border-emerald-500/10' : 'bg-rose-500/5 border-rose-500/10'}`}>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1">
                    <span className="text-slate-300">DC Voltage Safety Tolerance</span>
                    <span className={isDcVoltageSafe ? 'text-emerald-400' : 'text-rose-400'}>{isDcVoltageSafe ? '✓ CLEARANCE SAFE' : '✗ OVERVOLTAGE CRITICAL'}</span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500">Max Config Voc: {vocEst.toFixed(1)}V vs Inverter DC Boundary: {selectedInverter.maxDcV}V</p>
                </div>

                <div className={`p-3 rounded-xl border ${isRatioOptimal ? 'bg-emerald-500/5 border-emerald-500/10' : 'bg-rose-500/5 border-rose-500/10'}`}>
                  <div className="flex justify-between items-center text-xs font-semibold mb-1">
                    <span className="text-slate-300">Inverter Loading Factor (Ideal: 0.90 – 1.15)</span>
                    <span className={isRatioOptimal ? 'text-emerald-400' : 'text-orange-400'}>{isRatioOptimal ? '✓ OPTIMAL LOADING' : '⚠ CLIPPING RISK'}</span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500">Ratio: {selectedInverter.power}kW ÷ {sysKwp.toFixed(2)}kWp = {inverterPowerRatio?.toFixed(2) ?? '—'}</p>
                </div>
              </div>
              {selectedInverter.note && <p className="text-[11px] text-slate-400 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/60 leading-relaxed font-sans">{selectedInverter.note}</p>}
            </div>
          ) : (
            <div className="bg-slate-900/20 border-2 border-dashed border-slate-800 rounded-2xl p-8 text-center">
              <p className="text-slate-500 text-sm font-medium">⬆ Select an inverter configuration from the catalog</p>
              <p className="text-slate-600 text-[11px] mt-1 font-mono">Real-time system mapping constraints evaluation output will populate here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};