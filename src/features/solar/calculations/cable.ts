import { CSIZES, IZ } from "@/constants/electrical";
import { calculateVoltageDrop } from "./voltage";

export interface CableSizingParams {
  currentA: number;
  lengthMeters: number;
  voltageV: number;
  maxDropPercent?: number;
  isThreePhase?: boolean;
}

/**
 * Determines the ideal cable cross-section (mm²) based on ampacity and voltage drop limits
 */
export function selectCableSize({
  currentA,
  lengthMeters,
  voltageV,
  maxDropPercent = 1.5,
  isThreePhase = false,
}: CableSizingParams) {
  // Add 25% safety factor for continuous duty current (NEC 690)
  const requiredAmpacity = currentA * 1.25;

  // Find cable size meeting thermal ampacity limit
  let recommendedSize = CSIZES.find((size) => IZ[size] >= requiredAmpacity) || CSIZES[CSIZES.length - 1];

  // Verify voltage drop against maximum allowable percentage limit
  for (const size of CSIZES) {
    if (size < recommendedSize) continue;

    const { percentageDrop } = calculateVoltageDrop({
      currentA,
      lengthMeters,
      voltageV,
      crossSectionMm2: size,
      isThreePhase,
    });

    if (percentageDrop <= maxDropPercent) {
      recommendedSize = size;
      break;
    }
  }

  const finalDrop = calculateVoltageDrop({
    currentA,
    lengthMeters,
    voltageV,
    crossSectionMm2: recommendedSize,
    isThreePhase,
  });

  return {
    recommendedMm2: recommendedSize,
    requiredAmpacity: Number(requiredAmpacity.toFixed(2)),
    cableCapacityA: IZ[recommendedSize],
    actualVoltageDropV: finalDrop.voltageDropV,
    actualPercentageDrop: finalDrop.percentageDrop,
  };
}