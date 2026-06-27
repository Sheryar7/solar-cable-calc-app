export interface Inverter {
  id: number;
  brand: string;
  model: string;
  type: 'on-grid' | 'hybrid';
  power: number; // in kW
  mppt: number;
  maxDcV: number;
  eff: number;
  price: 'Budget' | 'Mid' | 'Premium';
  war: number; // Warranty in years
  ph: 1 | 3;   // Phase type
  note?: string;
}

export interface CableData {
  size: number;
  maxCurrent: number;
}

export interface CalculationResult {
  cableSize: number | null;
  designCurrent: number;
  requiredIz: number;
  voltageDrop: number | null;
  voltageDropPercent: number | null;
  isPassed: boolean;
}