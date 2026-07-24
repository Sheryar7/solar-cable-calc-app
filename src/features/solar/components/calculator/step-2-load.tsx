"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { Zap } from "lucide-react";

const DEFAULT_APPLIANCES = [
  { id: "fan", name: "Ceiling Fan", watts: 75, defaultHrs: 12 },
  { id: "light", name: "LED Bulb", watts: 18, defaultHrs: 8 },
  { id: "fridge", name: "Refrigerator (Inverter)", watts: 250, defaultHrs: 24 },
  { id: "ac_1.5", name: "1.5 Ton AC (Inverter)", watts: 1600, defaultHrs: 8 },
  { id: "tv", name: "Smart TV", watts: 100, defaultHrs: 5 },
  { id: "water_pump", name: "Water Pump (1 HP)", watts: 750, defaultHrs: 1 },
];

export function Step2Load() {
  const { selectedLoads, updateState } = useCalculatorStore();

  const handleUpdate = (id: string, qty: number, hours: number, watts: number) => {
    const updated = { ...selectedLoads };
    if (qty <= 0) {
      delete updated[id];
    } else {
      updated[id] = { qty, hours, watts };
    }
    updateState({ selectedLoads: updated });
  };

  const loads = Object.values(selectedLoads) as Array<{ qty: number; hours: number; watts: number }>;

  const totalWatts = loads.reduce(
    (acc, curr) => acc + curr.qty * curr.watts,
    0
  );

  const totalDailyWh = loads.reduce(
    (acc, curr) => acc + curr.qty * curr.watts * curr.hours,
    0
  );

  return (
    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-500" /> Load Estimator
          </h2>
          <p className="text-sm text-black mt-1">
            Specify appliances running on solar or battery backup power.
          </p>
        </div>
        <div className="text-right bg-orange-100 p-3 rounded-xl border border-orange-200">
          <div className="text-xl font-extrabold text-orange-600">{totalWatts} W</div>
          <div className="text-xs font-bold text-black">{(totalDailyWh / 1000).toFixed(2)} kWh / day</div>
        </div>
      </div>

      <div className="space-y-3">
        {DEFAULT_APPLIANCES.map((app) => {
          const current = selectedLoads[app.id] || { qty: 0, hours: app.defaultHrs, watts: app.watts };
          return (
            <div
              key={app.id}
              className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-4 shadow-sm"
            >
              <div>
                <h4 className="font-bold text-black text-base">{app.name}</h4>
                <p className="text-xs font-medium text-slate-700">{app.watts} Watts</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-black">Qty:</span>
                  <input
                    type="number"
                    min="0"
                    value={current.qty}
                    onChange={(e) => handleUpdate(app.id, parseInt(e.target.value) || 0, current.hours, app.watts)}
                    className="w-16 p-2 rounded-lg border border-slate-300 bg-slate-50 text-black font-bold text-center focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-black">Hrs/day:</span>
                  <input
                    type="number"
                    min="1"
                    max="24"
                    value={current.hours}
                    onChange={(e) => handleUpdate(app.id, current.qty, parseInt(e.target.value) || 1, app.watts)}
                    className="w-16 p-2 rounded-lg border border-slate-300 bg-slate-50 text-black font-bold text-center focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}