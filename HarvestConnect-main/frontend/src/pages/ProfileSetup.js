import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Users, Heart, ChefHat, Wallet, Package, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { toast } from 'sonner';

const STEPS = [
  { icon: Users, title: 'Family', desc: 'Tell us about your family' },
  { icon: Heart, title: 'Health', desc: 'Dietary needs & restrictions' },
  { icon: ChefHat, title: 'Lifestyle', desc: 'Cooking preferences' },
  { icon: Wallet, title: 'Budget', desc: 'Weekly food budget' },
  { icon: Package, title: 'Pantry', desc: 'What you have at home' },
];

const AGE_OPTIONS = ['infants', 'children', 'teenagers', 'adults', 'elderly'];
const ALLERGY_OPTIONS = ['Nuts', 'Dairy', 'Gluten', 'Eggs', 'Soy', 'Shellfish', 'Fish', 'Wheat'];
const DIET_OPTIONS = ['Vegetarian', 'Vegan', 'Halal', 'Kosher', 'Keto', 'Low-carb', 'Pescatarian', 'None'];
const CUISINE_OPTIONS = ['Indian', 'Mediterranean', 'Asian', 'African', 'Latin American', 'European', 'Middle Eastern', 'General'];
const PANTRY_SUGGESTIONS = ['rice', 'lentils', 'flour', 'oil', 'salt', 'sugar', 'spices', 'onions', 'garlic', 'potatoes', 'beans', 'pasta', 'oats', 'honey', 'soy sauce'];

