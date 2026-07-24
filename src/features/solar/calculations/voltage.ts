import { RHO_COPPER } from "@/constants/electrical";

export interface VoltageDropParams {
  currentA: number;        // Operating current in Amps (Impp or AC Current)
  lengthMeters: number;    // One-way cable distance in meters
  voltageV: number;        // Nominal circuit voltage (V)
  crossSectionMm2: number; // Cable cross-sectional area (mm²)
  isThreePhase?: boolean;  // Whether circuit is 3-phase AC
}

export interface VoltageDropResult {
  voltageDropV: number;
  percentageDrop: number;
  isAcceptable: boolean; // < 1.5% for DC, < 2.5% for AC by standard
}

/**
 * Calculates DC or AC voltage drop across a copper cable run
 */
export function calculateVoltageDrop({
  currentA,
  lengthMeters,
  voltageV,
  crossSectionMm2,
  isThreePhase = false,
}: VoltageDropParams): VoltageDropResult {
  if (crossSectionMm2 <= 0 || voltageV <= 0) {
    return { voltageDropV: 0, percentageDrop: 0, isAcceptable: true };
  }

  // Multiply length by 2 for single phase/DC (round-trip length)
  const distanceMultiplier = isThreePhase ? Math.sqrt(3) : 2;
  
  // V_drop = (Multiplier * L * I * Rho) / Area
  const voltageDropV = (distanceMultiplier * lengthMeters * currentA * RHO_COPPER) / crossSectionMm2;
  const percentageDrop = (voltageDropV / voltageV) * 100;

  // Max threshold: 1.5% limit for DC strings, 2.5% limit for AC
  const threshold = voltageV > 100 ? 2.5 : 1.5;

  return {
    voltageDropV: Number(voltageDropV.toFixed(2)),
    percentageDrop: Number(percentageDrop.toFixed(2)),
    isAcceptable: percentageDrop <= threshold,
  };
}