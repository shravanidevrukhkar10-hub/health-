import { motion, AnimatePresence } from "motion/react";
import { AssessmentHistoryItem } from "../types";
import { Clock, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";

interface ReportHistoryProps {
  onLoadReport: (result: any) => void;
}

export function ReportHistory({ onLoadReport }: ReportHistoryProps) {
  const historyStr = localStorage.getItem('cardioai_history');
  const history: AssessmentHistoryItem[] = historyStr ? JSON.parse(historyStr) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Assessment History</h2>
        <p className="text-slate-600 leading-relaxed max-w-2xl">
          Review your previous risk assessments and track your cardiovascular health over time.
        </p>
      </div>

      <div className="space-y-4">
        {history.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-3xl border border-slate-200 border-dashed">
            <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-slate-900">No assessments yet</h3>
            <p className="text-slate-500 mt-1">Complete your first heart risk assessment to see it here.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {history.map((item) => {
              const result = item.result;
              const date = new Date(item.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div 
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between"
                >
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border",
                      result.riskLevel === 'Low' && "bg-emerald-50 border-emerald-100 text-emerald-600",
                      result.riskLevel === 'Moderate' && "bg-amber-50 border-amber-100 text-amber-600",
                      result.riskLevel === 'High' && "bg-rose-50 border-rose-100 text-rose-600"
                    )}>
                      {result.riskLevel === 'Low' && <CheckCircle2 className="w-7 h-7" />}
                      {result.riskLevel === 'Moderate' && <AlertTriangle className="w-7 h-7" />}
                      {result.riskLevel === 'High' && <ShieldAlert className="w-7 h-7" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg">{result.riskLevel} Risk Level</h3>
                      <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                        <Clock className="w-4 h-4" />
                        {date}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => onLoadReport(result)}
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors"
                  >
                    View Report
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
