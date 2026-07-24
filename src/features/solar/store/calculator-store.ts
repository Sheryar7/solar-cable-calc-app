import { create } from "zustand";

export interface CalculatorState {
  // Step Navigation
  currentStep: number;

  // Location & Grid Settings
  selectedCity: string;
  gridVoltage: number;
  isThreePhase: boolean;

  // Connected Loads
  selectedLoads: Record<string, { qty: number; hours: number; watts: number }>;

  // Solar PV Module Choice & Configuration
  selectedPanelId: number | null;
  panelWp: number;
  panelVoc: number;
  panelIsc: number;
  panelVmpp: number;
  panelsInSeries: number;
  parallelStrings: number;

  // Battery Storage Configuration
  selectedBatteryType: string;
  backupHours: number;
  batteryAh: number;
  batteryVoltage: number;

  // Inverter Selection
  selectedInverterId: number | null;
  inverterPowerKw: number;

  // Cable Length Parameters
  dcLengthMeters: number;
  dcCableMm2: number;
  acLengthMeters: number;
  acCableMm2: number;

  // Store Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateState: (partial: Partial<CalculatorState>) => void;
  resetCalculator: () => void;
}

const initialState = {
  currentStep: 1,
  selectedCity: "Lahore",
  gridVoltage: 230,
  isThreePhase: false,

  selectedLoads: {},

  selectedPanelId: null,
  panelWp: 550,
  panelVoc: 49.8,
  panelIsc: 13.9,
  panelVmpp: 41.5,
  panelsInSeries: 10,
  parallelStrings: 2,

  selectedBatteryType: "Lithium LiFePO4",
  backupHours: 4,
  batteryAh: 100,
  batteryVoltage: 48,

  selectedInverterId: null,
  inverterPowerKw: 10,

  dcLengthMeters: 15,
  dcCableMm2: 6,
  acLengthMeters: 10,
  acCableMm2: 10,
};

export const useCalculatorStore = create<CalculatorState>((set) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 8) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
  updateState: (partial) => set((state) => ({ ...state, ...partial })),
  resetCalculator: () => set(initialState),
}));