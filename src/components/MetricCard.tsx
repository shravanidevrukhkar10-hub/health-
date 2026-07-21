import { Activity, Heart, Droplets, Wind } from "lucide-react";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface MetricCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "stable";
  color?: string;
}

export function MetricCard({ title, value, unit, icon, trend, color = "text-indigo-600" }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</p>
        <div className={cn("text-slate-400", color)}>
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-2 mt-1">
        <span className="text-2xl font-bold text-slate-900 tabular-nums tracking-tight">
          {value}
        </span>
        <span className="text-slate-500 font-medium mb-1 text-sm">{unit}</span>
      </div>
      {trend && (
        <div className="mt-2 text-xs font-medium">
          {trend === "up" && <span className="text-rose-500">↑ Increasing</span>}
          {trend === "down" && <span className="text-emerald-500">↓ Decreasing</span>}
          {trend === "stable" && <span className="text-indigo-500">→ Stable</span>}
        </div>
      )}
    </motion.div>
  );
}
