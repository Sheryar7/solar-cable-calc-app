"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { CITIES_DATABASE } from "@/data/cities";
import { MapPin, ChevronDown } from "lucide-react";

export function Step1Location() {
  const { selectedCity, isThreePhase, updateState } = useCalculatorStore();

  return (
    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div>
        <h2 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <MapPin className="w-6 h-6 text-orange-500" /> Project Location & Grid Settings
        </h2>
        <p className="text-sm text-black mt-1">
          Select your installation site to load local Peak Sun Hours (GHI) and set grid parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* City Selection with Custom Lucide Dropdown Arrow */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            City / Region
          </label>
          <div className="relative">
            <select
              value={selectedCity}
              onChange={(e) => updateState({ selectedCity: e.target.value })}
              className="w-full appearance-none p-3.5 pr-10 rounded-xl border border-slate-300 bg-white text-black font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm cursor-pointer transition-all"
            >
              {Object.keys(CITIES_DATABASE).map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName} ({CITIES_DATABASE[cityName].peakSunH} Peak Sun Hours)
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-orange-600">
              <ChevronDown className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
        </div>

        {/* Phase Type */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-black flex items-center gap-2">
            Grid Connection Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => updateState({ isThreePhase: false, gridVoltage: 230 })}
              className={`p-3.5 rounded-xl border text-sm font-bold transition-all ${
                !isThreePhase
                  ? "border-orange-500 bg-orange-100/80 text-orange-700 shadow-sm ring-2 ring-orange-400"
                  : "border-slate-300 bg-white text-black hover:border-orange-300"
              }`}
            >
              1-Phase (230V)
            </button>
            <button
              type="button"
              onClick={() => updateState({ isThreePhase: true, gridVoltage: 400 })}
              className={`p-3.5 rounded-xl border text-sm font-bold transition-all ${
                isThreePhase
                  ? "border-orange-500 bg-orange-100/80 text-orange-700 shadow-sm ring-2 ring-orange-400"
                  : "border-slate-300 bg-white text-black hover:border-orange-300"
              }`}
            >
              3-Phase (400V)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}