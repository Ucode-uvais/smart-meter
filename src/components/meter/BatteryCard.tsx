import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BatteryFull } from "lucide-react";

interface Props {
  batteryPercent: number;
  monthlyEstimate: number;
  tariffPlan: string;
}

export function BatteryCard({
  batteryPercent,
  monthlyEstimate,
  tariffPlan,
}: Props) {
  return (
    <Card className="bg-slate-900/80 border-slate-800 p-4 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-300">
            <BatteryFull className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">
              Battery
            </p>
            <p className="text-[11px] text-slate-500">Backup storage</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-emerald-300">
            {batteryPercent.toFixed(0)}%
          </p>
          <p className="text-[11px] text-slate-500">Charge</p>
        </div>
      </div>

      <Progress
        value={batteryPercent}
        className="h-2 bg-slate-800 [&>*]:bg-gradient-to-r [&>*]:from-emerald-400 [&>*]:to-cyan-400"
      />

      <div className="mt-auto text-[11px] text-slate-400 flex justify-between">
        <span>Est. bill</span>
        <span>
          ₹{monthlyEstimate.toFixed(0)} • {tariffPlan}
        </span>
      </div>
    </Card>
  );
}
