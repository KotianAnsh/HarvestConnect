import { useState, useEffect } from 'react';
import api from '../lib/api';
import { ShoppingCart, Check, Package } from 'lucide-react';
import { Badge } from '../components/ui/badge';

export default function GroceryList() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checked, setChecked] = useState(new Set());

  useEffect(() => {
    const fetchGrocery = async () => {
      try {
        const res = await api.get('/grocery-list/current');
        setData(res.data);
      } catch { /* no data */ }
      setLoading(false);
    };
    fetchGrocery();
  }, []);

  const toggleItem = (name) => {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  if (loading) {
    return <div className="min-h-screen bg-bone pt-24 flex items-center justify-center"><div className="animate-pulse text-sage">Loading...</div></div>;
  }

  const toBuy = data?.grocery_list?.filter(g => !g.in_pantry) || [];
  const inPantry = data?.grocery_list?.filter(g => g.in_pantry) || [];

  return (
    <div className="min-h-screen bg-bone pt-24 pb-12 px-6" data-testid="grocery-list-page">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading text-3xl text-loam font-semibold">Grocery List</h1>
            <p className="text-loam/60 text-sm mt-1">Smart shopping based on your meal plan</p>
          </div>
          <div className="bg-white border border-stone rounded-2xl px-5 py-3 text-center" data-testid="grocery-cost">
            <p className="text-xs text-loam/50">Est. Cost</p>
            <p className="text-xl font-heading font-semibold text-sage">${data?.total_cost || '—'}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white border border-stone rounded-2xl p-4 text-center" data-testid="stat-total">
            <p className="text-2xl font-heading font-semibold text-loam">{data?.grocery_list?.length || 0}</p>
            <p className="text-xs text-loam/50">Total Items</p>
          </div>
          <div className="bg-white border border-stone rounded-2xl p-4 text-center" data-testid="stat-to-buy">
            <p className="text-2xl font-heading font-semibold text-terracotta">{data?.items_to_buy || 0}</p>
            <p className="text-xs text-loam/50">To Buy</p>
          </div>
          <div className="bg-white border border-stone rounded-2xl p-4 text-center" data-testid="stat-in-pantry">
            <p className="text-2xl font-heading font-semibold text-sage">{data?.items_in_pantry || 0}</p>
            <p className="text-xs text-loam/50">In Pantry</p>
          </div>
        </div>

        {/* Items to buy */}
        <div className="bg-white border border-stone rounded-2xl overflow-hidden mb-6" data-testid="grocery-to-buy">
          <div className="px-6 py-4 border-b border-stone/50 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-terracotta" />
            <h2 className="font-heading text-lg text-loam font-semibold">Items to Buy</h2>
            <Badge className="bg-terracotta/10 text-terracotta ml-auto">{toBuy.length}</Badge>
          </div>
          <div className="divide-y divide-stone/30">
            {toBuy.map((item) => (
              <button
                key={item.name}
                onClick={() => toggleItem(item.name)}
                className="w-full flex items-center gap-4 px-6 py-3.5 hover:bg-bone/50 transition-colors text-left"
                data-testid={`grocery-item-${item.name.replace(/\s/g, '-')}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                  checked.has(item.name) ? 'bg-sage border-sage' : 'border-stone'
                }`}>
                  {checked.has(item.name) && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className={`flex-1 text-sm font-medium capitalize ${checked.has(item.name) ? 'line-through text-loam/40' : 'text-loam'}`}>
                  {item.name}
                </span>
                <span className="text-sm text-loam/50 font-mono">
                  {item.quantity} {item.unit}
                </span>
              </button>
            ))}
            {toBuy.length === 0 && (
              <p className="px-6 py-8 text-center text-loam/40 text-sm">No items to buy. Generate a meal plan first.</p>
            )}
          </div>
        </div>

        {/* In pantry */}
        {inPantry.length > 0 && (
          <div className="bg-sage/5 border border-sage/20 rounded-2xl overflow-hidden" data-testid="grocery-in-pantry">
            <div className="px-6 py-4 border-b border-sage/10 flex items-center gap-2">
              <Package className="w-5 h-5 text-sage" />
              <h2 className="font-heading text-lg text-loam font-semibold">Already in Pantry</h2>
              <Badge className="bg-sage/10 text-sage ml-auto">{inPantry.length}</Badge>
            </div>
            <div className="divide-y divide-sage/10">
              {inPantry.map((item) => (
                <div key={item.name} className="flex items-center gap-4 px-6 py-3 text-loam/50" data-testid={`pantry-item-${item.name.replace(/\s/g, '-')}`}>
                  <Check className="w-4 h-4 text-sage shrink-0" />
                  <span className="flex-1 text-sm capitalize">{item.name}</span>
                  <span className="text-xs font-mono">{item.quantity} {item.unit}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
