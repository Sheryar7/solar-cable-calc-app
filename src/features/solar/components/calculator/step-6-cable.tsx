"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { CSIZES } from "@/constants/electrical";
import { selectCableSize } from "@/features/solar/calculations/cable";
import { Cable } from "lucide-react";

export function Step6Cable() {
  const {
    dcLengthMeters,
    dcCableMm2,
    acLengthMeters,
    acCableMm2,
    panelIsc,
    parallelStrings,
    gridVoltage,
    isThreePhase,
    inverterPowerKw,
    updateState,
  } = useCalculatorStore();

  const dcCurrentA = panelIsc * parallelStrings;
  const acCurrentA = (inverterPowerKw * 1000) / (isThreePhase ? Math.sqrt(3) * gridVoltage : gridVoltage);

  const recommendedDc = selectCableSize({
    currentA: dcCurrentA,
    lengthMeters: dcLengthMeters,
    voltageV: 500,
    maxDropPercent: 1.5,
  });

  const recommendedAc = selectCableSize({
    currentA: acCurrentA,
    lengthMeters: acLengthMeters,
    voltageV: gridVoltage,
    maxDropPercent: 2.5,
    isThreePhase,
  });

  return (
    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div>
        <h2 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <Cable className="w-6 h-6 text-orange-500" /> Cable Sizing & Voltage Drop
        </h2>
        <p className="text-sm text-black mt-1">
          Calculate DC string and AC output cable dimensions to keep voltage drop within standards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* DC Cable Card */}
        <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-slate-200 pb-2">
            <h3 className="text-lg font-bold text-orange-600">DC Cable Configuration</h3>
            <span className="text-xs font-bold text-black">Target: &lt; 1.5% Vd</span>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-black">DC Cable Length (Meters)</label>
            <input
              type="number"
              min="1"
              value={dcLengthMeters}
              onChange={(e) => updateState({ dcLengthMeters: parseInt(e.target.value) || 1 })}
              className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-black">Selected Cross-Section (mm²)</label>
            <select
              value={dcCableMm2}
              onChange={(e) => updateState({ dcCableMm2: parseFloat(e.target.value) || 6 })}
              className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {CSIZES.map((s) => (
                <option key={s} value={s}>
                  {s} mm² {s === recommendedDc.recommendedMm2 ? "(Recommended)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 bg-orange-50 rounded-lg border border-orange-200 text-xs text-black font-medium space-y-1">
            <div>Recommended Size: <strong className="text-orange-600">{recommendedDc.recommendedMm2} mm²</strong></div>
            <div>Actual Voltage Drop: <strong className="text-black">{recommendedDc.actualPercentageDrop}%</strong></div>
          </div>
        </div>

        {/* AC Cable Card */}
        <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-4 shadow-sm">
          <div className="flex justify-between items-center border-b border-slate-200 pb-2">
            <h3 className="text-lg font-bold text-orange-600">AC Cable Configuration</h3>
            <span className="text-xs font-bold text-black">Target: &lt; 2.5% Vd</span>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-black">AC Cable Length (Meters)</label>
            <input
              type="number"
              min="1"
              value={acLengthMeters}
              onChange={(e) => updateState({ acLengthMeters: parseInt(e.target.value) || 1 })}
              className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-black">Selected Cross-Section (mm²)</label>
            <select
              value={acCableMm2}
              onChange={(e) => updateState({ acCableMm2: parseFloat(e.target.value) || 10 })}
              className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {CSIZES.map((s) => (
                <option key={s} value={s}>
                  {s} mm² {s === recommendedAc.recommendedMm2 ? "(Recommended)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3 bg-orange-50 rounded-lg border border-orange-200 text-xs text-black font-medium space-y-1">
            <div>Recommended Size: <strong className="text-orange-600">{recommendedAc.recommendedMm2} mm²</strong></div>
            <div>Actual Voltage Drop: <strong className="text-black">{recommendedAc.actualPercentageDrop}%</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}