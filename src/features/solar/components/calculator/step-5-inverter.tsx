"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { INVERTERS_DATABASE } from "@/data/inverters";
import { Cpu } from "lucide-react";

export function Step5Inverter() {
  const { selectedInverterId, updateState } = useCalculatorStore();

  const handleSelectInverter = (id: number) => {
    const inv = INVERTERS_DATABASE.find((i) => i.id === id);
    if (inv) {
      updateState({
        selectedInverterId: inv.id,
        inverterPowerKw: inv.power,
      });
    }
  };

  return (
    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div>
        <h2 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <Cpu className="w-6 h-6 text-orange-500" /> Inverter Selection
        </h2>
        <p className="text-sm text-black mt-1">
          Select an inverter matching your system capacity and phase requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {INVERTERS_DATABASE.map((inv) => {
          const isSelected = selectedInverterId === inv.id;
          return (
            <div
              key={inv.id}
              onClick={() => handleSelectInverter(inv.id)}
              className={`p-5 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "border-orange-500 bg-orange-50/60 shadow-md ring-2 ring-orange-400"
                  : "border-slate-300 bg-white hover:border-orange-300"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-orange-600 bg-orange-100 px-2.5 py-1 rounded">
                    {inv.type}
                  </span>
                  <h3 className="font-extrabold text-black text-xl mt-2">{inv.brand}</h3>
                  <p className="text-sm font-medium text-slate-700">{inv.model}</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-orange-600">{inv.power} kW</span>
                  <p className="text-xs text-black font-medium">{inv.ph}-Phase</p>
                </div>
              </div>

              {inv.note && <p className="text-xs text-black mt-3 italic">{inv.note}</p>}

              <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-200 text-xs text-black">
                <div>Max DC: <strong className="text-slate-900">{inv.maxDcV}V</strong></div>
                <div>MPPTs: <strong className="text-slate-900">{inv.mppt}</strong></div>
                <div>Efficiency: <strong className="text-slate-900">{inv.eff}%</strong></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}