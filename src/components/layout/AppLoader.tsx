import { GradientTracing } from "@/components/ui/gradient-tracing";

export function AppLoader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm">
      <GradientTracing
        width={200}
        height={200}
        // Lightning Bolt Path
        path="M100,0 L75,75 L125,75 L50,200 L100,100 L50,100 L100,0"
        // Matches your Emerald/Cyan theme: Yellow/Orange provides high contrast or use Cyan/Emerald
        gradientColors={["#34d399", "#22d3ee", "#34d399"]}
        baseColor="#334155" // slate-700
        animationDuration={1.5}
        strokeWidth={4}
      />
      <p className="mt-4 text-sm font-medium tracking-[0.2em] text-slate-400 animate-pulse">
        LOADING...
      </p>
    </div>
  );
}
