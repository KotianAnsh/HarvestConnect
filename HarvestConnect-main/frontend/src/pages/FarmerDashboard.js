import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../lib/api';
import { Button } from '../components/ui/button';
import { TrendingUp, Sprout, Calendar, BarChart3, ArrowRight, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const BAR_COLORS = ['#5D7553', '#D97C56', '#2C3E2D', '#7A9470', '#E6987A', '#4A5D42', '#C06A45'];

export default function FarmerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [demand, setDemand] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [demandRes, profileRes] = await Promise.all([
          api.get('/demand/aggregate'),
          api.get('/farmer/profile'),
        ]);
        setDemand(demandRes.data);
        setProfile(profileRes.data.profile);
      } catch { /* ignore */ }
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-bone pt-24 flex items-center justify-center"><div className="animate-pulse text-sage">Loading...</div></div>;
  }

  const chartData = (demand?.demand || []).slice(0, 10).map(d => ({
    name: d.crop,
    kg: d.total_kg,
    households: d.household_count
  }));

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="farmer-dashboard">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading text-3xl text-loam font-semibold" data-testid="farmer-greeting">
              {profile?.farm_name || `Hello, ${user?.name}`}
            </h1>
            <p className="text-loam/60 text-sm mt-1">Crop demand intelligence from local households</p>
          </div>
          <Link to="/farmer/setup">
            <Button variant="outline" className="rounded-lg border-stone text-sm" data-testid="farmer-edit-profile-btn">
              {profile ? 'Edit Farm Profile' : 'Set Up Farm Profile'}
            </Button>
          </Link>
        </div>

        {!profile && (
          <div className="bg-white border border-gray-200 rounded-lg p-8 text-center mb-8" data-testid="farmer-setup-cta">
            <Sprout className="w-10 h-10 text-sage mx-auto mb-4" />
            <h2 className="font-heading text-xl text-loam font-semibold mb-2">Set Up Your Farm Profile</h2>
            <p className="text-loam/60 text-sm mb-6 max-w-md mx-auto">Tell us about your farm to get personalized crop recommendations.</p>
            <Button onClick={() => navigate('/farmer/setup')} className="bg-sage hover:bg-sage-dark text-white rounded-lg px-6 btn-press" data-testid="farmer-setup-btn">
              Set Up Profile <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-5" data-testid="stat-households">
            <p className="text-xs text-loam/50 font-mono uppercase tracking-wide">Households</p>
            <p className="text-2xl font-mono font-medium text-loam mt-1">{demand?.total_households || 0}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5" data-testid="stat-plans">
            <p className="text-xs text-loam/50 font-mono uppercase tracking-wide">Meal Plans</p>
            <p className="text-2xl font-mono font-medium text-loam mt-1">{demand?.total_plans || 0}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5" data-testid="stat-crops">
            <p className="text-xs text-loam/50 font-mono uppercase tracking-wide">Crops Tracked</p>
            <p className="text-2xl font-mono font-medium text-loam mt-1">{demand?.demand?.length || 0}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-5" data-testid="stat-land">
            <p className="text-xs text-loam/50 font-mono uppercase tracking-wide">Farm Size</p>
            <p className="text-2xl font-mono font-medium text-loam mt-1">{profile?.land_size || '—'} <span className="text-sm">acres</span></p>
          </div>
        </div>

        {/* Demand Chart */}
        {chartData.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8" data-testid="demand-chart">
            <h2 className="font-heading text-lg text-loam font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-sage" /> Crop Demand (kg/week)
            </h2>
            <div className="h-64" style={{ minWidth: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 80, right: 20, top: 5, bottom: 5 }}>
                  <XAxis type="number" tick={{ fontSize: 12, fill: '#2C3E2D80' }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: '#2C3E2D' }} width={80} />
                  <Tooltip
                    contentStyle={{ borderRadius: '8px', border: '1px solid #E8E6E1', fontSize: 12 }}
                    formatter={(value) => [`${value} kg`, 'Weekly Demand']}
                  />
                  <Bar dataKey="kg" radius={[0, 4, 4, 0]}>
                    {chartData.map((_, i) => (
                      <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Top crops table */}
        {demand?.demand?.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-8" data-testid="demand-table">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-sage" />
              <h2 className="font-heading text-lg text-loam font-semibold">Demand Breakdown</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 text-left">
                    <th className="px-6 py-3 text-xs font-mono uppercase text-loam/50">Crop</th>
                    <th className="px-6 py-3 text-xs font-mono uppercase text-loam/50">Demand (kg)</th>
                    <th className="px-6 py-3 text-xs font-mono uppercase text-loam/50">Households</th>
                  </tr>
                </thead>
                <tbody>
                  {demand.demand.map((d, i) => (
                    <tr key={d.crop} className="border-b border-gray-50 hover:bg-bone/50" data-testid={`demand-row-${d.crop.replace(/\s/g, '-')}`}>
                      <td className="px-6 py-3 font-medium text-loam">{d.crop}</td>
                      <td className="px-6 py-3 font-mono text-loam/80">{d.total_kg}</td>
                      <td className="px-6 py-3 font-mono text-loam/60">{d.household_count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link to="/farmer/recommendations" className="bg-white border border-gray-200 rounded-lg p-5 hover:border-sage/40 transition-colors" data-testid="quick-recommendations">
            <Sprout className="w-6 h-6 text-sage mb-2" />
            <h3 className="font-heading text-sm text-loam font-semibold">Crop Recommendations</h3>
            <p className="text-xs text-loam/50 mt-1">Optimal crop mix for your farm</p>
          </Link>
          <Link to="/farmer/harvest" className="bg-white border border-gray-200 rounded-lg p-5 hover:border-terracotta/40 transition-colors" data-testid="quick-harvest">
            <Calendar className="w-6 h-6 text-terracotta mb-2" />
            <h3 className="font-heading text-sm text-loam font-semibold">Harvest Planning</h3>
            <p className="text-xs text-loam/50 mt-1">Planting & harvest windows</p>
          </Link>
          <Link to="/farmer/post-harvest" className="bg-white border border-gray-200 rounded-lg p-5 hover:border-loam/20 transition-colors" data-testid="quick-post-harvest">
            <Package className="w-6 h-6 text-loam/60 mb-2" />
            <h3 className="font-heading text-sm text-loam font-semibold">Post-Harvest Tips</h3>
            <p className="text-xs text-loam/50 mt-1">Storage & preservation</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
