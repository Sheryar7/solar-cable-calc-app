export const CSIZES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300] as const;

/** Cable Current Carrying Capacities (Ampacity Iz in Amperes) for copper conductors */
export const IZ: Record<number, number> = {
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
  300: 482,
};

/** Resistivity of Copper at 20°C (Ω·mm²/m) */
export const RHO_COPPER = 1 / 56; // ~0.017857

/** Standard AC Miniature / Molded-Case Circuit Breaker (MCB/MCCB) ratings in Amperes */
export const STD_MCB = [6, 10, 13, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 630] as const;

/** Standard DC Voltage ratings for breakers/isolators */
export const STD_DC_V = [250, 500, 600, 800, 1000, 1100, 1200, 1500] as const;

/** Standard Surge Protection Device (SPD) Continuous Operating Voltages (Uc) */
export const STD_SPD_UC = [300, 500, 600, 800, 1000, 1100, 1200, 1500] as const;

/** Tilt Factor multipliers for yield estimations based on angle relative to latitude */
export const TILT_FACTORS: Record<string, number> = {
  flat: 0.90,
  "lat-10": 0.97,
  lat: 1.0,
  "lat+10": 0.98,
  "lat+20": 0.93,
  wall: 0.70,
};

/** Orientation Yield Factors for Northern Hemisphere */
export const ORIENT_FACTORS_NORTHERN: Record<string, number> = {
  south: 1.0,
  "south-east": 0.97,
  "south-west": 0.97,
  east: 0.85,
  west: 0.85,
  north: 0.60,
  "north-east": 0.65,
  "north-west": 0.65,
};

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;