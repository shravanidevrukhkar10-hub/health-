import { Apple, Leaf, Droplets, Coffee, CheckCircle2, AlertTriangle, Sunrise, Sun, Moon, Utensils } from "lucide-react";
import { motion } from "motion/react";

export function DietTips() {
  const goodFoods = [
    { name: "Leafy Green Vegetables", desc: "Spinach, kale, and collard greens are high in vitamins, minerals, and antioxidants.", icon: <Leaf className="w-6 h-6 text-emerald-500" /> },
    { name: "Whole Grains", desc: "Oats, brown rice, and quinoa provide fiber to help regulate blood pressure and heart health.", icon: <Apple className="w-6 h-6 text-amber-500" /> },
    { name: "Berries", desc: "Blueberries, strawberries, and raspberries are rich in antioxidants like anthocyanins.", icon: <Apple className="w-6 h-6 text-rose-500" /> },
    { name: "Fatty Fish & Omega-3s", desc: "Salmon, mackerel, and sardines contain omega-3 fatty acids that lower triglycerides.", icon: <Droplets className="w-6 h-6 text-cyan-500" /> },
    { name: "Nuts and Seeds", desc: "Walnuts, almonds, flaxseeds, and chia seeds are excellent sources of heart-healthy fats.", icon: <Coffee className="w-6 h-6 text-amber-700" /> },
    { name: "Avocados", desc: "A great source of heart-healthy monounsaturated fats, which are linked to reduced levels of cholesterol.", icon: <Leaf className="w-6 h-6 text-emerald-600" /> },
  ];

  const importantTips = [
    "Control portion sizes to manage weight and prevent overeating.",
    "Limit unhealthy fats (saturated and trans fats) to reduce cholesterol buildup.",
    "Choose low-fat protein sources like lean meats, poultry, and fish.",
    "Reduce the sodium (salt) in your food to help manage blood pressure.",
    "Stay hydrated by drinking plenty of water throughout the day.",
    "Plan ahead and create daily menus to avoid impulsive, unhealthy choices.",
  ];

  const dailyPlan = [
    {
      time: "Breakfast",
      icon: <Sunrise className="w-5 h-5 text-amber-500" />,
      items: [
        "1 cup cooked oatmeal with 1 tbsp walnuts",
        "1/2 cup fresh blueberries",
        "1 cup low-fat milk or unsweetened almond milk",
      ]
    },
    {
      time: "Morning Snack",
      icon: <Coffee className="w-5 h-5 text-amber-700" />,
      items: [
        "1 medium apple",
        "Small handful of unsalted almonds",
      ]
    },
    {
      time: "Lunch",
      icon: <Sun className="w-5 h-5 text-amber-400" />,
      items: [
        "Grilled chicken salad (mixed greens, cherry tomatoes, cucumbers)",
        "1 tbsp olive oil and balsamic vinegar dressing",
        "1 slice whole-wheat toast",
      ]
    },
    {
      time: "Afternoon Snack",
      icon: <Utensils className="w-5 h-5 text-slate-500" />,
      items: [
        "1/2 cup carrot sticks with 2 tbsp hummus",
      ]
    },
    {
      time: "Dinner",
      icon: <Moon className="w-5 h-5 text-indigo-400" />,
      items: [
        "4 oz baked salmon with lemon and dill",
        "1/2 cup brown rice or quinoa",
        "1 cup steamed broccoli or asparagus",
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
        <h2 className="text-2xl font-semibold text-slate-900 tracking-tight mb-2">Heart-Healthy Diet Tips</h2>
        <p className="text-slate-600 max-w-3xl leading-relaxed">
          A nutritious diet plays a crucial role in managing cardiovascular health. Incorporating the right foods can help lower blood pressure, reduce cholesterol, and minimize the risk of heart disease.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Apple className="w-6 h-6 text-emerald-500" />
              Recommended Foods
            </h3>
            <div className="space-y-4">
              {goodFoods.map((food, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="p-2 bg-white rounded-xl shadow-sm">
                    {food.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{food.name}</h4>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{food.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-900 rounded-3xl p-8 shadow-sm text-white">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-indigo-400" />
              Important Eating Habits
            </h3>
            <ul className="space-y-4">
              {importantTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span className="text-indigo-100 leading-relaxed font-medium">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-rose-50 rounded-3xl p-6 border border-rose-100">
            <h3 className="text-lg font-bold text-rose-900 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-500" />
              Foods to Limit
            </h3>
            <p className="text-rose-800/80 text-sm leading-relaxed mb-4">
              To protect your heart, be mindful of foods high in sodium, added sugars, and unhealthy fats.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Processed Meats", "Refined Carbohydrates", "Sugary Drinks", "Deep-fried Foods", "Excess Sodium"].map(item => (
                <span key={item} className="px-3 py-1.5 bg-white text-rose-700 text-xs font-bold rounded-lg border border-rose-200">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Diet Plan Section */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mt-8">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-slate-900">Sample Daily Diet Plan</h3>
          <p className="text-slate-600 mt-2">A balanced, heart-healthy example for a full day of meals.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {dailyPlan.map((meal, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                {meal.icon}
                <h4 className="font-bold text-slate-800">{meal.time}</h4>
              </div>
              <ul className="space-y-3 flex-1">
                {meal.items.map((item, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-indigo-500 font-bold mt-0.5">•</span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
