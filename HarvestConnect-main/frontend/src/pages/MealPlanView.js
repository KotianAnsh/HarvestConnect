import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Clock, Apple, ChevronDown, ChevronUp, Sparkles, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const MEAL_COLORS = {
  breakfast: { bg: 'bg-amber-50', border: 'border-amber-200', label: 'text-amber-700', dot: 'bg-amber-400' },
  lunch: { bg: 'bg-sage/5', border: 'border-sage/20', label: 'text-sage', dot: 'bg-sage' },
  dinner: { bg: 'bg-terracotta/5', border: 'border-terracotta/20', label: 'text-terracotta', dot: 'bg-terracotta' },
};

export default function MealPlanView() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [expandedMeal, setExpandedMeal] = useState(null);

  useEffect(() => { fetchPlan(); }, []);

  const fetchPlan = async () => {
    try {
      const res = await api.get('/meal-plan/current');
      setPlan(res.data);
    } catch { /* no plan */ }
    setLoading(false);
  };

  const regenerate = async () => {
    setGenerating(true);
    try {
      const res = await api.post('/meal-plan/generate');
      setPlan({ plan_id: res.data.plan_id, plan: res.data.plan });
      toast.success('New meal plan generated!');
    } catch {
      toast.error('Failed to generate plan');
    }
    setGenerating(false);
  };

  const toggleMeal = (key) => {
    setExpandedMeal(expandedMeal === key ? null : key);
  };

  if (loading) {
    return <div className="min-h-screen bg-bone pt-24 flex items-center justify-center"><div className="animate-pulse text-sage">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="meal-plan-page">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading text-3xl text-loam font-semibold">Weekly Meal Plan</h1>
            <p className="text-loam/60 text-sm mt-1">Your personalized 7-day plan</p>
          </div>
          <Button onClick={regenerate} disabled={generating} className="bg-sage hover:bg-sage-dark text-white rounded-full btn-press" data-testid="regenerate-plan-btn">
            {generating ? <><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Generating...</> : <><Sparkles className="w-4 h-4 mr-2" /> Regenerate</>}
          </Button>
        </div>

        {!plan?.plan ? (
          <div className="bg-white border border-stone rounded-2xl p-12 text-center">
            <p className="text-loam/60">No meal plan yet. Generate one from your dashboard.</p>
          </div>
        ) : (
          <>
            {/* Nutrition summary */}
            {plan.plan.nutrition_summary && (
              <div className="bg-sage/5 border border-sage/20 rounded-2xl p-6 mb-8" data-testid="nutrition-summary">
                <p className="text-sm text-loam/70"><span className="font-semibold text-sage">Nutrition:</span> {plan.plan.nutrition_summary}</p>
              </div>
            )}

            {/* 7-day grid */}
            <div className="space-y-4" data-testid="meal-plan-grid">
              {plan.plan.days?.map((day) => (
                <div key={day.day} className="bg-white border border-stone rounded-2xl overflow-hidden" data-testid={`day-${day.day.toLowerCase()}`}>
                  <div className="px-6 py-4 border-b border-stone/50 bg-bone/50">
                    <h2 className="font-heading text-lg text-loam font-semibold">{day.day}</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone/30">
                    {['breakfast', 'lunch', 'dinner'].map((mealType) => {
                      const meal = day[mealType];
                      if (!meal) return null;
                      const key = `${day.day}-${mealType}`;
                      const colors = MEAL_COLORS[mealType];
                      const isExpanded = expandedMeal === key;

                      return (
                        <div key={mealType} className="p-5" data-testid={`meal-${day.day.toLowerCase()}-${mealType}`}>
                          <button
                            onClick={() => toggleMeal(key)}
                            className="w-full text-left"
                            data-testid={`toggle-${day.day.toLowerCase()}-${mealType}`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
                                <span className={`text-xs font-semibold uppercase tracking-wide ${colors.label}`}>{mealType}</span>
                              </div>
                              {isExpanded ? <ChevronUp className="w-4 h-4 text-loam/40" /> : <ChevronDown className="w-4 h-4 text-loam/40" />}
                            </div>
                            <h3 className="font-heading text-base text-loam font-semibold">{meal.name}</h3>
                            <div className="flex items-center gap-3 mt-2 text-xs text-loam/50">
                              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {meal.prep_time}m</span>
                              <span className="flex items-center gap-1"><Apple className="w-3 h-3" /> {meal.calories} cal</span>
                            </div>
                          </button>

                          {isExpanded && (
                            <div className={`mt-4 p-4 rounded-xl ${colors.bg} border ${colors.border} animate-fade-in`}>
                              <p className="text-sm text-loam/70 mb-3">{meal.instructions}</p>
                              <div className="space-y-1">
                                <p className="text-xs font-semibold text-loam/60 uppercase">Ingredients:</p>
                                {meal.ingredients?.map((ing, i) => (
                                  <p key={i} className="text-xs text-loam/60">
                                    {ing.name} — {ing.quantity} {ing.unit}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
