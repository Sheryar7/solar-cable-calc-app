// IEC 60364-5-52 Cross-Sectional Area Sizes (mm²)
export const CSIZES: number[] = [
  1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300
];

// Current carrying capacity (Iz) per size in Amperes (Copper, Free Air)
export const IZ_MAP: Record<number, number> = {
  1.5: 18,
  2.5: 24,
  4: 32,
  6: 41,
  10: 57,
  16: 76,
  25: 101,
  35: 125,
  50: 151,
  70: 192,
  95: 232,
  120: 269,
  150: 309,
  185: 355,
  240: 418,
  300: 482
};

// Resistivity of Copper at normal operation temperature (Ω·mm²/m)
export const RHO = 1 / 56;

// Safety and compliance standards
export const VOLTAGE_DROP_LIMITS = {
  DC_STRING: 1.0, // ≤ 1% per IEC 60364-7-712
  DC_MAIN: 1.0,   // ≤ 1%
  AC_OUTPUT: 3.0  // ≤ 3% standard recommendation
};

export const DC_AC_RATIO_LIMITS = {
  MIN: 0.8,
  MAX: 1.3,
  IDEAL_MIN: 0.9,
  IDEAL_MAX: 1.15
};