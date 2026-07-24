export interface EconomicParams {
  systemCapacityKwp: number;
  dailyPeakSunHours: number; // e.g. 5.5 hours for Lahore
  costPerKwh: number;        // Local electricity tariff per kWh
  totalSystemCost: number;   // Total turn-key project cost
  deratingFactor?: number;   // System losses factor (default 0.8 = 80% efficiency)
}

/**
 * Calculates energy generation and financial metrics for the system
 */
export function calculateEconomics({
  systemCapacityKwp,
  dailyPeakSunHours,
  costPerKwh,
  totalSystemCost,
  deratingFactor = 0.8,
}: EconomicParams) {
  if (systemCapacityKwp <= 0 || costPerKwh <= 0) {
    return {
      dailyYieldKwh: 0,
      annualYieldKwh: 0,
      annualSavings: 0,
      paybackYears: 0,
      twentyFiveYearSavings: 0,
    };
  }

  // Daily yield = kWp * peak sun hours * efficiency
  const dailyYieldKwh = systemCapacityKwp * dailyPeakSunHours * deratingFactor;
  const annualYieldKwh = dailyYieldKwh * 365;

  const annualSavings = annualYieldKwh * costPerKwh;
  const paybackYears = totalSystemCost > 0 ? totalSystemCost / annualSavings : 0;
  
  // 25-year cumulative savings assuming linear 0.5% annual panel degradation
  let twentyFiveYearSavings = 0;
  let currentYearYield = annualYieldKwh;
  
  for (let year = 1; year <= 25; year++) {
    twentyFiveYearSavings += currentYearYield * costPerKwh;
    currentYearYield *= 0.995; // 0.5% degradation
  }

  return {
    dailyYieldKwh: Number(dailyYieldKwh.toFixed(2)),
    annualYieldKwh: Number(annualYieldKwh.toFixed(2)),
    annualSavings: Number(annualSavings.toFixed(2)),
    paybackYears: Number(paybackYears.toFixed(1)),
    twentyFiveYearSavings: Number(twentyFiveYearSavings.toFixed(2)),
  };
}