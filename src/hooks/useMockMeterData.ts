import { useEffect, useState } from "react";

export interface UsagePoint {
  time: string; // "HH:MM"
  kw: number;
}

export interface MeterSnapshot {
  meterId: string;
  address: string;
  currentKw: number;
  todayKwh: number;
  monthlyEstimate: number;
  tariffPlan: string;
  batteryPercent: number;
  solarKw: number;
  lastUpdated: string;
  voltage: number;
  frequency: number;
  usageToday: UsagePoint[];
  solarToday: UsagePoint[];
}

const baseUsage: UsagePoint[] = [
  { time: "06:00", kw: 0.8 },
  { time: "09:00", kw: 1.6 },
  { time: "12:00", kw: 2.7 },
  { time: "15:00", kw: 2.2 },
  { time: "18:00", kw: 3.4 },
  { time: "21:00", kw: 2.1 },
];

const baseSolar: UsagePoint[] = [
  { time: "07:00", kw: 0.2 },
  { time: "09:00", kw: 0.8 },
  { time: "11:00", kw: 1.6 },
  { time: "13:00", kw: 2.1 },
  { time: "15:00", kw: 1.4 },
  { time: "17:00", kw: 0.5 },
];

const initial: MeterSnapshot = {
  meterId: "HM-40291",
  address: "Nafi Manzil,Manjeshwar, Kerala, India",
  currentKw: 4.5,
  todayKwh: 12.7,
  monthlyEstimate: 1450,
  tariffPlan: "Residential – Plan A",
  batteryPercent: 77,
  solarKw: 2.3,
  lastUpdated: new Date().toISOString(),
  voltage: 240,
  frequency: 50,
  usageToday: baseUsage,
  solarToday: baseSolar,
};

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const jitter = (v: number, delta: number, min: number, max: number) =>
  clamp(v + (Math.random() * 2 - 1) * delta, min, max);

export function useMockMeterData() {
  const [data, setData] = useState<MeterSnapshot>(initial);

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => ({
        ...prev,
        currentKw: jitter(prev.currentKw, 0.5, 0, 8),
        solarKw: jitter(prev.solarKw, 0.3, 0, 4),
        batteryPercent: jitter(prev.batteryPercent, 1.5, 0, 100),
        voltage: jitter(prev.voltage, 1.2, 220, 245),
        frequency: jitter(prev.frequency, 0.05, 49.7, 50.3),
        lastUpdated: new Date().toISOString(),
      }));
    }, 5000);

    return () => clearInterval(id);
  }, []);

  return data;
}
