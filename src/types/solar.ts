export type CountryCode = "PK" | "US" | "AE" | "SA" | "UK" | string;
export type InverterType = "on-grid" | "hybrid" | "off-grid";
export type PriceTier = "Budget" | "Mid" | "Premium";
export type PanelType = "Mono PERC" | "Bifacial" | "TOPCon" | "HJT" | "Poly" | "HPBC" | string;
export type PhaseType = 1 | 3;

export interface Inverter {
  id: number;
  brand: string;
  model: string;
  type: InverterType;
  power: number; // kW
  mppt: number;
  maxDcV: number;
  eff: number; // %
  price: PriceTier;
  war: number; // Years
  ph: PhaseType;
  note?: string;
}

export interface Panel {
  id: number;
  brand: string;
  model: string;
  type: PanelType;
  wp: number; // Watt-peak
  voc: number; // Open circuit voltage
  isc: number; // Short circuit current
  vmpp: number; // Voltage at max power
  impp: number; // Current at max power
  eff: number; // Efficiency %
  price: PriceTier;
  war: number; // Product warranty
  warPerf: number; // Performance warranty
  note?: string;
}

export interface Appliance {
  id: string;
  name: string;
  icon: string;
  watts: number;
  category: string;
  defaultHrs: number;
  note?: string;
}

export interface CityData {
  name: string;
  province: string;
  lat: number;
  ghi: number; // Daily GHI (kWh/m²/day)
  monthly: [number, number, number, number, number, number, number, number, number, number, number, number];
  peakSunH: number;
  tempFactor: number;
}

export interface BatteryType {
  id: string;
  name: string;
  dod: number; // Depth of discharge (e.g., 0.8)
  eff: number; // Roundtrip efficiency
  cycleLife: number;
  nominalVoltage: number;
  tip: string;
}

export interface ProtectionSpecs {
  dcFuseRatingA: number;
  dcIsolatorRatingA: number;
  dcSpdVoltageUc: number;
  acMcbRatingA: number;
  acSpdVoltageUc: number;
  earthCableSizeMm2: number;
}