import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tractor, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const CROP_OPTIONS = ['Tomato', 'Onion', 'Potato', 'Spinach', 'Carrot', 'Rice', 'Wheat', 'Corn', 'Beans', 'Lentils', 'Chickpeas', 'Bell Pepper', 'Garlic', 'Sweet Potato', 'Oats'];

export default function FarmerSetup() {
  const [saving, setSaving] = useState(false);
  const { refreshUser } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    farm_name: '',
    land_size: 1.0,
    location: '',
    current_crops: [],
    soil_type: 'loamy',
    irrigation: 'rainfed',
    season: '',
  });

  const toggleCrop = (crop) => {
    setProfile(p => ({
      ...p,
      current_crops: p.current_crops.includes(crop)
        ? p.current_crops.filter(c => c !== crop)
        : [...p.current_crops, crop]
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/farmer/profile', profile);
      await refreshUser();
      toast.success('Farm profile saved!');
      navigate('/farmer/dashboard');
    } catch {
      toast.error('Failed to save profile');
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="farmer-setup-page">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-terracotta/10 rounded-lg flex items-center justify-center">
            <Tractor className="w-5 h-5 text-terracotta" />
          </div>
          <div>
            <h1 className="font-heading text-2xl text-loam font-semibold">Farm Profile</h1>
            <p className="text-loam/60 text-sm">Tell us about your farm</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-6">
          <div>
            <Label className="text-loam/80 font-medium">Farm Name</Label>
            <Input
              value={profile.farm_name}
              onChange={(e) => setProfile(p => ({...p, farm_name: e.target.value}))}
              placeholder="e.g., Green Valley Farm"
              className="mt-1.5 rounded-lg border-gray-200 h-11"
              data-testid="farm-name-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-loam/80 font-medium">Land Size (acres)</Label>
              <Input
                type="number"
                step="0.1"
                value={profile.land_size}
                onChange={(e) => setProfile(p => ({...p, land_size: parseFloat(e.target.value) || 0}))}
                className="mt-1.5 rounded-lg border-gray-200 h-11"
                data-testid="land-size-input"
              />
            </div>
            <div>
              <Label className="text-loam/80 font-medium">Location</Label>
              <Input
                value={profile.location}
                onChange={(e) => setProfile(p => ({...p, location: e.target.value}))}
                placeholder="e.g., Rural County"
                className="mt-1.5 rounded-lg border-gray-200 h-11"
                data-testid="location-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-loam/80 font-medium">Soil Type</Label>
              <Select value={profile.soil_type} onValueChange={(v) => setProfile(p => ({...p, soil_type: v}))}>
                <SelectTrigger className="mt-1.5 rounded-lg border-gray-200 h-11" data-testid="soil-type-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="loamy">Loamy</SelectItem>
                  <SelectItem value="sandy loam">Sandy Loam</SelectItem>
                  <SelectItem value="clay loam">Clay Loam</SelectItem>
                  <SelectItem value="clay">Clay</SelectItem>
                  <SelectItem value="sandy">Sandy</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-loam/80 font-medium">Irrigation</Label>
              <Select value={profile.irrigation} onValueChange={(v) => setProfile(p => ({...p, irrigation: v}))}>
                <SelectTrigger className="mt-1.5 rounded-lg border-gray-200 h-11" data-testid="irrigation-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rainfed">Rainfed</SelectItem>
                  <SelectItem value="drip">Drip Irrigation</SelectItem>
                  <SelectItem value="sprinkler">Sprinkler</SelectItem>
                  <SelectItem value="canal">Canal</SelectItem>
                  <SelectItem value="borewell">Borewell</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="text-loam/80 font-medium">Season</Label>
            <Select value={profile.season} onValueChange={(v) => setProfile(p => ({...p, season: v}))}>
              <SelectTrigger className="mt-1.5 rounded-lg border-gray-200 h-11" data-testid="season-select">
                <SelectValue placeholder="Auto-detect" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="spring">Spring</SelectItem>
                <SelectItem value="summer">Summer</SelectItem>
                <SelectItem value="monsoon">Monsoon</SelectItem>
                <SelectItem value="autumn">Autumn</SelectItem>
                <SelectItem value="winter">Winter</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-loam/80 font-medium">Current Crops</Label>
            <div className="flex flex-wrap gap-2 mt-3">
              {CROP_OPTIONS.map(crop => (
                <Badge
                  key={crop}
                  variant={profile.current_crops.includes(crop) ? 'default' : 'outline'}
                  className={`cursor-pointer px-3 py-1.5 text-sm btn-press ${
                    profile.current_crops.includes(crop)
                      ? 'bg-sage hover:bg-sage-dark'
                      : 'border-gray-200 hover:border-sage text-loam/60'
                  }`}
                  onClick={() => toggleCrop(crop)}
                  data-testid={`crop-${crop.toLowerCase()}`}
                >
                  {crop}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-sage hover:bg-sage-dark text-white rounded-lg px-8 btn-press shadow-md"
            data-testid="farmer-save-btn"
          >
            {saving ? 'Saving...' : 'Save & Continue'} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
