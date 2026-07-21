import { useState } from "react";
import { Pill, Plus, Clock, Trash2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

type Medication = {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
};

export function MedicationReminder() {
  const [medications, setMedications] = useState<Medication[]>([
    { id: "1", name: "Aspirin", dosage: "81mg", time: "08:00", taken: false },
    { id: "2", name: "Atorvastatin", dosage: "40mg", time: "20:00", taken: false },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDosage, setNewDosage] = useState("");
  const [newTime, setNewTime] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newDosage || !newTime) return;

    const newMed: Medication = {
      id: Date.now().toString(),
      name: newName,
      dosage: newDosage,
      time: newTime,
      taken: false,
    };

    setMedications((prev) => [...prev, newMed].sort((a, b) => a.time.localeCompare(b.time)));
    setIsAdding(false);
    setNewName("");
    setNewDosage("");
    setNewTime("");
  };

  const toggleTaken = (id: string) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, taken: !med.taken } : med
    ));
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-4xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Medication Reminders</h2>
          <p className="text-slate-600 leading-relaxed max-w-2xl">
            Keep track of your heart medications and daily supplements. Staying consistent with your prescribed medications is crucial for cardiovascular health.
          </p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="shrink-0 flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Add Medication
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: "auto", scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleAdd} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Add New Medication</h3>
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Medication Name</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Aspirin"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Dosage</label>
                  <input
                    type="text"
                    value={newDosage}
                    onChange={(e) => setNewDosage(e.target.value)}
                    placeholder="e.g. 81mg"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Time</label>
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-700"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Save Medication
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {medications.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-3xl border border-slate-200 border-dashed">
            <Pill className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-slate-900">No medications added yet</h3>
            <p className="text-slate-500 mt-1">Click "Add Medication" to start tracking your daily doses.</p>
          </div>
        ) : (
          <AnimatePresence>
            {medications.map((med) => (
              <motion.div
                key={med.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={cn(
                  "flex items-center justify-between p-4 sm:p-5 rounded-2xl border transition-all",
                  med.taken 
                    ? "bg-slate-50 border-slate-200/60" 
                    : "bg-white border-slate-200 shadow-sm"
                )}
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <button
                    onClick={() => toggleTaken(med.id)}
                    className={cn(
                      "shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                      med.taken
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-slate-100 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                    )}
                  >
                    <CheckCircle2 className={cn("w-6 h-6", med.taken && "opacity-100")} />
                  </button>
                  
                  <div>
                    <h3 className={cn("text-lg font-bold transition-colors", med.taken ? "text-slate-500 line-through decoration-slate-300" : "text-slate-900")}>
                      {med.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-slate-500">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Pill className="w-4 h-4" />
                        {med.dosage}
                      </span>
                      <span className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-4 h-4" />
                        {med.time}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeMedication(med.id)}
                  className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors ml-4 shrink-0"
                  title="Remove Medication"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}
