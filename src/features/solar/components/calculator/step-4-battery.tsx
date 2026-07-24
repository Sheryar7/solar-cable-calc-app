"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { BATTERIES_DATABASE } from "@/data/batteries";
import { Battery, ShieldCheck } from "lucide-react";

export function Step4Battery() {
  const {
    selectedBatteryType,
    backupHours,
    batteryAh,
    batteryVoltage,
    updateState,
  } = useCalculatorStore();

  return (
    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div>
        <h2 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <Battery className="w-6 h-6 text-orange-500" /> Battery Storage System
        </h2>
        <p className="text-sm text-black mt-1">
          Configure storage chemistry, system voltage, and required backup duration.
        </p>
      </div>

      {/* Battery Chemistries */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-black">Battery Chemistry</label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {BATTERIES_DATABASE.map((bat) => {
            const isSelected = selectedBatteryType === bat.name;
            return (
              <div
                key={bat.id}
                onClick={() => updateState({ selectedBatteryType: bat.name })}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? "border-orange-500 bg-orange-50/60 ring-2 ring-orange-400"
                    : "border-slate-300 bg-white hover:border-orange-300"
                }`}
              >
                <h4 className="font-bold text-black text-base">{bat.name}</h4>
                <p className="text-xs text-black mt-2">{bat.tip}</p>
                <div className="mt-3 text-xs font-semibold text-orange-600">
                  {bat.cycleLife} Cycles @ {(bat.dod * 100)}% DoD
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* System Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-5 rounded-xl border border-slate-200">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black">Target Backup (Hours)</label>
          <input
            type="number"
            min="1"
            max="48"
            value={backupHours}
            onChange={(e) => updateState({ backupHours: parseInt(e.target.value) || 1 })}
            className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-black">Bank Voltage (V)</label>
          <select
            value={batteryVoltage}
            onChange={(e) => updateState({ batteryVoltage: parseInt(e.target.value) || 48 })}
            className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value={12}>12 V DC</option>
            <option value={24}>24 V DC</option>
            <option value={48}>48 V DC</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-black">Capacity (Ah)</label>
          <input
            type="number"
            step="50"
            value={batteryAh}
            onChange={(e) => updateState({ batteryAh: parseInt(e.target.value) || 100 })}
            className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>
    </div>
  );
}