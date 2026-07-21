import { useState } from "react";
import { RealTimeVitals } from "./components/RealTimeVitals";
import { RiskAssessmentForm } from "./components/RiskAssessmentForm";
import { AssessmentReport } from "./components/AssessmentReport";
import { DietTips } from "./components/DietTips";
import { ExerciseTips } from "./components/ExerciseTips";
import { AIAssistant } from "./components/AIAssistant";
import { MedicationReminder } from "./components/MedicationReminder";
import { ReportHistory } from "./components/ReportHistory";
import { AssessmentResult } from "./types";
import { Activity, HeartPulse, Heart, Apple, Dumbbell, Bot, Pill } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./lib/utils";

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "diet" | "exercise" | "assistant" | "medication" | "history">("dashboard");
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [userProfile, setUserProfile] = useState<{name: string, email: string} | null>(() => {
    const saved = localStorage.getItem('cardioai_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleSignIn = (name: string, email: string) => {
    const profile = { name, email };
    setUserProfile(profile);
    localStorage.setItem('cardioai_user', JSON.stringify(profile));
  };

  const handleAssessment = async (result: AssessmentResult) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate slight network delay for effect if it's too fast
      await new Promise(r => setTimeout(r, 600)); 
      setAssessmentResult(result);
      
      // Save to history
      const historyStr = localStorage.getItem('cardioai_history');
      const history = historyStr ? JSON.parse(historyStr) : [];
      const newEntry = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        result: result
      };
      localStorage.setItem('cardioai_history', JSON.stringify([newEntry, ...history]));
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-slate-50 flex overflow-hidden font-sans text-slate-800">
      {/* Navigation Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <HeartPulse className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-indigo-900">CardioAI</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left",
              activeTab === "dashboard" ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <Activity className="w-5 h-5" />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab("diet")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left",
              activeTab === "diet" ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <Apple className="w-5 h-5" />
            Diet Tips
          </button>
          <button 
            onClick={() => setActiveTab("exercise")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left",
              activeTab === "exercise" ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <Dumbbell className="w-5 h-5" />
            Exercise
          </button>
          <button 
            onClick={() => setActiveTab("assistant")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left",
              activeTab === "assistant" ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <Bot className="w-5 h-5" />
            AI Assistant
          </button>
          <button 
            onClick={() => setActiveTab("medication")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left",
              activeTab === "medication" ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <Pill className="w-5 h-5" />
            Medication
          </button>
          <button 
            onClick={() => setActiveTab("history")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors text-left",
              activeTab === "history" ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <HeartPulse className="w-5 h-5" />
            Report History
          </button>
        </nav>

        <div className="p-6 mt-auto">
          <div className="p-4 bg-slate-900 rounded-xl text-white">
            <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-2">System Status</p>
            <p className="text-sm font-medium">CardioAI Engine</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs text-emerald-400">Live Telemetry</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {activeTab === 'dashboard' && 'Heart Risk Dashboard'}
              {activeTab === 'diet' && 'Diet & Nutrition'}
              {activeTab === 'exercise' && 'Exercise & Fitness'}
              {activeTab === 'assistant' && 'AI Health Assistant'}
              {activeTab === 'medication' && 'Medication Reminder'}
              {activeTab === 'history' && 'Report History'}
            </h1>
            <p className="text-sm text-slate-500">Real-time AI Cardiovascular Monitoring</p>
          </div>
          <div className="flex items-center gap-6">
            {userProfile && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                  {userProfile.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-slate-900">{userProfile.name}</p>
                  <p className="text-xs text-slate-500">{userProfile.email}</p>
                </div>
              </div>
            )}
            <div className="w-12 h-12 bg-rose-50 rounded-full border border-rose-100 flex items-center justify-center shadow-sm">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8 space-y-8">
          
          {activeTab === "dashboard" && (
            <AnimatePresence mode="wait">
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {/* Hero Video Section */}
                <div className="w-full h-64 md:h-80 lg:h-96 rounded-3xl overflow-hidden relative shadow-xl bg-slate-900 border border-slate-800">
                  <video
                    src="/hero-video.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay pointer-events-none" />
                  <div className="absolute bottom-6 left-8 right-8 z-10 flex justify-between items-end">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-wider rounded-full">
                          AI Powered
                        </span>
                        <span className="flex items-center gap-2 text-indigo-200 text-xs font-medium uppercase tracking-wider">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>
                          Live Telemetry
                        </span>
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Cardiovascular Analysis</h2>
                      <p className="text-slate-300 max-w-lg text-sm md:text-base leading-relaxed">Continuous pattern recognition and predictive risk modeling driven by advanced deep learning networks.</p>
                    </div>
                  </div>
                </div>

                {/* Top Section: Real-Time Vitals Tracking */}
                <section>
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Telemetry Overview</h2>
                  </div>
                  <RealTimeVitals />
                </section>

                <div className="h-px bg-slate-200 my-10" />

                {/* Bottom Section: Risk Assessment */}
                <section className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Predictive Analysis</h2>
                    <p className="text-slate-600 mb-6 leading-relaxed max-w-3xl">
                      Enter clinical parameters to generate an AI-powered assessment of cardiovascular risk factors using advanced pattern recognition.
                    </p>
                    
                    <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 mb-6 max-w-3xl">
                      <div className="flex items-start gap-3">
                        <Activity className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                        <p className="text-sm text-indigo-900 leading-relaxed">
                          The AI model processes 9 key clinical indicators, comparing against extensive cardiovascular datasets to identify potential risk patterns.
                        </p>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {!assessmentResult ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                      >
                        <RiskAssessmentForm 
                          onAssessmentComplete={handleAssessment} 
                          isLoading={isLoading} 
                          error={error}
                          userProfile={userProfile}
                          onSignIn={handleSignIn}
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="report"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                      >
                        <AssessmentReport 
                          result={assessmentResult} 
                          onReset={() => setAssessmentResult(null)} 
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>
              </motion.div>
            </AnimatePresence>
          )}

          {activeTab === "diet" && (
            <AnimatePresence mode="wait">
              <motion.div
                key="diet"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <DietTips />
              </motion.div>
            </AnimatePresence>
          )}

          {activeTab === "exercise" && (
            <AnimatePresence mode="wait">
              <motion.div
                key="exercise"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <ExerciseTips />
              </motion.div>
            </AnimatePresence>
          )}

          {activeTab === "assistant" && (
            <AnimatePresence mode="wait">
              <motion.div
                key="assistant"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <AIAssistant />
              </motion.div>
            </AnimatePresence>
          )}

          {activeTab === "medication" && (
            <AnimatePresence mode="wait">
              <motion.div
                key="medication"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <MedicationReminder />
              </motion.div>
            </AnimatePresence>
          )}

          {activeTab === "history" && (
            <AnimatePresence mode="wait">
              <motion.div
                key="history"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <ReportHistory 
                  onLoadReport={(result) => {
                    setAssessmentResult(result);
                    setActiveTab("dashboard");
                  }} 
                />
              </motion.div>
            </AnimatePresence>
          )}

        </div>
      </main>
    </div>
  );
}

