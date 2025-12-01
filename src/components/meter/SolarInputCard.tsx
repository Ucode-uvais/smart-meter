import { Card } from "@/components/ui/card";
import { SunMedium } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { UsagePoint } from "@/hooks/useMockMeterData";

interface Props {
  data: UsagePoint[];
  solarKw: number;
}

export function SolarInputCard({ data, solarKw }: Props) {
  return (
    <Card className="bg-slate-900/80 border-slate-800 p-4 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-300">
            <SunMedium className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">
              Solar Input
            </p>
            <p className="text-[11px] text-slate-500">Roof panels</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-yellow-300">
            {solarKw.toFixed(1)} kW
          </p>
          <p className="text-[11px] text-slate-500">Current</p>
        </div>
      </div>

      <div className="flex-1 min-h-[6rem]">
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
          minHeight={0}
        >
          <AreaChart data={data}>
            <defs>
              <linearGradient id="solarGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              tick={{ fill: "#9ca3af", fontSize: 9 }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "#020617",
                border: "1px solid #1f2937",
                fontSize: 11,
              }}
            />
            <Area
              type="monotone"
              dataKey="kw"
              stroke="#facc15"
              fill="url(#solarGradient)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
