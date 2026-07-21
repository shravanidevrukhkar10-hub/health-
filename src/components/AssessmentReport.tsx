import { AssessmentResult } from "../types";
import { AlertCircle, CheckCircle2, AlertTriangle, ShieldCheck, Activity, ShieldAlert, ArrowRight, Apple, Dumbbell } from "lucide-react";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface Props {
  result: AssessmentResult;
  onReset: () => void;
}

export function AssessmentReport({ result, onReset }: Props) {
  const isHigh = result.riskLevel === 'High';
  const isMod = result.riskLevel === 'Moderate';
  
  const colors = {
    High: "text-rose-700 bg-rose-100 border-rose-200",
    Moderate: "text-amber-700 bg-amber-100 border-amber-200",
    Low: "text-emerald-700 bg-emerald-100 border-emerald-200",
  };

  const Icon = isHigh ? ShieldAlert : isMod ? AlertTriangle : ShieldCheck;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm relative overflow-hidden"
    >
      {/* Decorative background glow */}
      <div 
        className={cn(
          "absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-20 pointer-events-none",
          isHigh ? "bg-rose-500" : isMod ? "bg-amber-500" : "bg-emerald-500"
        )} 
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Assessment Results</h2>
            <p className="text-slate-500">Generated based on clinical input parameters.</p>
          </div>
          <div className={cn("px-4 py-2 rounded-full border flex items-center gap-2 font-bold", colors[result.riskLevel])}>
            <Icon className="w-5 h-5" />
            {result.riskLevel} Risk
          </div>
        </div>

        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 mb-8">
          <p className="text-slate-700 leading-relaxed font-medium">
            {result.summary}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              Key Contributing Factors
            </h3>
            <ul className="space-y-3">
              {result.keyFactors.map((factor, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-slate-700 text-sm font-medium">{factor}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Clinical Recommendations
            </h3>
            <ul className="space-y-3">
              {result.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 text-sm font-medium">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {(result.dietTips?.length > 0 || result.exerciseTips?.length > 0) && (
          <div className="grid md:grid-cols-2 gap-8 mb-8 pt-6 border-t border-slate-200">
            {result.dietTips?.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Apple className="w-4 h-4" />
                  Diet Tips
                </h3>
                <ul className="space-y-3">
                  {result.dietTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-orange-400" />
                      <span className="text-slate-700 text-sm font-medium">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.exerciseTips?.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Dumbbell className="w-4 h-4" />
                  Exercise Recommendations
                </h3>
                <ul className="space-y-3">
                  {result.exerciseTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-sky-500" />
                      <span className="text-slate-700 text-sm font-medium">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="pt-6 border-t border-slate-200 flex justify-between items-center">
          <p className="text-xs text-slate-400 max-w-sm">
            Disclaimer: This is an AI-generated assessment for educational purposes and does not constitute medical advice.
          </p>
          <button
            onClick={onReset}
            className="px-6 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-bold hover:bg-indigo-100 flex items-center gap-2 transition-colors"
          >
            Update Assessment
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
