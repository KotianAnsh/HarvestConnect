import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { CalendarDays, ShoppingCart, Leaf, Sparkles, TrendingUp, Clock, Apple, ArrowRight, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function HouseholdDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchCurrentPlan();
  }, []);

  const fetchCurrentPlan = async () => {
    try {
      const res = await api.get('/meal-plan/current');
      setPlan(res.data);
    } catch { /* no plan yet */ }
    setLoading(false);
  };

  const generatePlan = async () => {
    setGenerating(true);
    try {
      const res = await api.post('/meal-plan/generate');
      setPlan({ plan_id: res.data.plan_id, plan: res.data.plan });
      toast.success('Meal plan generated!');
    } catch (err) {
      if (err.response?.data?.detail?.includes('profile')) {
        toast.error('Please complete your profile first');
        navigate('/profile-setup');
      } else {
        toast.error('Failed to generate meal plan');
      }
    }
    setGenerating(false);
  };

  const todayPlan = plan?.plan?.days?.[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

  if (loading) {
    return (
      <div className="min-h-screen bg-bone pt-24 flex items-center justify-center">
        <div className="animate-pulse text-sage font-medium">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="household-dashboard">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl text-loam font-semibold" data-testid="dashboard-greeting">
              Hello, {user?.name || 'there'}
            </h1>
            <p className="text-loam/60 text-sm mt-1">
              {plan?.plan ? "Here's your weekly meal plan overview" : 'Get started by generating your first meal plan'}
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/profile-setup">
              <Button variant="outline" className="rounded-full border-stone text-sm" data-testid="edit-profile-btn">
                Edit Profile
              </Button>
            </Link>
            <Button
              onClick={generatePlan}
              disabled={generating}
              className="bg-sage hover:bg-sage-dark text-white rounded-full btn-press shadow-md"
              data-testid="generate-plan-btn"
            >
              {generating ? (
                <><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Generating...</>
              ) : (
                <><Sparkles className="w-4 h-4 mr-2" /> {plan?.plan ? 'New Plan' : 'Generate Plan'}</>
              )}
            </Button>
          </div>
        </div>

        {!plan?.plan ? (
          /* Empty state */
          <div className="bg-white border border-stone rounded-2xl p-12 text-center" data-testid="empty-state">
            <div className="w-16 h-16 bg-sage/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CalendarDays className="w-8 h-8 text-sage" />
            </div>
            <h2 className="font-heading text-2xl text-loam font-semibold mb-3">No Meal Plan Yet</h2>
            <p className="text-loam/60 max-w-md mx-auto mb-8">
              Generate your first AI-powered meal plan tailored to your family's needs, budget, and dietary preferences.
            </p>
            <Button
              onClick={generatePlan}
              disabled={generating}
              className="bg-terracotta hover:bg-terracotta-dark text-white rounded-full px-8 py-6 text-base btn-press shadow-lg"
              data-testid="empty-generate-btn"
            >
              {generating ? 'Generating...' : 'Generate My Meal Plan'}
            </Button>
          </div>
        ) : (
          /* Dashboard with plan */
          <>
            {/* Quick action cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Link to="/meal-plan" className="bg-white border border-stone rounded-2xl p-6 card-hover" data-testid="quick-meal-plan">
                <CalendarDays className="w-6 h-6 text-sage mb-3" />
                <h3 className="font-heading text-sm text-loam font-semibold">Weekly Plan</h3>
                <p className="text-xs text-loam/50 mt-1">View full 7-day plan</p>
              </Link>
              <Link to="/grocery-list" className="bg-white border border-stone rounded-2xl p-6 card-hover" data-testid="quick-grocery">
                <ShoppingCart className="w-6 h-6 text-terracotta mb-3" />
                <h3 className="font-heading text-sm text-loam font-semibold">Grocery List</h3>
                <p className="text-xs text-loam/50 mt-1">Smart shopping guide</p>
              </Link>
              <Link to="/preservation" className="bg-white border border-stone rounded-2xl p-6 card-hover" data-testid="quick-preservation">
                <Leaf className="w-6 h-6 text-sage mb-3" />
                <h3 className="font-heading text-sm text-loam font-semibold">Preservation</h3>
                <p className="text-xs text-loam/50 mt-1">Fridge-free storage tips</p>
              </Link>
              <div className="bg-sage/5 border border-sage/20 rounded-2xl p-6">
                <TrendingUp className="w-6 h-6 text-sage mb-3" />
                <h3 className="font-heading text-sm text-loam font-semibold">Est. Cost</h3>
                <p className="text-2xl font-heading font-semibold text-sage mt-1" data-testid="cost-estimate">
                  ${plan?.plan?.total_cost_estimate || '—'}
                </p>
              </div>
            </div>

            {/* Today's meals */}
            {todayPlan && (
              <div className="mb-8" data-testid="today-meals">
                <h2 className="font-heading text-xl text-loam font-semibold mb-4">
                  Today's Meals — {todayPlan.day}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['breakfast', 'lunch', 'dinner'].map((mealType) => {
                    const meal = todayPlan[mealType];
                    if (!meal) return null;
                    return (
                      <div key={mealType} className="bg-white border border-stone rounded-2xl p-6 card-hover" data-testid={`today-${mealType}`}>
                        <span className="text-xs font-medium text-terracotta uppercase tracking-wide">{mealType}</span>
                        <h3 className="font-heading text-lg text-loam font-semibold mt-2 mb-3">{meal.name}</h3>
                        <div className="flex items-center gap-4 text-xs text-loam/50">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {meal.prep_time} min</span>
                          <span className="flex items-center gap-1"><Apple className="w-3.5 h-3.5" /> {meal.calories} cal</span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1">
                          {meal.ingredients?.slice(0, 4).map((ing, i) => (
                            <span key={i} className="text-xs bg-bone px-2 py-1 rounded-full text-loam/60">{ing.name}</span>
                          ))}
                          {meal.ingredients?.length > 4 && (
                            <span className="text-xs bg-bone px-2 py-1 rounded-full text-loam/40">+{meal.ingredients.length - 4}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Waste reduction tips */}
            {plan?.plan?.waste_reduction_tips && (
              <div className="bg-white border border-stone rounded-2xl p-6" data-testid="waste-tips">
                <h2 className="font-heading text-lg text-loam font-semibold mb-4">Waste Reduction Tips</h2>
                <div className="space-y-2">
                  {plan.plan.waste_reduction_tips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-loam/70">
                      <Leaf className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