export default function ProfileSetup() {
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const { refreshUser } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    family_size: 2,
    age_groups: ['adults'],
    allergies: [],
    dietary_restrictions: [],
    medical_conditions: [],
    cuisine_preferences: ['General'],
    cooking_time: 'moderate',
    weekly_budget: 50,
    pantry_items: [],
    has_refrigeration: false,
    storage_capacity: 'moderate',
  });

  const [pantryInput, setPantryInput] = useState('');

  const toggle = (field, value) => {
    setProfile(p => ({
      ...p,
      [field]: p[field].includes(value) ? p[field].filter(v => v !== value) : [...p[field], value]
    }));
  };

  const addPantryItem = (item) => {
    const val = item || pantryInput.trim();
    if (val && !profile.pantry_items.includes(val.toLowerCase())) {
      setProfile(p => ({ ...p, pantry_items: [...p.pantry_items, val.toLowerCase()] }));
      setPantryInput('');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/household/profile', profile);
      await refreshUser();
      toast.success('Profile saved! Generating your first meal plan...');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Failed to save profile');
    }
    setSaving(false);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6" data-testid="step-family">
            <div>
              <Label className="text-loam/80 font-medium">Family Size</Label>
              <div className="flex items-center gap-4 mt-2">
                <Button variant="outline" size="sm" className="rounded-full" onClick={() => setProfile(p => ({...p, family_size: Math.max(1, p.family_size - 1)}))} data-testid="family-size-decrease">-</Button>
                <span className="text-3xl font-heading font-semibold text-loam w-12 text-center" data-testid="family-size-value">{profile.family_size}</span>
                <Button variant="outline" size="sm" className="rounded-full" onClick={() => setProfile(p => ({...p, family_size: p.family_size + 1}))} data-testid="family-size-increase">+</Button>
              </div>
            </div>
            <div>
              <Label className="text-loam/80 font-medium">Age Groups in Family</Label>
              <div className="flex flex-wrap gap-2 mt-3">
                {AGE_OPTIONS.map(age => (
                  <Badge
                    key={age}
                    variant={profile.age_groups.includes(age) ? 'default' : 'outline'}
                    className={`cursor-pointer px-4 py-2 text-sm btn-press capitalize ${profile.age_groups.includes(age) ? 'bg-sage hover:bg-sage-dark' : 'border-stone hover:border-sage'}`}
                    onClick={() => toggle('age_groups', age)}
                    data-testid={`age-${age}`}
                  >
                    {age}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-6" data-testid="step-health">
            <div>
              <Label className="text-loam/80 font-medium">Allergies</Label>
              <div className="flex flex-wrap gap-2 mt-3">
                {ALLERGY_OPTIONS.map(a => (
                  <Badge
                    key={a}
                    variant={profile.allergies.includes(a) ? 'default' : 'outline'}
                    className={`cursor-pointer px-4 py-2 text-sm btn-press ${profile.allergies.includes(a) ? 'bg-terracotta hover:bg-terracotta-dark' : 'border-stone hover:border-terracotta'}`}
                    onClick={() => toggle('allergies', a)}
                    data-testid={`allergy-${a.toLowerCase()}`}
                  >
                    {a}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-loam/80 font-medium">Dietary Restrictions</Label>
              <div className="flex flex-wrap gap-2 mt-3">
                {DIET_OPTIONS.map(d => (
                  <Badge
                    key={d}
                    variant={profile.dietary_restrictions.includes(d) ? 'default' : 'outline'}
                    className={`cursor-pointer px-4 py-2 text-sm btn-press ${profile.dietary_restrictions.includes(d) ? 'bg-sage hover:bg-sage-dark' : 'border-stone hover:border-sage'}`}
                    onClick={() => toggle('dietary_restrictions', d)}
                    data-testid={`diet-${d.toLowerCase()}`}
                  >
                    {d}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6" data-testid="step-lifestyle">
            <div>
              <Label className="text-loam/80 font-medium">Cuisine Preferences</Label>
              <div className="flex flex-wrap gap-2 mt-3">
                {CUISINE_OPTIONS.map(c => (
                  <Badge
                    key={c}
                    variant={profile.cuisine_preferences.includes(c) ? 'default' : 'outline'}
                    className={`cursor-pointer px-4 py-2 text-sm btn-press ${profile.cuisine_preferences.includes(c) ? 'bg-sage hover:bg-sage-dark' : 'border-stone hover:border-sage'}`}
                    onClick={() => toggle('cuisine_preferences', c)}
                    data-testid={`cuisine-${c.toLowerCase()}`}
                  >
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-loam/80 font-medium">Cooking Time Preference</Label>
              <Select value={profile.cooking_time} onValueChange={(v) => setProfile(p => ({...p, cooking_time: v}))}>
                <SelectTrigger className="mt-2 rounded-xl border-stone h-12" data-testid="cooking-time-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="quick">Quick (under 20 min)</SelectItem>
                  <SelectItem value="moderate">Moderate (20-40 min)</SelectItem>
                  <SelectItem value="extended">Extended (40+ min)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6" data-testid="step-budget">
            <div>
              <Label className="text-loam/80 font-medium">Weekly Food Budget ($)</Label>
              <Input
                type="number"
                value={profile.weekly_budget}
                onChange={(e) => setProfile(p => ({...p, weekly_budget: parseFloat(e.target.value) || 0}))}
                className="mt-2 rounded-xl border-stone h-12 text-lg"
                data-testid="budget-input"
              />
              <p className="text-xs text-loam/50 mt-1">Approximate weekly spending on groceries</p>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label className="text-loam/80 font-medium">Do you have refrigeration?</Label>
                <Switch
                  checked={profile.has_refrigeration}
                  onCheckedChange={(v) => setProfile(p => ({...p, has_refrigeration: v}))}
                  data-testid="refrigeration-switch"
                />
              </div>
              <p className="text-xs text-loam/50 mt-1">
                {profile.has_refrigeration ? 'We\'ll still prioritize shelf-stable options' : 'We\'ll focus on fridge-free preservation methods'}
              </p>
            </div>
            <div>
              <Label className="text-loam/80 font-medium">Storage Capacity</Label>
              <Select value={profile.storage_capacity} onValueChange={(v) => setProfile(p => ({...p, storage_capacity: v}))}>
                <SelectTrigger className="mt-2 rounded-xl border-stone h-12" data-testid="storage-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="minimal">Minimal</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="ample">Ample</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6" data-testid="step-pantry">
            <div>
              <Label className="text-loam/80 font-medium">Current Pantry Items</Label>
              <p className="text-xs text-loam/50 mb-3">Select what you currently have at home</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {PANTRY_SUGGESTIONS.map(item => (
                  <Badge
                    key={item}
                    variant={profile.pantry_items.includes(item) ? 'default' : 'outline'}
                    className={`cursor-pointer px-3 py-1.5 text-sm btn-press capitalize ${profile.pantry_items.includes(item) ? 'bg-sage hover:bg-sage-dark' : 'border-stone hover:border-sage'}`}
                    onClick={() => toggle('pantry_items', item)}
                    data-testid={`pantry-${item}`}
                  >
                    {item}
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add custom item..."
                  value={pantryInput}
                  onChange={(e) => setPantryInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addPantryItem())}
                  className="rounded-xl border-stone"
                  data-testid="pantry-custom-input"
                />
                <Button variant="outline" onClick={() => addPantryItem()} className="rounded-xl" data-testid="pantry-add-btn">Add</Button>
              </div>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-bone py-12 px-6" data-testid="profile-setup-page">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-heading text-3xl text-loam font-semibold mb-2">Set Up Your Profile</h1>
        <p className="text-loam/60 text-sm mb-10">Help us personalize your meal plans</p>

        {/* Step indicator */}
        <div className="flex items-center gap-1 mb-10" data-testid="step-indicator">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center flex-1">
              <button
                onClick={() => setStep(i)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition-all ${
                  i === step ? 'bg-sage text-white' : i < step ? 'bg-sage/20 text-sage' : 'bg-stone/50 text-loam/40'
                }`}
              >
                {i < step ? <Check className="w-3.5 h-3.5" /> : <s.icon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{s.title}</span>
              </button>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-1 ${i < step ? 'bg-sage/30' : 'bg-stone/50'}`} />}
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="bg-white border border-stone rounded-2xl p-8 mb-8 min-h-[320px] animate-fade-in">
          <h2 className="font-heading text-xl text-loam font-semibold mb-1">{STEPS[step].title}</h2>
          <p className="text-sm text-loam/60 mb-6">{STEPS[step].desc}</p>
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            className="rounded-full px-6 border-stone"
            data-testid="step-prev-btn"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Previous
          </Button>
          {step < STEPS.length - 1 ? (
            <Button
              onClick={() => setStep(s => s + 1)}
              className="bg-sage hover:bg-sage-dark text-white rounded-full px-6 btn-press"
              data-testid="step-next-btn"
            >
              Next <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleSave}
              disabled={saving}
              className="bg-terracotta hover:bg-terracotta-dark text-white rounded-full px-8 btn-press shadow-md"
              data-testid="profile-save-btn"
            >
              {saving ? 'Saving...' : 'Save & Continue'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
