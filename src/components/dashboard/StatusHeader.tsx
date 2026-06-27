import React from 'react';

interface StatusHeaderProps {
  stringPassed: boolean;
  mainDcPassed: boolean;
  acPassed: boolean;
  stringSize: number | null;
  mainDcSize: number | null;
  acSize: number | null;
  systemKwp: number;
}

export const StatusHeader: React.FC<StatusHeaderProps> = ({
  stringPassed,
  mainDcPassed,
  acPassed,
  stringSize,
  mainDcSize,
  acSize,
  systemKwp,
}) => {
  const renderDot = (isOk: boolean, label: string, subValue: string) => (
    <div className="flex flex-col items-center gap-1.5 flex-1">
      <div className="flex items-center gap-2">
        <div className={`w-2.5 h-2.5 rounded-full ${isOk ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-rose-500 shadow-[0_0_8px_#f43f5e]'}`} />
        <span className="text-[11px] font-medium text-slate-400 tracking-wide">{label}</span>
      </div>
      <span className={`text-sm font-mono font-bold ${isOk ? 'text-slate-100' : 'text-rose-400'}`}>
        {subValue}
      </span>
    </div>
  );

  return (
    <div className="w-full bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-5 shadow-xl shadow-slate-950/20">
      <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase text-center mb-4">
        Live Sizing & Compliance Status
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-around gap-4 sm:gap-2 divider-y sm:divider-y-0 sm:divider-x divider-slate-800">
        {renderDot(stringPassed, "DC String", stringSize ? `${stringSize} mm²` : "—")}
        <div className="hidden sm:block w-px h-8 bg-slate-800" />
        {renderDot(mainDcPassed, "DC Main Trunk", mainDcSize ? `${mainDcSize} mm²` : "—")}
        <div className="hidden sm:block w-px h-8 bg-slate-800" />
        <div className="flex flex-col items-center gap-1.5 flex-1">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
            <span className="text-[11px] font-medium text-slate-400 tracking-wide">Array Output</span>
          </div>
          <span className="text-sm font-mono font-bold text-sky-400">
            {systemKwp.toFixed(2)} kWp
          </span>
        </div>
        <div className="hidden sm:block w-px h-8 bg-slate-800" />
        {renderDot(acPassed, "AC Connection", acSize ? `${acSize} mm²` : "—")}
      </div>
    </div>
  );
};