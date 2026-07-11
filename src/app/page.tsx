"use client";

import React from 'react';
import { useSolarCalculator } from '@/hooks/useSolarCalculator';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { StatusHeader } from '@/components/dashboard/StatusHeader';
import { DeratingPanel } from '@/components/dashboard/DeratingPanel';
import { StringTab } from '@/components/dashboard/StringTab';
import { MainDcTab } from '@/components/dashboard/MainDcTab';
import { InverterTab } from '@/components/dashboard/InverterTab';
import { AcOutTab } from '@/components/dashboard/AcOutTab';
import { SummaryTab } from '@/components/dashboard/SummaryTab';

export default function Home() {
  const calc = useSolarCalculator();

  const tabs = [
    { id: 'dc', label: '◎ DC String' },
    { id: 'main', label: '▣ DC Main' },
    { id: 'inverter', label: '⬡ Inverters' },
    { id: 'ac', label: '⚡ AC Output' },
    { id: 'summary', label: '📋 Summary Report' },
  ];

  return (
    <main className="min-h-screen relative overflow-x-hidden bg-transparent text-slate-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Global Navigation Layout Header */}
      <Navbar />

      {/* Background Subtle Mesh Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/8 rounded-full blur-[140px] opacity-80 pointer-events-none animate-soft-float" />
      <div className="absolute top-1/3 right-1/5 w-[420px] h-[420px] bg-sky-500/8 rounded-full blur-[160px] opacity-75 pointer-events-none animate-soft-float" />
      <div className="absolute inset-x-0 top-20 h-px bg-gradient-to-r from-amber-400/20 via-transparent to-sky-400/20" />

      <div className="max-w-6xl mx-auto px-4 py-8 pb-28 space-y-6 relative z-10">
        
        {/* Global Structural Compliancy Header */}
        <StatusHeader
          stringPassed={calc.stringResult.isPassed}
          mainDcPassed={calc.mainDcResult.isPassed}
          acPassed={calc.acResult.isPassed}
          stringSize={calc.stringResult.cableSize}
          mainDcSize={calc.mainDcResult.cableSize}
          acSize={calc.acResult.cableSize}
          systemKwp={calc.sysKwp}
        />

        {/* Global Ambient Environment Conditions Block */}
        <DeratingPanel
          kt={calc.kt}
          setKt={calc.setKt}
          kg={calc.kg}
          setKg={calc.setKg}
          kd={calc.kd}
        />

        {/* Professional Navigation Tab Bar Container */}
        <div className="border-b border-slate-800/60 flex gap-1 overflow-x-auto scrollbar-none max-w-full">
          {tabs.map((tab) => {
            const isActive = calc.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => calc.setActiveTab(tab.id)}
                className={`px-4 py-3 text-xs font-bold tracking-wide whitespace-nowrap transition-all border-b-2 rounded-t-xl -mb-px ${
                  isActive
                    ? 'border-amber-500 text-amber-300 bg-amber-500/10 shadow-[0_0_0_1px_rgba(245,158,11,0.12)]'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Canvas Content Workspace Wrapper */}
        <div className="pt-2 animate-fade-in">
          {calc.activeTab === 'dc' && (
            <StringTab
              isc={calc.isc} setIsc={calc.setIsc}
              vmpp={calc.vmpp} setVmpp={calc.setVmpp}
              ns={calc.ns} setNs={calc.setNs}
              lstr={calc.lstr} setLstr={calc.setLstr}
              result={calc.stringResult}
              vstr={calc.vstr}
            />
          )}

          {calc.activeTab === 'main' && (
            <MainDcTab
              np={calc.np} setNp={calc.setNp}
              lmain={calc.lmain} setLmain={calc.setLmain}
              result={calc.mainDcResult}
              vstr={calc.vstr}
              isc={calc.isc}
            />
          )}

          {calc.activeTab === 'inverter' && (
            <InverterTab
              panelWp={calc.panelWp} setPanelWp={calc.setPanelWp}
              iType={calc.iType} setIType={calc.setIType}
              iPh={calc.iPh} setIPh={calc.setIPh}
              selId={calc.selId} setSelId={calc.setSelId}
              totalPanels={calc.totalPanels}
              sysKwp={calc.sysKwp}
              vstr={calc.vstr}
              vocEst={calc.vocEst}
              selectedInverter={calc.selectedInverter}
              isDcVoltageSafe={calc.isDcVoltageSafe}
              inverterPowerRatio={calc.inverterPowerRatio}
              isRatioOptimal={calc.isRatioOptimal}
              isInverterCompatible={calc.isInverterCompatible}
            />
          )}

          {calc.activeTab === 'ac' && (
            <AcOutTab
              pkw={calc.pkw} setPkw={calc.setPkw}
              ph={calc.ph} setPh={calc.setPh}
              pf={calc.pf} setPf={calc.setPf}
              lac={calc.lac} setLac={calc.setLac}
              result={calc.acResult}
            />
          )}

          {calc.activeTab === 'summary' && (
            <SummaryTab
              stringRes={calc.stringResult}
              mainDcRes={calc.mainDcResult}
              acRes={calc.acResult}
              selectedInverter={calc.selectedInverter}
              isInverterCompatible={calc.isInverterCompatible}
            />
          )}
        </div>

        {/* Consolidated Modular Layout Footer Component */}
        <Footer />
      </div>
    </main>
  );
}