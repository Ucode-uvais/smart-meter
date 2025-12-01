import { useState, useEffect } from "react";
import { useMockMeterData } from "./hooks/useMockMeterData";
import { Header } from "./components/layout/Header";
import { BottomBar } from "./components/layout/BottomBar";
import { CurrentUsageGauge } from "./components/meter/CurrentUsageGauge";
import { UsageChartCard } from "./components/meter/UsageChartCard";
import { SolarInputCard } from "./components/meter/SolarInputCard";
import { BatteryCard } from "./components/meter/BatteryCard";
import { AppLoader } from "./components/layout/AppLoader";

function App() {
  const data = useMockMeterData();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading && <AppLoader />}

      {/* UPDATED: Changed layout to handle scrolling on small mobile screens properly */}
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-foreground flex flex-col items-center justify-center p-3 sm:p-6 md:py-10">
        {/* UPDATED: Responsive padding and border-radius */}
        <div className="w-full max-w-5xl space-y-4 rounded-2xl sm:rounded-3xl border border-slate-800 bg-slate-950/80 p-3 sm:p-6 shadow-[0_0_80px_rgba(15,23,42,0.9)] backdrop-blur">
          <Header data={data} />

          {/* Grid Layout: Stacks on mobile, 2 columns on Laptop/Desktop */}
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)]">
            <CurrentUsageGauge
              currentKw={data.currentKw}
              todayKwh={data.todayKwh}
              voltage={data.voltage}
              frequency={data.frequency}
            />

            <div className="flex flex-col gap-4 h-full">
              <UsageChartCard data={data.usageToday} todayKwh={data.todayKwh} />

              {/* Inner Grid: Stacks on very small phones, side-by-side on large phones/tablets */}
              <div className="grid gap-4 sm:grid-cols-2 flex-1 min-h-[200px]">
                <SolarInputCard data={data.solarToday} solarKw={data.solarKw} />
                <BatteryCard
                  batteryPercent={data.batteryPercent}
                  monthlyEstimate={data.monthlyEstimate}
                  tariffPlan={data.tariffPlan}
                />
              </div>
            </div>
          </div>

          <BottomBar />
        </div>
      </div>
    </>
  );
}

export default App;
