import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  currentKw: number;
  todayKwh: number;
  voltage: number;
  frequency: number;
}

export function CurrentUsageGauge({
  currentKw,
  todayKwh,
  voltage,
  frequency,
}: Props) {
  return (
    <Card className="flex flex-col items-center justify-between bg-slate-900/80 border-slate-800 p-6 min-h-[400px]">
      <div className="w-full mb-4 text-center sm:text-left">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Home Energy
        </p>
      </div>

      {/* main circular gauge */}
      <div className="relative flex items-center justify-center py-4">
        {/* Added shrink-0 to prevent gauge distortion on very small screens */}
        <div className="flex h-56 w-56 shrink-0 items-center justify-center rounded-full bg-slate-950 border border-emerald-500/40 shadow-meter-glow">
          <div className="h-44 w-44 rounded-full border border-emerald-500/40 bg-gradient-to-b from-emerald-500/15 via-slate-950 to-slate-950 flex flex-col items-center justify-center">
            <span className="text-4xl font-semibold text-emerald-300">
              {currentKw.toFixed(1)}
            </span>
            <span className="text-sm text-emerald-400/80">kW</span>
          </div>
        </div>
      </div>

      {/* current usage row */}
      <div className="mt-6 flex w-full items-center justify-between text-xs text-slate-400">
        <span>Current usage</span>
        <span>Today: {todayKwh.toFixed(1)} kWh</span>
      </div>

      {/* voltage & frequency block */}
      <div className="mt-4 w-full border-t border-slate-800 pt-4">
        {/* UPDATED: gap-6 for mobile compatibility */}
        <div className="flex items-center justify-center gap-6 sm:gap-12 text-xs">
          {/* Voltage */}
          <div className="flex flex-col items-center">
            <span className="mb text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Voltage
            </span>
            <span className="text-lg font-semibold text-slate-100">
              {Math.round(voltage)}
              <span className="ml-1 text-[11px] font-normal text-slate-500">
                V
              </span>
            </span>
          </div>

          <div className="h-10 w-px bg-slate-800" />

          {/* Frequency */}
          <div className="flex flex-col items-center">
            <span className="mb-1 text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Freq
            </span>
            <span className="text-lg font-semibold text-slate-100">
              {frequency.toFixed(1)}
              <span className="ml-1 text-[11px] font-normal text-slate-500">
                Hz
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* buttons */}
      <div className="mt-4 flex w-full gap-3">
        <Button className="flex-1 bg-emerald-500 text-slate-950 hover:bg-emerald-400">
          Power
        </Button>
        <Button
          variant="outline"
          className="h-10 w-10 shrink-0 rounded-full border-emerald-500/50 bg-slate-900/80 text-emerald-300 hover:text-red-500 hover:border-red-500/50 hover:bg-red-500/10"
        >
          ⏻
        </Button>
      </div>
    </Card>
  );
}
