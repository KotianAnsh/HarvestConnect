import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Leaf, ArrowLeft, Home, Tractor } from 'lucide-react';
import { toast } from 'sonner';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get('role') || 'household';
  const [isLogin, setIsLogin] = useState(false);
  const [role, setRole] = useState(defaultRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let user;
      if (isLogin) {
        user = await login(email, password);
      } else {
        if (!name.trim()) { toast.error('Please enter your name'); setLoading(false); return; }
        user = await register(email, password, name, role);
      }
      toast.success(isLogin ? 'Welcome back!' : 'Account created!');
      if (user.role === 'farmer') {
        navigate(user.profile_completed ? '/farmer/dashboard' : '/farmer/setup');
      } else {
        navigate(user.profile_completed ? '/dashboard' : '/profile-setup');
      }
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Something went wrong');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-bone flex" data-testid="auth-page">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1758523417453-0536e7dc0f58"
          alt="Family cooking"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-loam/90 via-loam/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-12">
          <h2 className="font-heading text-3xl text-white font-semibold mb-3">
            Sustainable Food<br />Starts at Home
          </h2>
          <p className="text-white/70 text-sm max-w-md">
            Plan meals, reduce waste, and help local farmers grow what your community needs.
          </p>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-loam/60 hover:text-sage mb-8 transition-colors" data-testid="auth-back-link">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-heading text-2xl text-loam font-semibold">
                {isLogin ? 'Welcome Back' : 'Join HarvestConnect'}
              </h1>
              <p className="text-sm text-loam/60">{isLogin ? 'Sign in to your account' : 'Create your account to get started'}</p>
            </div>
          </div>

          {/* Role selector (register only) */}
          {!isLogin && (
            <div className="flex gap-3 mb-8" data-testid="role-selector">
              <button
                type="button"
                onClick={() => setRole('household')}
                data-testid="role-household-btn"
                className={`flex-1 flex items-center gap-3 p-4 rounded-2xl border-2 transition-all btn-press ${
                  role === 'household' ? 'border-sage bg-sage/5' : 'border-stone hover:border-sage/30'
                }`}
              >
                <Home className={`w-5 h-5 ${role === 'household' ? 'text-sage' : 'text-loam/40'}`} />
                <div className="text-left">
                  <p className={`text-sm font-semibold ${role === 'household' ? 'text-sage' : 'text-loam/60'}`}>Household</p>
                  <p className="text-xs text-loam/40">Plan meals & save</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setRole('farmer')}
                data-testid="role-farmer-btn"
                className={`flex-1 flex items-center gap-3 p-4 rounded-2xl border-2 transition-all btn-press ${
                  role === 'farmer' ? 'border-terracotta bg-terracotta/5' : 'border-stone hover:border-terracotta/30'
                }`}
              >
                <Tractor className={`w-5 h-5 ${role === 'farmer' ? 'text-terracotta' : 'text-loam/40'}`} />
                <div className="text-left">
                  <p className={`text-sm font-semibold ${role === 'farmer' ? 'text-terracotta' : 'text-loam/60'}`}>Farmer</p>
                  <p className="text-xs text-loam/40">Grow smarter</p>
                </div>
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" data-testid="auth-form">
            {!isLogin && (
              <div>
                <Label className="text-loam/80 text-sm font-medium">Full Name</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 rounded-xl border-stone bg-white h-12"
                  data-testid="auth-name-input"
                />
              </div>
            )}
            <div>
              <Label className="text-loam/80 text-sm font-medium">Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="mt-1.5 rounded-xl border-stone bg-white h-12"
                data-testid="auth-email-input"
              />
            </div>
            <div>
              <Label className="text-loam/80 text-sm font-medium">Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                required
                minLength={6}
                className="mt-1.5 rounded-xl border-stone bg-white h-12"
                data-testid="auth-password-input"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              data-testid="auth-submit-btn"
              className="w-full bg-sage hover:bg-sage-dark text-white rounded-full h-12 font-semibold btn-press shadow-md"
            >
              {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <p className="text-center text-sm text-loam/60 mt-6">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sage font-semibold hover:underline"
              data-testid="auth-toggle-btn"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
