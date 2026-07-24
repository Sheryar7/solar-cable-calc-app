"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { PANELS_DATABASE } from "@/data/panels";
import { calculateArrayPower } from "@/features/solar/calculations/solar";
import { Sun, Grid } from "lucide-react";

export function Step3Panels() {
  const {
    selectedPanelId,
    panelWp,
    panelsInSeries,
    parallelStrings,
    updateState,
  } = useCalculatorStore();

  const handleSelectPanel = (panelId: number) => {
    const selected = PANELS_DATABASE.find((p) => p.id === panelId);
    if (selected) {
      updateState({
        selectedPanelId: selected.id,
        panelWp: selected.wp,
        panelVoc: selected.voc,
        panelIsc: selected.isc,
        panelVmpp: selected.vmpp,
      });
    }
  };

  const { totalPanels, totalKwp } = calculateArrayPower(
    panelWp,
    panelsInSeries,
    parallelStrings
  );

  return (
    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div>
        <h2 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <Sun className="w-6 h-6 text-orange-500" /> Solar Panels Selection
        </h2>
        <p className="text-sm text-black mt-1">
          Choose panel technology and configure string series/parallel layouts.
        </p>
      </div>

      {/* Panel Hardware Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PANELS_DATABASE.map((panel) => {
          const isSelected = selectedPanelId === panel.id;
          return (
            <div
              key={panel.id}
              onClick={() => handleSelectPanel(panel.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "border-orange-500 bg-orange-50/60 shadow-md ring-2 ring-orange-400"
                  : "border-slate-300 bg-white hover:border-orange-300"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange-600 bg-orange-100 px-2 py-0.5 rounded">
                    {panel.type}
                  </span>
                  <h3 className="font-bold text-black text-lg mt-1">{panel.brand}</h3>
                  <p className="text-sm font-medium text-slate-700">{panel.model}</p>
                </div>
                <div className="text-right">
                  <span className="text-xl font-extrabold text-orange-600">{panel.wp} Wp</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-200 text-xs text-black">
                <div>Voc: <strong className="text-slate-900">{panel.voc}V</strong></div>
                <div>Isc: <strong className="text-slate-900">{panel.isc}A</strong></div>
                <div>Eff: <strong className="text-slate-900">{panel.eff}%</strong></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* String Configuration */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-4">
        <h3 className="text-lg font-semibold text-orange-600 flex items-center gap-2">
          <Grid className="w-5 h-5 text-orange-500" /> Array Configuration
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-black">Panels in Series per String</label>
            <input
              type="number"
              min="1"
              value={panelsInSeries}
              onChange={(e) => updateState({ panelsInSeries: Math.max(1, parseInt(e.target.value) || 1) })}
              className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-black">Parallel Strings</label>
            <input
              type="number"
              min="1"
              value={parallelStrings}
              onChange={(e) => updateState({ parallelStrings: Math.max(1, parseInt(e.target.value) || 1) })}
              className="w-full p-3 rounded-lg border border-slate-300 bg-slate-50 text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/* Live Calculation Display */}
        <div className="mt-4 p-4 bg-orange-100/70 rounded-xl flex justify-between items-center border border-orange-200">
          <div>
            <span className="text-xs uppercase font-bold text-orange-800">Total Solar Array Sizing</span>
            <div className="text-lg font-bold text-black">{totalPanels} Panels Total</div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-orange-600">{totalKwp.toFixed(2)} kWp</span>
          </div>
        </div>
      </div>
    </div>
  );
}