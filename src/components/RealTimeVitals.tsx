import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MetricCard } from "./MetricCard";
import { Activity, Heart, Droplets, Wind } from "lucide-react";
import { VitalsData } from "../types";

export function RealTimeVitals() {
  const [data, setData] = useState<VitalsData[]>([]);
  const [currentVitals, setCurrentVitals] = useState<VitalsData>({
    time: "00:00:00",
    heartRate: 72,
    sysBP: 120,
    diaBP: 80,
    spO2: 98,
  });

  useEffect(() => {
    // Initialize data array
    const initialData: VitalsData[] = [];
    const now = new Date();
    for (let i = 20; i >= 0; i--) {
      const t = new Date(now.getTime() - i * 1000);
      initialData.push({
        time: t.toLocaleTimeString("en-US", { hour12: false }),
        heartRate: 70 + Math.random() * 10,
        sysBP: 120 + Math.random() * 5,
        diaBP: 80 + Math.random() * 5,
        spO2: 97 + Math.random() * 3,
      });
    }
    setData(initialData);

    const interval = setInterval(() => {
      setData((prev) => {
        const last = prev[prev.length - 1];
        
        // Random walk for realism
        const newHR = Math.max(60, Math.min(180, last.heartRate + (Math.random() - 0.5) * 4));
        const newSys = Math.max(100, Math.min(160, last.sysBP + (Math.random() - 0.5) * 2));
        const newDia = Math.max(60, Math.min(100, last.diaBP + (Math.random() - 0.5) * 2));
        const newSpO2 = Math.max(90, Math.min(100, last.spO2 + (Math.random() - 0.3) * 1));
        
        const newDataPoint = {
          time: new Date().toLocaleTimeString("en-US", { hour12: false }),
          heartRate: Math.round(newHR),
          sysBP: Math.round(newSys),
          diaBP: Math.round(newDia),
          spO2: Math.round(newSpO2),
        };
        
        setCurrentVitals(newDataPoint);
        return [...prev.slice(1), newDataPoint];
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Heart Rate"
          value={currentVitals.heartRate}
          unit="BPM"
          icon={<Heart className="w-5 h-5 fill-rose-500/20" />}
          color="text-rose-500 border-rose-500/20"
          trend={currentVitals.heartRate > 85 ? "up" : currentVitals.heartRate < 65 ? "down" : "stable"}
        />
        <MetricCard
          title="Blood Pressure"
          value={`${currentVitals.sysBP}/${currentVitals.diaBP}`}
          unit="mmHg"
          icon={<Activity className="w-5 h-5" />}
          color="text-cyan-400 border-cyan-400/20"
        />
        <MetricCard
          title="Blood Oxygen"
          value={currentVitals.spO2}
          unit="%"
          icon={<Droplets className="w-5 h-5" />}
          color="text-blue-400 border-blue-400/20"
          trend="stable"
        />
        <MetricCard
          title="Resp. Rate"
          value={Math.round(currentVitals.heartRate / 4.5)}
          unit="RPM"
          icon={<Wind className="w-5 h-5" />}
          color="text-emerald-400 border-emerald-400/20"
        />
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-slate-900">Live ECG Simulation (BPM)</h3>
          <div className="px-2 py-1 bg-rose-50 text-rose-600 text-[10px] font-bold rounded flex items-center gap-1 animate-pulse">
            <div className="w-1.5 h-1.5 bg-rose-600 rounded-full"></div> LIVE
          </div>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis 
                dataKey="time" 
                stroke="#94A3B8" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
                minTickGap={30}
              />
              <YAxis 
                stroke="#94A3B8" 
                fontSize={12} 
                tickLine={false}
                axisLine={false}
                domain={['dataMin - 10', 'dataMax + 10']}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #E2E8F0',
                  borderRadius: '0.5rem',
                  color: '#0F172A',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="heartRate" 
                stroke="#4F46E5" 
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, fill: '#4F46E5', stroke: '#ffffff', strokeWidth: 2 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
