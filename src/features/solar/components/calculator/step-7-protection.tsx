"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { calculateProtectionSpecs } from "@/features/solar/calculations/protection";
import { calculateVocCold } from "@/features/solar/calculations/solar";
import { ShieldAlert } from "lucide-react";

export function Step7Protection() {
  const {
    panelIsc,
    panelVoc,
    panelsInSeries,
    parallelStrings,
    inverterPowerKw,
    gridVoltage,
    isThreePhase,
  } = useCalculatorStore();

  const vocCold = calculateVocCold(panelVoc, -0.28, -5, panelsInSeries);
  const acCurrentMaxA = (inverterPowerKw * 1000) / (isThreePhase ? Math.sqrt(3) * gridVoltage : gridVoltage);

  const protection = calculateProtectionSpecs({
    isc: panelIsc,
    parallelStrings,
    vocCold,
    acCurrentMaxA,
    acVoltageV: gridVoltage,
  });

  return (
    <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
      <div>
        <h2 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-orange-500" /> Switchgear & Protection Devices
        </h2>
        <p className="text-sm text-black mt-1">
          Auto-generated circuit breaker, DC switch, fuse, and surge protection device specifications.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* DC Fuse */}
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <span className="text-xs uppercase font-bold text-orange-600">DC String Fuse</span>
          <div className="text-xl font-extrabold text-black mt-2">
            {protection.requiresDcFuse ? `${protection.dcFuseRatingA} A` : "Not Required"}
          </div>
          <p className="text-xs text-black mt-1">gPV 1000V DC Fuse Link</p>
        </div>

        {/* DC Isolator */}
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <span className="text-xs uppercase font-bold text-orange-600">DC Switch Isolator</span>
          <div className="text-xl font-extrabold text-black mt-2">{protection.dcIsolatorRatingA} A</div>
          <p className="text-xs text-black mt-1">Rating at {protection.dcSpdVoltageUc}V DC</p>
        </div>

        {/* DC SPD */}
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <span className="text-xs uppercase font-bold text-orange-600">DC Surge Protection</span>
          <div className="text-xl font-extrabold text-black mt-2">Type II ({protection.dcSpdVoltageUc}V)</div>
          <p className="text-xs text-black mt-1">Continuous Operating Voltage (Uc)</p>
        </div>

        {/* AC MCB */}
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <span className="text-xs uppercase font-bold text-orange-600">AC Output MCB</span>
          <div className="text-xl font-extrabold text-black mt-2">{protection.acMcbRatingA} A</div>
          <p className="text-xs text-black mt-1">
            {isThreePhase ? "3-Pole (400V)" : "2-Pole (230V)"} C-Curve Breaker
          </p>
        </div>

        {/* AC SPD */}
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <span className="text-xs uppercase font-bold text-orange-600">AC Surge Protection</span>
          <div className="text-xl font-extrabold text-black mt-2">Type II ({protection.acSpdVoltageUc}V)</div>
          <p className="text-xs text-black mt-1">Class C Surge Arrestor</p>
        </div>

        {/* Earthing */}
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
          <span className="text-xs uppercase font-bold text-orange-600">Earth Conductor</span>
          <div className="text-xl font-extrabold text-black mt-2">{protection.earthCableSizeMm2} mm²</div>
          <p className="text-xs text-black mt-1">Copper Protective Earth (PE)</p>
        </div>
      </div>
    </div>
  );
}