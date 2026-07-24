"use client";

import React, { useRef, useState } from "react";
import { useCalculatorStore } from "@/features/solar/store/calculator-store";
import { calculateArrayPower } from "@/features/solar/calculations/solar";
import { CITIES_DATABASE } from "@/data/cities";
import { calculateEconomics } from "@/features/solar/calculations/economics";
import { CheckCircle2, FileText, RefreshCw, Download, Loader2, ShieldCheck, Zap } from "lucide-react";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

export function Step8Results() {
  const store = useCalculatorStore();
  const pdfRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const { totalPanels, totalKwp } = calculateArrayPower(
    store.panelWp,
    store.panelsInSeries,
    store.parallelStrings
  );

  const city = CITIES_DATABASE[store.selectedCity] || CITIES_DATABASE["Lahore"];

  const econ = calculateEconomics({
    systemCapacityKwp: totalKwp,
    dailyPeakSunHours: city.peakSunH,
    costPerKwh: 65,
    totalSystemCost: totalKwp * 110000,
  });

  const handleExportPDF = async () => {
    if (!pdfRef.current) return;
    setIsExporting(true);

    try {
      const canvas = await html2canvas(pdfRef.current, {
        scale: 3, // Ultra High DPI for crisp vector-like text
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`VoltForge-Solar-Report-${totalKwp.toFixed(2)}kWp.pdf`);
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar (Outside PDF Capture Container) */}
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" /> System Design Complete
          </h2>
          <p className="text-xs text-slate-400">Export official technical specification sheet</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="flex items-center gap-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 px-4 py-2.5 rounded-lg transition-all shadow-md disabled:opacity-50 cursor-pointer"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Building PDF...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" /> Export Technical PDF
              </>
            )}
          </button>

          <button
            onClick={store.resetCalculator}
            className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 px-3.5 py-2.5 rounded-lg transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* =========================================================================
          PDF CAPTURE CONTAINER (Strict Fixed Width & Pure Clean Styling)
         ========================================================================= */}
      <div
        ref={pdfRef}
        style={{
          width: "800px",
          backgroundColor: "#ffffff",
          padding: "32px",
          borderRadius: "16px",
          boxSizing: "border-box",
          fontFamily: "sans-serif",
          color: "#0f172a",
        }}
      >
        {/* Document Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #f1f5f9", paddingBottom: "20px", marginBottom: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ backgroundColor: "#f59e0b", padding: "10px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Zap style={{ width: "24px", height: "24px", color: "#ffffff" }} />
            </div>
            <div>
              <h1 style={{ fontSize: "22px", fontWeight: "800", color: "#d97706", margin: "0", letterSpacing: "-0.5px" }}>
                Sherry Solar Calc App
              </h1>
              <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 0 0" }}>
                Photovoltaic System Engineering & Compliance Specification Sheet
              </p>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", color: "#d97706", backgroundColor: "#fef3c7", padding: "4px 8px", borderRadius: "6px" }}>
              VERIFIED DESIGN
            </span>
            <p style={{ fontSize: "11px", color: "#94a3b8", margin: "6px 0 0 0" }}>
              Date: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
            </p>
          </div>
        </div>

        {/* System Overview Heading */}
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", margin: "0" }}>
            System Engineering Overview
          </h2>
          <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 0 0" }}>
            Calculated array parameters, inverter sizing, and estimated yields for {city.name}.
          </p>
        </div>

        {/* 4-Column Fixed Grid for Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "24px" }}>
          {/* Card 1 */}
          <div style={{ backgroundColor: "#f59e0b", padding: "16px", borderRadius: "12px", color: "#ffffff" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", opacity: 0.9 }}>
              System Capacity
            </span>
            <div style={{ fontSize: "22px", fontWeight: "900", margin: "4px 0" }}>
              {totalKwp.toFixed(2)} kWp
            </div>
            <span style={{ fontSize: "11px", opacity: 0.9 }}>{totalPanels} Modules</span>
          </div>

          {/* Card 2 */}
          <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "16px", borderRadius: "12px" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "#d97706" }}>
              Est. Daily Yield
            </span>
            <div style={{ fontSize: "22px", fontWeight: "900", color: "#0f172a", margin: "4px 0" }}>
              {econ.dailyYieldKwh} kWh
            </div>
            <span style={{ fontSize: "11px", color: "#64748b" }}>{city.name} ({city.peakSunH} PSH)</span>
          </div>

          {/* Card 3 */}
          <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "16px", borderRadius: "12px" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "#d97706" }}>
              Est. Payback
            </span>
            <div style={{ fontSize: "22px", fontWeight: "900", color: "#0f172a", margin: "4px 0" }}>
              {econ.paybackYears} Years
            </div>
            <span style={{ fontSize: "11px", color: "#64748b" }}>Financial ROI</span>
          </div>

          {/* Card 4 */}
          <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", padding: "16px", borderRadius: "12px" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "#d97706" }}>
              Inverter Sizing
            </span>
            <div style={{ fontSize: "22px", fontWeight: "900", color: "#0f172a", margin: "4px 0" }}>
              {store.inverterPowerKw} kW
            </div>
            <span style={{ fontSize: "11px", color: "#64748b" }}>{store.isThreePhase ? "3-Phase" : "1-Phase"}</span>
          </div>
        </div>

        {/* Bill of Materials Table */}
        <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "20px", marginBottom: "24px" }}>
          <h3 style={{ fontSize: "14px", fontWeight: "700", color: "#d97706", margin: "0 0 14px 0", display: "flex", alignItems: "center", gap: "8px" }}>
            <FileText style={{ width: "16px", height: "16px" }} /> Bill of Materials & Cable Specifications
          </h3>

          <div style={{ fontSize: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #e2e8f0" }}>
              <span style={{ color: "#64748b" }}>Solar PV Array:</span>
              <strong style={{ color: "#0f172a" }}>{totalPanels}x {store.panelWp}W Modules ({totalKwp.toFixed(2)} kWp)</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #e2e8f0" }}>
              <span style={{ color: "#64748b" }}>String Configuration:</span>
              <strong style={{ color: "#0f172a" }}>{store.parallelStrings} Strings of {store.panelsInSeries} Panels</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #e2e8f0" }}>
              <span style={{ color: "#64748b" }}>DC Solar Cable Spec:</span>
              <strong style={{ color: "#0f172a" }}>{store.dcCableMm2} mm² Copper ({store.dcLengthMeters}m)</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #e2e8f0" }}>
              <span style={{ color: "#64748b" }}>AC Grid Cable Spec:</span>
              <strong style={{ color: "#0f172a" }}>{store.acCableMm2} mm² Copper ({store.acLengthMeters}m)</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0" }}>
              <span style={{ color: "#64748b" }}>Battery Backup Bank:</span>
              <strong style={{ color: "#0f172a" }}>{store.batteryAh} Ah @ {store.batteryVoltage}V ({store.selectedBatteryType})</strong>
            </div>
          </div>
        </div>

        {/* Professional Engineering Footer */}
        <div style={{ borderTop: "1px border-dashed #cbd5e1", paddingTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <ShieldCheck style={{ width: "16px", height: "16px", color: "#16a34a" }} />
            <span style={{ fontSize: "11px", color: "#475569", fontWeight: "600" }}>
              IEC 60364-7-712 Standard Compliant Sizing Engine
            </span>
          </div>
          <span style={{ fontSize: "10px", color: "#94a3b8" }}>
            Generated via Sherry Solar Calc App
          </span>
        </div>
      </div>
    </div>
  );
}