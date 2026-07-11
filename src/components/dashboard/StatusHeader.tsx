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
  const renderCard = (isOk: boolean, label: string, subValue: string) => (
    <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-center shadow-[0_20px_70px_rgba(2,6,23,0.18)]">
      <div className="flex items-center justify-center gap-2">
        <span className={`inline-flex h-3.5 w-3.5 rounded-full ${isOk ? 'bg-emerald-400 shadow-[0_0_12px_#34d399]' : 'bg-rose-500 shadow-[0_0_12px_#f43f5e]'}`} />
        <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400">{label}</span>
      </div>
      <span className={`text-lg font-mono font-semibold ${isOk ? 'text-white' : 'text-rose-300'}`}>
        {subValue}
      </span>
    </div>
  );

  return (
    <div className="animate-fade-in panel-card rounded-[2rem] border-white/10 p-6 shadow-[0_28px_90px_rgba(2,6,23,0.28)]">
      <div className="mb-5 flex items-center justify-center gap-3 text-center">
        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_14px_rgba(245,158,11,0.24)]" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.42em] text-slate-400">
          Live Sizing & Compliance Status
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        {renderCard(stringPassed, 'DC String', stringSize ? `${stringSize} mm²` : '—')}
        {renderCard(mainDcPassed, 'DC Main Trunk', mainDcSize ? `${mainDcSize} mm²` : '—')}
        <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-slate-950/80 p-4 text-center shadow-[0_20px_70px_rgba(2,6,23,0.18)]">
          <div className="flex items-center justify-center gap-2">
            <span className="inline-flex h-3.5 w-3.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400">Array Output</span>
          </div>
          <span className="text-lg font-mono font-semibold text-sky-300">{systemKwp.toFixed(2)} kWp</span>
        </div>
        {renderCard(acPassed, 'AC Connection', acSize ? `${acSize} mm²` : '—')}
      </div>
    </div>
  );
};