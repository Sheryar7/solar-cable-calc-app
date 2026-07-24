export interface BatteryCalcParams {
  dailyEnergyWh: number;     // Total daily energy consumption in Watt-hours
  backupHours: number;       // Hours of backup required
  batteryVoltageV: number;   // Nominal battery system voltage (e.g. 12, 24, 48)
  dod?: number;              // Depth of discharge (e.g., 0.8 for 80%)
  efficiency?: number;       // Battery efficiency (e.g., 0.95)
}

/**
 * Calculates required battery capacity in Amp-hours (Ah) and total energy storage in kWh
 */
export function calculateBatteryCapacity({
  dailyEnergyWh,
  backupHours,
  batteryVoltageV,
  dod = 0.8,
  efficiency = 0.95,
}: BatteryCalcParams) {
  if (batteryVoltageV <= 0) {
    return { requiredAh: 0, requiredKwh: 0, usableKwh: 0 };
  }

  // Calculate required energy for the requested backup window
  const backupEnergyWh = (dailyEnergyWh / 24) * backupHours;

  // Account for DOD and efficiency losses
  const requiredEnergyWh = backupEnergyWh / (dod * efficiency);
  const requiredAh = requiredEnergyWh / batteryVoltageV;
  const usableKwh = backupEnergyWh / 1000;
  const requiredKwh = requiredEnergyWh / 1000;

  return {
    requiredAh: Math.ceil(requiredAh),
    requiredKwh: Number(requiredKwh.toFixed(2)),
    usableKwh: Number(usableKwh.toFixed(2)),
  };
}

/**
 * Estimates backup hours available for a given battery capacity and current load
 */
export function estimateBackupHours(
  batteryCapacityAh: number,
  batteryVoltageV: number,
  loadWatts: number,
  dod = 0.8
): number {
  if (loadWatts <= 0) return 0;
  const usableEnergyWh = batteryCapacityAh * batteryVoltageV * dod;
  const hours = usableEnergyWh / loadWatts;
  return Number(hours.toFixed(1));
}