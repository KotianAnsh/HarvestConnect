import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Sprout, Droplets, Ruler, TrendingUp, Package } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export default function CropRecommendations() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecs = async () => {
      try {
        const res = await api.get('/farmer/recommendations');
        setData(res.data);
      } catch { /* ignore */ }
      setLoading(false);
    };
    fetchRecs();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-bone pt-24 flex items-center justify-center"><div className="animate-pulse text-sage">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="crop-recommendations-page">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-3xl text-loam font-semibold">Crop Recommendations</h1>
          <p className="text-loam/60 text-sm mt-1">
            Optimal crop mix based on demand data {data?.season && `for ${data.season} season`}
          </p>
        </div>

        {!data?.recommendations?.length ? (
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <Sprout className="w-10 h-10 text-sage mx-auto mb-4" />
            <p className="text-loam/60">Set up your farm profile to get crop recommendations.</p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="recommendations-list">
            {data.recommendations.map((rec, i) => (
              <div key={rec.crop} className="bg-white border border-gray-200 rounded-lg overflow-hidden" data-testid={`rec-${rec.crop.replace(/\s/g, '-')}`}>
                <div className="flex flex-col sm:flex-row">
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-sage/10 rounded-lg flex items-center justify-center">
                        <Sprout className="w-5 h-5 text-sage" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg text-loam font-semibold">{rec.crop}</h3>
                        <Badge className="bg-sage/10 text-sage text-xs">#{i + 1} Recommended</Badge>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs font-mono uppercase text-loam/40">Allocated</p>
                        <p className="text-lg font-mono font-medium text-loam flex items-center gap-1">
                          <Ruler className="w-4 h-4 text-loam/40" /> {rec.allocated_acres} <span className="text-xs text-loam/50">acres</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase text-loam/40">Expected Yield</p>
                        <p className="text-lg font-mono font-medium text-loam">
                          {(rec.expected_yield_kg / 1000).toFixed(1)} <span className="text-xs text-loam/50">tonnes</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase text-loam/40">Growth Days</p>
                        <p className="text-lg font-mono font-medium text-loam">{rec.growth_days}</p>
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase text-loam/40">Water Needs</p>
                        <p className="text-lg font-mono font-medium text-loam capitalize flex items-center gap-1">
                          <Droplets className="w-4 h-4 text-blue-400" /> {rec.water_needs}
                        </p>
                      </div>
                    </div>

                    {rec.demand_kg_weekly > 0 && (
                      <div className="flex items-center gap-2 text-xs text-loam/50 mb-4">
                        <TrendingUp className="w-3.5 h-3.5 text-terracotta" />
                        <span>Weekly demand: <strong className="text-loam">{rec.demand_kg_weekly} kg</strong></span>
                      </div>
                    )}
                  </div>

                  {/* Post-harvest tips sidebar */}
                  <div className="sm:w-72 bg-bone/50 border-t sm:border-t-0 sm:border-l border-gray-100 p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Package className="w-4 h-4 text-loam/50" />
                      <p className="text-xs font-mono uppercase text-loam/50">Post-Harvest Tips</p>
                    </div>
                    <div className="space-y-2">
                      {rec.post_harvest_tips?.map((tip, j) => (
                        <p key={j} className="text-xs text-loam/60 leading-relaxed flex items-start gap-2">
                          <span className="text-sage mt-0.5">&#8226;</span>
                          {tip}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
