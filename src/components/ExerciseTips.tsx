import { useState } from "react";
import { Activity, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Image imports
import walkingImg from "../assets/images/exercise_brisk_walking_1784640341217.jpg";
import joggingImg from "../assets/images/exercise_jogging_1784640358011.jpg";
import cyclingImg from "../assets/images/exercise_cycling_1784640371423.jpg";
import swimmingImg from "../assets/images/exercise_swimming_1784640386944.jpg";
import yogaImg from "../assets/images/exercise_yoga_1784640399279.jpg";
import stretchingImg from "../assets/images/exercise_stretching_1784640412699.jpg";
import strengthImg from "../assets/images/exercise_strength_1784640425420.jpg";
import squatsImg from "../assets/images/exercise_squats_1784640439714.jpg";
import plankImg from "../assets/images/exercise_plank_1784640453588.jpg";
import jumpRopeImg from "../assets/images/exercise_jumprope_1784640467302.jpg";

export function ExerciseTips() {
  const [selectedExercise, setSelectedExercise] = useState<number | null>(null);

  const exercises = [
    {
      title: "Brisk Walking",
      category: "Aerobic",
      duration: "30-45 mins",
      description: "A low-impact cardio exercise that improves circulation and lowers blood pressure. Perfect for beginners and everyday cardiovascular maintenance.",
      image: walkingImg,
      techniqueDetails: [
        "Keep your head up, looking straight ahead.",
        "Relax your neck, shoulders, and back.",
        "Swing your arms loosely with a slight bend in your elbows.",
        "Step smoothly, rolling your foot from heel to toe.",
      ]
    },
    {
      title: "Jogging",
      category: "Aerobic",
      duration: "20-30 mins",
      description: "Boosts cardiovascular fitness and strengthens the heart muscle. Ideal for those looking to increase their stamina and burn more calories.",
      image: joggingImg,
      techniqueDetails: [
        "Maintain a tall posture, lean slightly forward.",
        "Keep your hands relaxed, un-clenched.",
        "Strike the ground mid-foot, not with your heel.",
        "Maintain a consistent breathing rhythm (e.g., 2 steps inhale, 2 steps exhale)."
      ]
    },
    {
      title: "Cycling",
      category: "Aerobic",
      duration: "45-60 mins",
      description: "Great for building lower-body strength while providing an excellent cardiovascular workout without putting stress on the joints.",
      image: cyclingImg,
      techniqueDetails: [
        "Adjust seat height so your leg is slightly bent at the bottom of the pedal stroke.",
        "Keep a relaxed grip on the handlebars.",
        "Maintain a smooth, circular pedaling motion.",
        "Keep your back straight and core engaged."
      ]
    },
    {
      title: "Swimming",
      category: "Aerobic & Full Body",
      duration: "30-40 mins",
      description: "A full-body workout that builds endurance, muscle strength, and cardiovascular fitness while being extremely gentle on the joints.",
      image: swimmingImg,
      techniqueDetails: [
        "Keep your body flat and horizontal in the water.",
        "Use a smooth, continuous flutter kick.",
        "Rotate your body along its longitudinal axis for each stroke.",
        "Breathe bilaterally or on your preferred side rhythmically."
      ]
    },
    {
      title: "Yoga",
      category: "Flexibility & Mindfulness",
      duration: "20-45 mins",
      description: "Improves flexibility, balance, and reduces stress. Certain poses can help lower blood pressure and improve overall heart health.",
      image: yogaImg,
      techniqueDetails: [
        "Focus on deep, diaphragmatic breathing.",
        "Move smoothly between poses without rushing.",
        "Never force a stretch; go to your edge and hold.",
        "Keep your core engaged to protect your lower back."
      ]
    },
    {
      title: "Dynamic Stretching",
      category: "Flexibility",
      duration: "10-15 mins",
      description: "Prepares the body for more intense workouts by increasing blood flow to the muscles and improving the range of motion.",
      image: stretchingImg,
      techniqueDetails: [
        "Start with slow, controlled movements.",
        "Gradually increase the range of motion.",
        "Do not bounce or force stretches.",
        "Perform leg swings, arm circles, and torso twists."
      ]
    },
    {
      title: "Light Strength Training",
      category: "Resistance",
      duration: "20-30 mins",
      description: "Using light weights helps build lean muscle mass, which in turn boosts metabolism and reduces the burden on the heart.",
      image: strengthImg,
      techniqueDetails: [
        "Choose a weight that allows 12-15 repetitions with good form.",
        "Exhale during the exertion (lifting) phase.",
        "Inhale during the lowering phase.",
        "Control the movement; avoid using momentum."
      ]
    },
    {
      title: "Bodyweight Squats",
      category: "Resistance",
      duration: "3 sets of 12",
      description: "A compound exercise that engages multiple large muscle groups simultaneously, increasing heart rate and building lower-body power.",
      image: squatsImg,
      techniqueDetails: [
        "Stand with feet shoulder-width apart.",
        "Lower your hips back and down as if sitting in a chair.",
        "Keep your chest up and back straight.",
        "Ensure your knees don't cave inward, push through your heels to rise."
      ]
    },
    {
      title: "Plank Hold",
      category: "Core Strength",
      duration: "3 sets of 30-60 sec",
      description: "Strengthens the core muscles which improves posture and supports the spine, making other physical activities safer and more efficient.",
      image: plankImg,
      techniqueDetails: [
        "Place forearms on the floor, elbows below shoulders.",
        "Extend legs back, resting on toes.",
        "Keep your body in a straight line from head to heels.",
        "Engage your core, squeeze your glutes, and breathe normally."
      ]
    },
    {
      title: "Jump Rope",
      category: "High-Intensity Cardio",
      duration: "10-15 mins",
      description: "An incredibly efficient cardiovascular workout that quickly elevates heart rate, burns calories, and improves coordination and agility.",
      image: jumpRopeImg,
      techniqueDetails: [
        "Hold handles lightly, keep elbows close to your sides.",
        "Use your wrists to turn the rope, not your whole arms.",
        "Jump just high enough to clear the rope (about 1 inch).",
        "Land softly on the balls of your feet."
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Cardiovascular Exercise Modules</h2>
        <p className="text-slate-600 max-w-3xl leading-relaxed">
          Regular physical activity is one of the most effective ways to strengthen your heart muscle, keep your weight under control, and ward off the artery damage from high cholesterol, high blood sugar, and high blood pressure.
        </p>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {exercises.map((exercise, index) => (
          <div key={index} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="aspect-video relative overflow-hidden bg-slate-100">
              <img 
                src={exercise.image} 
                alt={exercise.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-bold text-slate-700 shadow-sm">
                {exercise.category}
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-lg text-slate-900">{exercise.title}</h3>
                <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                  {exercise.duration}
                </span>
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                {exercise.description}
              </p>

              <button 
                onClick={() => setSelectedExercise(index)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors mt-auto"
              >
                <Activity className="w-4 h-4" />
                View Technique
                <ArrowRight className="w-4 h-4 opacity-50" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedExercise !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExercise(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="relative h-48 sm:h-64 shrink-0 bg-slate-100">
                <img 
                  src={exercises[selectedExercise].image} 
                  alt={exercises[selectedExercise].title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <button 
                  onClick={() => setSelectedExercise(null)}
                  className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg text-xs font-bold mb-3">
                    {exercises[selectedExercise].category} • {exercises[selectedExercise].duration}
                  </div>
                  <h2 className="text-3xl font-bold">{exercises[selectedExercise].title}</h2>
                </div>
              </div>
              
              <div className="p-6 sm:p-8 overflow-y-auto">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  Proper Technique
                </h3>
                <ul className="space-y-4">
                  {exercises[selectedExercise].techniqueDetails.map((step, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-sm border border-indigo-200">
                        {idx + 1}
                      </div>
                      <p className="text-slate-700 leading-relaxed pt-1">
                        {step}
                      </p>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={() => setSelectedExercise(null)}
                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors"
                  >
                    Got it
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
