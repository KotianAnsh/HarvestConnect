import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Package, Sprout } from 'lucide-react';

export default function PostHarvestTips() {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const res = await api.get('/farmer/post-harvest');
        setTips(res.data.post_harvest_tips || []);
      } catch { /* ignore */ }
      setLoading(false);
    };
    fetchTips();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-bone pt-24 flex items-center justify-center"><div className="animate-pulse text-sage">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="post-harvest-page">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-3xl text-loam font-semibold">Post-Harvest Preservation</h1>
          <p className="text-loam/60 text-sm mt-1">Storage and preservation guidance for your crops</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="post-harvest-grid">
          {tips.map((item) => (
            <div key={item.crop} className="bg-white border border-gray-200 rounded-lg p-5" data-testid={`post-harvest-${item.crop.replace(/\s/g, '-')}`}>
              <div className="flex items-center gap-2 mb-4">
                <Sprout className="w-5 h-5 text-sage" />
                <h3 className="font-heading text-base text-loam font-semibold">{item.crop}</h3>
              </div>
              <div className="space-y-2">
                {item.tips?.map((tip, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-loam/60 leading-relaxed">
                    <Package className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
