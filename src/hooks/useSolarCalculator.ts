import { useState } from 'react';
import { CSIZES, IZ_MAP, VOLTAGE_DROP_LIMITS } from '@/data/constants';
import { INVERTERS } from '@/data/inverters';
import { calculateVoltageDrop, matchRecommendedCable } from '@/utils/formulas';
import { CalculationResult } from '@/types';

export const useSolarCalculator = () => {
  // Environmental Derating State
  const [kt, setKt] = useState<number>(0.87);
  const [kg, setKg] = useState<number>(1.0);
  const kd = kt * kg;

  // DC String Input State
  const [isc, setIsc] = useState<number>(10.2);
  const [vmpp, setVmpp] = useState<number>(38.5);
  const [ns, setNs] = useState<number>(10);
  const [lstr, setLstr] = useState<number>(60);

  // DC Main Input State
  const [np, setNp] = useState<number>(4);
  const [lmain, setLmain] = useState<number>(25);

  // Inverter Filter & Selection State
  const [panelWp, setPanelWp] = useState<number>(540);
  const [iType, setIType] = useState<string>('any');
  const [iPh, setIPh] = useState<string>('any');
  const [selId, setSelId] = useState<string>('');

  // AC Output Input State
  const [pkw, setPkw] = useState<number>(5);
  const [ph, setPh] = useState<string>('1');
  const [pf, setPf] = useState<number>(0.9);
  const [lac, setLac] = useState<number>(40);

  // Active UI Tab
  const [activeTab, setActiveTab] = useState<string>('dc');

  // --- Core Calculations Engine ---

  // Shared Global Array Metrics
  const totalPanels = ns * np;
  const sysKwp = (totalPanels * panelWp) / 1000;
  const vstr = ns * vmpp;
  const vocEst = vstr * 1.15; // Safe estimate multiplier

  // 1. DC String Sizing
  const idesStr = isc * 1.25;
  const reqIzStr = idesStr / kd;
  const cableStr = matchRecommendedCable(reqIzStr, CSIZES, IZ_MAP);
  const vdStr = cableStr ? calculateVoltageDrop(isc, lstr, cableStr, 2) : null;
  const vdpStr = vdStr !== null && vstr > 0 ? (vdStr / vstr) * 100 : null;
  const okStr = vdpStr !== null && vdpStr <= VOLTAGE_DROP_LIMITS.DC_STRING;

  const stringResult: CalculationResult = {
    cableSize: cableStr,
    designCurrent: idesStr,
    requiredIz: reqIzStr,
    voltageDrop: vdStr,
    voltageDropPercent: vdpStr,
    isPassed: okStr,
  };

  // 2. DC Main Sizing
  const itot = isc * np;
  const idesMn = itot * 1.25;
  const reqIzMn = idesMn / kd;
  const cableMn = matchRecommendedCable(reqIzMn, CSIZES, IZ_MAP);
  const vdMn = cableMn ? calculateVoltageDrop(itot, lmain, cableMn, 2) : null;
  const vdpMn = vdMn !== null && vstr > 0 ? (vdMn / vstr) * 100 : null;
  const okMn = vdpMn !== null && vdpMn <= VOLTAGE_DROP_LIMITS.DC_MAIN;

  const mainDcResult: CalculationResult = {
    cableSize: cableMn,
    designCurrent: idesMn,
    requiredIz: reqIzMn,
    voltageDrop: vdMn,
    voltageDropPercent: vdpMn,
    isPassed: okMn,
  };

  // 3. AC Output Sizing
  const vac = ph === '3' ? 400 : 230;
  const iac = ph === '3' 
    ? (pkw * 1000) / (Math.sqrt(3) * 400 * pf) 
    : (pkw * 1000) / (230 * pf);
  const idesAc = iac * 1.25;
  const reqIzAc = idesAc / kd;
  const cableAc = matchRecommendedCable(reqIzAc, CSIZES, IZ_MAP);
  
  const acPhaseMultiplier = ph === '3' ? Math.sqrt(3) : 2;
  const vdAc = cableAc ? calculateVoltageDrop(iac, lac, cableAc, acPhaseMultiplier) : null;
  const vdpAc = vdAc !== null ? (vdAc / vac) * 100 : null;
  const okAc = vdpAc !== null && vdpAc <= VOLTAGE_DROP_LIMITS.AC_OUTPUT;

  const acResult: CalculationResult = {
    cableSize: cableAc,
    designCurrent: idesAc,
    requiredIz: reqIzAc,
    voltageDrop: vdAc,
    voltageDropPercent: vdpAc,
    isPassed: okAc,
  };

  // 4. Inverter Evaluation Logic
  const selectedInverter = INVERTERS.find((inv) => inv.id === parseInt(selId)) ?? null;
  const isDcVoltageSafe = selectedInverter ? vocEst < selectedInverter.maxDcV : false;
  const inverterPowerRatio = selectedInverter && sysKwp > 0 ? selectedInverter.power / sysKwp : null;
  const isRatioOptimal = inverterPowerRatio !== null && inverterPowerRatio >= 0.8 && inverterPowerRatio <= 1.3;
  const isInverterCompatible = !!(selectedInverter && isDcVoltageSafe && isRatioOptimal);

  return {
    // States & Setters
    kt, setKt, kg, setKg, kd,
    isc, setIsc, vmpp, setVmpp, ns, setNs, lstr, setLstr,
    np, setNp, lmain, setLmain,
    panelWp, setPanelWp, iType, setIType, iPh, setIPh, selId, setSelId,
    pkw, setPkw, ph, setPh, pf, setPf, lac, setLac,
    activeTab, setActiveTab,
    
    // Calculated Engines Objects
    totalPanels, sysKwp, vstr, vocEst,
    stringResult,
    mainDcResult,
    acResult,
    
    // Inverter Evaluation Results
    selectedInverter,
    isDcVoltageSafe,
    inverterPowerRatio,
    isRatioOptimal,
    isInverterCompatible,
  };
};