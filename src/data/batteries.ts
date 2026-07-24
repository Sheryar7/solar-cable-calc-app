import { BatteryType } from "@/types/solar";

export const BATTERIES_DATABASE: BatteryType[] = [
  {
    id: "lithium-lifepo4",
    name: "Lithium LiFePO4 (LFP)",
    dod: 0.9, // 90% Depth of Discharge
    eff: 0.95, // 95% Roundtrip Efficiency
    cycleLife: 6000,
    nominalVoltage: 48,
    tip: "Best longevity, fast charging, highest efficiency, lightweight.",
  },
  {
    id: "tubular-lead-acid",
    name: "Tubular Deep Cycle (OpzS / OpzV)",
    dod: 0.5, // 50% Depth of Discharge
    eff: 0.82,
    cycleLife: 1800,
    nominalVoltage: 12,
    tip: "Cost-effective upfront, suitable for high-surge loads, requires ventilation.",
  },
  {
    id: "gel-sealed",
    name: "Sealed Gel Lead-Acid",
    dod: 0.5,
    eff: 0.85,
    cycleLife: 1200,
    nominalVoltage: 12,
    tip: "Maintenance-free, leak-proof, good for moderate daily discharge cycles.",
  },
];