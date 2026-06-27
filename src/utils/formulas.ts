import { RHO } from '@/data/constants';

/**
 * Sweeps the available cable matrix to find the standard size that fits safety requirements.
 */
export const matchRecommendedCable = (
  requiredIz: number,
  cableSizes: number[],
  capacityMap: Record<number, number>
): number | null => {
  return cableSizes.find((size) => capacityMap[size] >= requiredIz) ?? null;
};

/**
 * Calculates Voltage Drop ΔV based on Ohm's law.
 * Formula: (k * RHO * L * I) / A
 */
export const calculateVoltageDrop = (
  current: number,
  length: number,
  area: number,
  phaseMultiplier: number = 2
): number => {
  if (area <= 0) return 0;
  return (phaseMultiplier * RHO * length * current) / area;
};