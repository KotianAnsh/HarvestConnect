import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Calendar, Sprout, ArrowRight } from 'lucide-react';

export default function HarvestPlanning() {
  const [timings, setTimings] = useState([]);
  const [season, setSeason] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTimings = async () => {
      try {
        const res = await api.get('/farmer/harvest-timing');
        setTimings(res.data.timings || []);
        setSeason(res.data.season || '');
      } catch { /* ignore */ }
      setLoading(false);
    };
    fetchTimings();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-bone pt-24 flex items-center justify-center"><div className="animate-pulse text-sage">Loading...</div></div>;
  }

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="harvest-planning-page">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-3xl text-loam font-semibold">Harvest Planning</h1>
          <p className="text-loam/60 text-sm mt-1">
            Planting and harvest windows {season && `for ${season} season`}
          </p>
        </div>

        {timings.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <Calendar className="w-10 h-10 text-terracotta mx-auto mb-4" />
            <p className="text-loam/60">Set up your farm profile to see harvest timings.</p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="harvest-timeline">
            {timings.map((timing) => (
              <div key={timing.crop} className="bg-white border border-gray-200 rounded-lg p-6" data-testid={`timing-${timing.crop.replace(/\s/g, '-')}`}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex items-center gap-3 lg:w-40 shrink-0">
                    <div className="w-10 h-10 bg-sage/10 rounded-lg flex items-center justify-center">
                      <Sprout className="w-5 h-5 text-sage" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base text-loam font-semibold">{timing.crop}</h3>
                      <p className="text-xs font-mono text-loam/50">{timing.growth_days} days</p>
                    </div>
                  </div>

                  {/* Timeline visual */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {/* Planting window */}
                      <div className="flex-1 bg-sage/10 border border-sage/20 rounded-lg p-3 text-center">
                        <p className="text-xs font-mono uppercase text-sage/70 mb-1">Plant</p>
                        <p className="text-sm font-semibold text-sage">
                          {formatDate(timing.plant_window_start)} — {formatDate(timing.plant_window_end)}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-loam/30 shrink-0" />
                      {/* Harvest window */}
                      <div className="flex-1 bg-terracotta/10 border border-terracotta/20 rounded-lg p-3 text-center">
                        <p className="text-xs font-mono uppercase text-terracotta/70 mb-1">Harvest</p>
                        <p className="text-sm font-semibold text-terracotta">
                          {formatDate(timing.expected_harvest_start)} — {formatDate(timing.expected_harvest_end)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-loam/50 mt-3 italic">{timing.notes}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
