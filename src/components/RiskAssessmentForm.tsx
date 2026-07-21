import { useState } from "react";
import { ClinicalData, AssessmentResult } from "../types";
import { Activity, AlertTriangle, CheckCircle2, ChevronRight, Loader2, Info } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { SignInModal } from "./SignInModal";

interface RiskAssessmentProps {
  onAssessmentComplete: (result: AssessmentResult) => void;
  isLoading: boolean;
  error: string | null;
  userProfile: {name: string, email: string} | null;
  onSignIn: (name: string, email: string) => void;
}

export function RiskAssessmentForm({ onAssessmentComplete, isLoading, error, userProfile, onSignIn }: RiskAssessmentProps) {
  const [formData, setFormData] = useState<ClinicalData>({
    age: 45,
    sex: "Male",
    chestPainType: "Atypical Angina",
    restingBP: 125,
    cholesterol: 210,
    fastingBS: false,
    restingECG: "Normal",
    maxHR: 155,
    exerciseAngina: false,
  });

  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);

  const executeAssessment = async () => {
    try {
      const response = await fetch("/api/assess-risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to get assessment");
      }

      const data = await response.json();
      onAssessmentComplete(data);
    } catch (err) {
      console.error(err);
      // Let parent handle or show local error
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userProfile) {
      setIsSignInModalOpen(true);
    } else {
      executeAssessment();
    }
  };

  const handleSignIn = (name: string, email: string) => {
    onSignIn(name, email);
    setIsSignInModalOpen(false);
    executeAssessment();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" 
        ? (e.target as HTMLInputElement).checked 
        : type === "number" 
          ? (value === "" ? "" : Number(value))
          : value
    }));
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-50 rounded-lg border border-indigo-100">
          <Activity className="w-5 h-5 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">AI Risk Assessment</h2>
          <p className="text-sm text-slate-500">Enter clinical parameters for predictive analysis</p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-rose-50 border border-rose-100 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
          <p className="text-sm text-rose-700">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Age */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Sex */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Biological Sex</label>
            <select
              name="sex"
              value={formData.sex}
              onChange={handleInputChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Chest Pain Type */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium text-slate-700">Chest Pain Type</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                { value: 'Typical Angina', label: 'Classic Angina' },
                { value: 'Atypical Angina', label: 'Atypical Angina' },
                { value: 'Non-anginal', label: 'Non-Cardiac Pain' },
                { value: 'Asymptomatic', label: 'Asymptomatic (Silent)' }
              ].map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, chestPainType: type.value })}
                  className={cn(
                    "px-3 py-2 rounded-lg border text-sm font-medium transition-all text-center",
                    formData.chestPainType === type.value
                      ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                      : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  )}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Resting BP */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center justify-between">
              Resting BP 
              <span className="text-xs text-slate-500 font-normal">mmHg</span>
            </label>
            <input
              type="number"
              name="restingBP"
              value={formData.restingBP}
              onChange={handleInputChange}
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Cholesterol */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center justify-between">
              Serum Cholesterol
              <span className="text-xs text-slate-500 font-normal">mg/dl</span>
            </label>
            <input
              type="number"
              name="cholesterol"
              value={formData.cholesterol}
              onChange={handleInputChange}
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Max HR */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center justify-between">
              Max Heart Rate
              <span className="text-xs text-slate-500 font-normal">bpm</span>
            </label>
            <input
              type="number"
              name="maxHR"
              value={formData.maxHR}
              onChange={handleInputChange}
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Resting ECG */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Resting ECG</label>
            <select
              name="restingECG"
              value={formData.restingECG}
              onChange={handleInputChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none"
            >
              <option value="Normal">Normal</option>
              <option value="ST-T Wave Abnormality">ST-T Wave Abnormality</option>
              <option value="Left Ventricular Hypertrophy">Left Ventricular Hypertrophy</option>
            </select>
          </div>

          {/* Toggles */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <label className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 cursor-pointer hover:border-slate-300 transition-colors shadow-sm">
              <input
                type="checkbox"
                name="fastingBS"
                checked={formData.fastingBS}
                onChange={handleInputChange}
                className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 bg-white"
              />
              <div>
                <p className="text-sm font-bold text-slate-800">Fasting Blood Sugar &gt; 120 mg/dl</p>
                <p className="text-xs text-slate-500">Indicator of potential diabetes</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 cursor-pointer hover:border-slate-300 transition-colors shadow-sm">
              <input
                type="checkbox"
                name="exerciseAngina"
                checked={formData.exerciseAngina}
                onChange={handleInputChange}
                className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 bg-white"
              />
              <div>
                <p className="text-sm font-bold text-slate-800">Exercise Induced Angina</p>
                <p className="text-xs text-slate-500">Chest pain experienced during physical exertion</p>
              </div>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group shadow-lg shadow-indigo-200 active:scale-[0.98]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing Patient Data...
            </>
          ) : (
            <>
              Update Full Assessment
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <div className="mt-10 pt-8 border-t border-slate-100">
        <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Why CardioAI?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
            <div className="text-4xl mb-3 flex justify-center">
              🔒
            </div>
            <h4 className="text-base font-bold text-slate-800 mb-2">Privacy First</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              Your health data stays secure. We never sell or share your personal information with third parties.
            </p>
          </div>
          
          <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
            <div className="text-4xl mb-3 flex justify-center">
              🆓
            </div>
            <h4 className="text-base font-bold text-slate-800 mb-2">Completely Free</h4>
            <p className="text-sm text-slate-500 leading-relaxed">
              CardioAI is 100% free to use. No hidden fees, no subscriptions, no credit card required.
            </p>
          </div>
        </div>
      </div>

      <SignInModal 
        isOpen={isSignInModalOpen} 
        onClose={() => setIsSignInModalOpen(false)} 
        onSignIn={handleSignIn} 
      />
    </div>
  );
}
