"use client";

import React from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { Step1Location } from "./step-1-location";
import { Step2Load } from "./step-2-load";
import { Step3Panels } from "./step-3-panels";
import { Step4Battery } from "./step-4-battery";
import { Step5Inverter } from "./step-5-inverter";
import { Step6Cable } from "./step-6-cable";
import { Step7Protection } from "./step-7-protection";
import { Step8Results } from "./step-8-results";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

const STEPS = [
  { id: 1, label: "Location" },
  { id: 2, label: "Load" },
  { id: 3, label: "PV Panels" },
  { id: 4, label: "Battery" },
  { id: 5, label: "Inverter" },
  { id: 6, label: "Cables" },
  { id: 7, label: "Protection" },
  { id: 8, label: "Summary" },
];

export function WizardShell() {
  const { currentStep, nextStep, prevStep, setStep } = useCalculatorStore();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Location />;
      case 2:
        return <Step2Load />;
      case 3:
        return <Step3Panels />;
      case 4:
        return <Step4Battery />;
      case 5:
        return <Step5Inverter />;
      case 6:
        return <Step6Cable />;
      case 7:
        return <Step7Protection />;
      case 8:
        return <Step8Results />;
      default:
        return <Step1Location />;
    }
  };

  return (
    <div className="w-full px-6 md:px-12 space-y-8 bg-white min-h-screen">
      {/* Wizard Header / Step Progress Indicator */}
      <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center overflow-x-auto pb-2 gap-2 scrollbar-none">
          {STEPS.map((step) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;

            return (
              <div
                key={step.id}
                onClick={() => setStep(step.id)}
                className="flex items-center gap-2 cursor-pointer flex-shrink-0"
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs transition-all ${
                    isCompleted
                      ? "bg-emerald-500 text-white"
                      : isCurrent
                      ? "bg-orange-600 text-white shadow-md ring-4 ring-orange-100"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : step.id}
                </div>
                <span
                  className={`text-xs font-bold whitespace-nowrap hidden md:inline ${
                    isCurrent ? "text-orange-600" : isCompleted ? "text-emerald-600" : "text-slate-500"
                  }`}
                >
                  {step.label}
                </span>
                {step.id < STEPS.length && (
                  <div className="w-4 sm:w-8 h-[2px] bg-slate-200 hidden sm:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Step Content */}
      <div className="transition-all duration-200">{renderStep()}</div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-200">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
            currentStep === 1
              ? "opacity-40 cursor-not-allowed bg-slate-100 text-slate-400"
              : "bg-slate-100 text-black hover:bg-slate-200 border border-slate-300 cursor-pointer"
          }`}
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        <div className="text-xs font-bold text-slate-500">
          Step {currentStep} of {STEPS.length}
        </div>

        {currentStep < STEPS.length ? (
          <button
            onClick={nextStep}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-orange-600 text-white hover:bg-orange-700 shadow-md shadow-orange-600/20 transition-all cursor-pointer"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          /* Spacer to keep Step 8 of 8 centered */
          <div className="w-[100px] h-10" />
        )}
      </div>
    </div>
  );
}