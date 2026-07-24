import React from "react";
import { WizardShell } from "@/features/solar/components/calculator/wizard-shell";
import { Footer } from "@/components/footer";
import { Sun } from "lucide-react";

export const metadata = {
  title: "Sherry Solar Calc App | Solar System Engineering Calculator",
  description: "Enterprise grade solar PV, cable drop, and protection design calculator.",
};

export default function CalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50">
      {/* Main Content Area */}
      <main className="py-10 w-full flex-grow">
        <div className="w-full px-6 md:px-12 mb-8 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
            <div className="p-2.5 bg-orange-500 rounded-xl shadow-md text-white">
              <Sun className="w-7 h-7" />
            </div>
            <h1 className="text-3xl font-extrabold text-orange-600 tracking-tight">
              Sherry Solar Calc App
            </h1>
          </div>
          <p className="text-black text-sm font-medium">
            Professional PV Array Sizing, Voltage Drop & Electrical Protection Calculator
          </p>
        </div>

        {/* Wizard Flow Container */}
        <WizardShell />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}