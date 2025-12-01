# Smart Home Energy Meter ⚡

A modern, responsive dashboard for visualizing home energy consumption, solar generation, and battery storage status. This frontend is built with React, Vite, and Tailwind CSS.

![Project Status](https://img.shields.io/badge/status-development-orange)

## 🛠️ Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI (Radix Primitives)
- **Charts:** Recharts
- **Animations:** Framer Motion (Motion)
- **Icons:** Lucide React

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone [https://github.com/your-username/smart-home-meter.git](https://github.com/your-username/smart-home-meter.git)
    cd smart-home-meter
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

---

## 🔌 Backend Integration Guide (For Developers)

Currently, this frontend uses **mock data** to simulate the meter readings. The backend logic is isolated to make integration with the Python backend seamless.

### 1. Where is the data coming from?

The entire application runs on a single custom hook located at:
📂 **`src/hooks/useMockMeterData.ts`**

This hook exports a function `useMockMeterData()` which currently generates fake random data every 5 seconds.

### 2. Data Structure

The UI expects the data to match the `MeterSnapshot` interface defined in `src/hooks/useMockMeterData.ts`:

```typescript
export interface MeterSnapshot {
  meterId: string;
  address: string;
  currentKw: number; // Current power usage in kW
  todayKwh: number; // Total energy used today
  voltage: number; // Live voltage
  frequency: number; // Live frequency
  batteryPercent: number; // Battery level (0-100)
  solarKw: number; // Current solar input
  lastUpdated: string; // ISO Date string
  usageToday: { time: string; kw: number }[]; // Array for the main chart
  solarToday: { time: string; kw: number }[]; // Array for the solar chart
  // ... other fields
}
```
