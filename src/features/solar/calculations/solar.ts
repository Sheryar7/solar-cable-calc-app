/**
 * Calculates total system peak power in Watts and kW
 */
export function calculateArrayPower(panelWp: number, panelsInSeries: number, parallelStrings: number) {
  const totalPanels = panelsInSeries * parallelStrings;
  const totalWp = totalPanels * panelWp;
  return {
    totalPanels,
    totalWp,
    totalKwp: totalWp / 1000,
  };
}

/**
 * Calculates open-circuit voltage adjusted for lowest expected ambient temperature (Voc Cold)
 * @param voc STC Open Circuit Voltage
 * @param tempCoeffVoc Temperature coefficient of Voc in %/°C (e.g. -0.28)
 * @param minTemp Lowest ambient temperature in °C (default -5°C)
 * @param panelsInSeries Number of panels in series string
 */
export function calculateVocCold(
  voc: number,
  tempCoeffVoc: number = -0.28,
  minTemp: number = -5,
  panelsInSeries: number = 1
): number {
  const deltaT = minTemp - 25; // Difference from STC (25°C)
  const vocColdPerPanel = voc * (1 + (tempCoeffVoc / 100) * deltaT);
  return Number((vocColdPerPanel * panelsInSeries).toFixed(2));
}

/**
 * Validates array sizing parameters against inverter limits
 */
export function validateStringSizing(
  vMpp: number,
  vocCold: number,
  panelsInSeries: number,
  inverterMinV: number,
  inverterMaxV: number
) {
  const stringVmpp = vMpp * panelsInSeries;
  const isVocSafe = vocCold <= inverterMaxV;
  const isVmppValid = stringVmpp >= inverterMinV && stringVmpp <= inverterMaxV;

  return {
    stringVmpp,
    isVocSafe,
    isVmppValid,
    isValid: isVocSafe && isVmppValid,
  };
}