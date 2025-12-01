import { Button } from "@/components/ui/button";
import { BarChart3, Settings2, Cloud, Bell } from "lucide-react";
import { Card } from "@/components/ui/card";

export function BottomBar() {
  const icons = [BarChart3, Settings2, Cloud, Bell];

  return (
    <Card className="mt-4 flex flex-col-reverse gap-3 sm:flex-row items-center justify-between bg-slate-900/80 border-slate-800 px-4 py-3">
      <p className="text-[10px] sm:text-[11px] text-slate-500 text-center sm:text-left">
        Smart visualisation only. Controls are for demo.
      </p>

      <div className="flex gap-2 w-full sm:w-auto justify-center sm:justify-end">
        {icons.map((Icon, i) => (
          <Button
            key={i}
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full border-slate-700 bg-slate-900/80 text-slate-300 hover:border-emerald-500 hover:text-emerald-300 hover:bg-emerald-500/10"
          >
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </div>
    </Card>
  );
}
