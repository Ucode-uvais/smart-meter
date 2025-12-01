import { MeterSnapshot } from "@/hooks/useMockMeterData";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Home, Wifi } from "lucide-react";

interface HeaderProps {
  data: MeterSnapshot;
}

export function Header({ data }: HeaderProps) {
  const lastUpdated = new Date(data.lastUpdated).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    // UPDATED: flex-col for mobile, flex-row for tablet+ (sm)
    <Card className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 bg-slate-900/80 border-slate-800 px-4 py-3">
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300 shadow-meter-glow">
          <Home className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-semibold text-slate-100 tracking-tight truncate">
            Smart Home Meter
          </h1>
          <p className="text-xs text-slate-400 truncate">
            {data.address} • Meter {data.meterId}
          </p>
        </div>
      </div>

      {/* UPDATED: Full width on mobile with space-between */}
      <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3 text-xs border-t border-slate-800/50 pt-3 sm:border-0 sm:pt-0">
        <div className="flex items-center gap-1 text-slate-400">
          <Wifi className="h-4 w-4 text-emerald-400" />
          <span>Online</span>
        </div>
        <Badge
          variant="outline"
          className="border-emerald-500/40 bg-emerald-500/10 text-emerald-200 whitespace-nowrap"
        >
          Updated {lastUpdated}
        </Badge>
      </div>
    </Card>
  );
}
