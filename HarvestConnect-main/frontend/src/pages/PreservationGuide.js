import { useState, useEffect } from 'react';
import api from '../lib/api';
import { Shield, AlertTriangle, Clock, Droplets, Sun, Leaf } from 'lucide-react';
import { Badge } from '../components/ui/badge';

const RISK_STYLES = {
  'very high': { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-100 text-red-700' },
  'high': { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-700' },
  'medium': { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', badge: 'bg-yellow-100 text-yellow-700' },
  'low': { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-700' },
  'very low': { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', badge: 'bg-green-100 text-green-700' },
};

const TECHNIQUE_ICONS = {
  'sun': Sun, 'dry': Sun, 'dehydr': Sun,
  'evaporat': Droplets, 'clay': Droplets, 'cool': Droplets, 'wet': Droplets,
  'airtight': Shield, 'sealed': Shield, 'container': Shield, 'jar': Shield,
};

function getTechniqueIcon(technique) {
  const lower = technique.toLowerCase();
  for (const [key, Icon] of Object.entries(TECHNIQUE_ICONS)) {
    if (lower.includes(key)) return Icon;
  }
  return Leaf;
}

export default function PreservationGuide() {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchTips = async () => {
      try {
        const res = await api.get('/preservation/current');
        setTips(res.data.preservation_tips || []);
      } catch { /* no data */ }
      setLoading(false);
    };
    fetchTips();
  }, []);

  const filtered = filter === 'all' ? tips : tips.filter(t => t.spoilage_risk === filter);

  if (loading) {
    return <div className="min-h-screen bg-bone pt-24 flex items-center justify-center"><div className="animate-pulse text-sage">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="preservation-page">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-3xl text-loam font-semibold">Preservation Guide</h1>
          <p className="text-loam/60 text-sm mt-1">Fridge-free storage methods for your ingredients</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8" data-testid="risk-filters">
          {['all', 'very high', 'high', 'medium', 'low', 'very low'].map(risk => (
            <button
              key={risk}
              onClick={() => setFilter(risk)}
              data-testid={`filter-${risk.replace(' ', '-')}`}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all btn-press capitalize ${
                filter === risk ? 'bg-loam text-white' : 'bg-white border border-stone text-loam/60 hover:border-loam/30'
              }`}
            >
              {risk === 'all' ? 'All' : risk} {risk !== 'all' && 'Risk'}
            </button>
          ))}
        </div>

        {tips.length === 0 ? (
          <div className="bg-white border border-stone rounded-2xl p-12 text-center">
            <p className="text-loam/60">No preservation data yet. Generate a meal plan first.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="preservation-grid">
            {filtered.map((tip) => {
              const styles = RISK_STYLES[tip.spoilage_risk] || RISK_STYLES['medium'];
              return (
                <div
                  key={tip.ingredient}
                  className={`bg-white border border-stone rounded-2xl overflow-hidden card-hover`}
                  data-testid={`preservation-${tip.ingredient.replace(/\s/g, '-')}`}
                >
                  <div className="px-6 py-4 border-b border-stone/30 flex items-center justify-between">
                    <h3 className="font-heading text-lg text-loam font-semibold capitalize">{tip.ingredient}</h3>
                    <Badge className={styles.badge + ' text-xs'}>{tip.spoilage_risk} risk</Badge>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-xs text-loam/60">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Shelf life: <strong>{tip.shelf_life_days} days</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-loam/60">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span className="capitalize">{tip.spoilage_risk} spoilage</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {tip.methods?.map((method, i) => {
                        const Icon = getTechniqueIcon(method.technique);
                        return (
                          <div key={i} className={`${styles.bg} border ${styles.border} rounded-xl p-4`}>
                            <div className="flex items-center gap-2 mb-1.5">
                              <Icon className={`w-4 h-4 ${styles.text}`} />
                              <span className={`text-sm font-semibold ${styles.text}`}>{method.technique}</span>
                              <span className="text-xs bg-white/60 px-2 py-0.5 rounded-full ml-auto text-loam/50">+{method.extended_life}</span>
                            </div>
                            <p className="text-xs text-loam/60 leading-relaxed">{method.description}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
