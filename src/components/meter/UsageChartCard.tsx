import { Card } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { UsagePoint } from "@/hooks/useMockMeterData";

interface Props {
  data: UsagePoint[];
  todayKwh: number;
}

export function UsageChartCard({ data, todayKwh }: Props) {
  return (
    <Card className="bg-slate-900/80 border-slate-800 p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-[0.18em]">
            Energy Usage
          </p>
          <p className="text-xs text-slate-400">Today</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-emerald-300">
            {todayKwh.toFixed(1)} kWh
          </p>
          <p className="text-[11px] text-slate-500">Total today</p>
        </div>
      </div>

      <div className="h-32">
        {/* FIX: Add minWidth and minHeight props */}
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
          minHeight={0}
        >
          <AreaChart data={data}>
            <defs>
              <linearGradient id="usageGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="time" tick={{ fill: "#9ca3af", fontSize: 10 }} />
            <YAxis
              tick={{ fill: "#9ca3af", fontSize: 10 }}
              width={32}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "#020617",
                border: "1px solid #1f2937",
                fontSize: 12,
              }}
              labelClassName="text-xs text-slate-400"
            />
            <Area
              type="monotone"
              dataKey="kw"
              stroke="#34d399"
              fill="url(#usageGradient)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
