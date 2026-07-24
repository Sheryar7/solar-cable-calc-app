import { STD_MCB, STD_SPD_UC } from "@/constants/electrical";

export interface ProtectionParams {
  isc: number;             // Panel Short-Circuit Current
  parallelStrings: number; // Number of parallel strings
  vocCold: number;         // Max system DC voltage
  acCurrentMaxA: number;   // Inverter max AC output current
  acVoltageV: number;      // Nominal AC system voltage (230V or 400V)
}

/**
 * Calculates ratings for DC fuses, isolators, AC MCBs, and SPDs according to standard electrical guidelines
 */
export function calculateProtectionSpecs({
  isc,
  parallelStrings,
  vocCold,
  acCurrentMaxA,
  acVoltageV,
}: ProtectionParams) {
  // 1. DC String Fuse (NEC 690.9): 1.56 * Isc if parallel strings >= 3
  const requiresDcFuse = parallelStrings >= 3;
  const calculatedFuseA = isc * 1.56;
  const dcFuseRatingA = requiresDcFuse
    ? STD_MCB.find((rating) => rating >= calculatedFuseA) || Math.ceil(calculatedFuseA)
    : 0;

  // 2. DC Main Isolator Switch: 1.25 * total Isc
  const totalDcIsc = isc * parallelStrings;
  const dcIsolatorRatingA = STD_MCB.find((rating) => rating >= totalDcIsc * 1.25) || Math.ceil(totalDcIsc * 1.25);

  // 3. DC SPD Uc Continuous Operating Voltage: at least 1.15 * Voc Cold
  const minSpdVoltage = vocCold * 1.15;
  const dcSpdVoltageUc = STD_SPD_UC.find((uc) => uc >= minSpdVoltage) || Math.ceil(minSpdVoltage);

  // 4. AC MCB Rating: 1.25 * Inverter Max AC Current
  const minAcMcb = acCurrentMaxA * 1.25;
  const acMcbRatingA = STD_MCB.find((rating) => rating >= minAcMcb) || Math.ceil(minAcMcb);

  // 5. Earth Conductor Minimum Cross-Section (mm²)
  const earthCableSizeMm2 = acMcbRatingA > 40 ? 16 : acMcbRatingA > 25 ? 10 : 6;

  return {
    requiresDcFuse,
    dcFuseRatingA,
    dcIsolatorRatingA,
    dcSpdVoltageUc,
    acMcbRatingA,
    acSpdVoltageUc: acVoltageV > 250 ? 600 : 300,
    earthCableSizeMm2,
  };
}