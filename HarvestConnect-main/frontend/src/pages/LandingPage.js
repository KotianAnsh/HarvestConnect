import { Link } from 'react-router-dom';
import { Leaf, Sun, TrendingUp, ShieldCheck, ArrowRight, Sprout, Apple, BarChart3 } from 'lucide-react';
import { Button } from '../components/ui/button';

const features = [
  { icon: Apple, title: 'Smart Meal Planning', desc: 'AI-generated 7-day meal plans tailored to your family, budget, and dietary needs.', color: 'bg-sage/10 text-sage' },
  { icon: Sun, title: 'Fridge-Free Living', desc: 'Preservation guidance using traditional methods - sun drying, fermentation, clay pot cooling.', color: 'bg-terracotta/10 text-terracotta' },
  { icon: ShieldCheck, title: 'Zero Waste Kitchen', desc: 'Smart grocery lists with pantry deductions and ingredient reuse across meals.', color: 'bg-loam/10 text-loam' },
  { icon: TrendingUp, title: 'Demand Intelligence', desc: 'Real-time crop demand signals from household consumption data for smarter farming.', color: 'bg-sage/10 text-sage' },
  { icon: Sprout, title: 'Crop Recommendations', desc: 'Data-driven crop mix suggestions based on demand, season, and your land.', color: 'bg-terracotta/10 text-terracotta' },
  { icon: BarChart3, title: 'Harvest Planning', desc: 'Optimal planting and harvest windows aligned with local demand cycles.', color: 'bg-loam/10 text-loam' },
];

const steps = [
  { num: '01', title: 'Set up your profile', desc: 'Tell us about your family, diet, and budget.' },
  { num: '02', title: 'Get your meal plan', desc: 'AI creates a personalized 7-day plan.' },
  { num: '03', title: 'Shop & preserve', desc: 'Smart grocery list with preservation tips.' },
  { num: '04', title: 'Feed the loop', desc: 'Your data helps farmers grow what you need.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bone">
      {/* Nav */}
      <nav className="glass-nav fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-full px-6 py-3 shadow-lg flex items-center justify-between max-w-4xl w-[calc(100%-2rem)]" data-testid="landing-navbar">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span className="font-heading font-semibold text-loam text-lg">HarvestConnect</span>
        </div>
        <Link to="/auth" data-testid="landing-get-started-btn">
          <Button className="bg-sage hover:bg-sage-dark text-white rounded-full px-6 btn-press font-medium">
            Get Started <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1760549255949-767d18981890"
            alt="Fresh produce"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 md:py-0">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-in-up">
              <Sprout className="w-4 h-4 text-terracotta-light" />
              <span className="text-white/90 text-sm font-medium">From Kitchen to Field — A Closed Loop</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white font-semibold leading-tight mb-6 animate-fade-in-up stagger-1">
              Plan Meals.<br />
              <span className="text-terracotta-light">Reduce Waste.</span><br />
              Grow Smarter.
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-lg mb-10 animate-fade-in-up stagger-2 font-body">
              AI-powered meal planning meets demand-driven farming. We help households eat better while giving farmers the signals they need to grow what communities actually consume.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up stagger-3">
              <Link to="/auth?role=household" data-testid="hero-household-btn">
                <Button className="bg-terracotta hover:bg-terracotta-dark text-white rounded-full px-8 py-6 text-base font-semibold btn-press shadow-lg">
                  I'm a Household
                </Button>
              </Link>
              <Link to="/auth?role=farmer" data-testid="hero-farmer-btn">
                <Button variant="outline" className="border-2 border-white/40 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-semibold btn-press">
                  I'm a Farmer
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6" data-testid="how-it-works-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-terracotta font-medium text-sm tracking-wide uppercase">How It Works</span>
            <h2 className="font-heading text-3xl sm:text-4xl text-loam mt-3 font-semibold">From Your Plate to Their Farm</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="bg-white border border-stone rounded-2xl p-8 card-hover opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.15}s`, animationFillMode: 'forwards' }}
              >
                <span className="font-mono text-terracotta text-3xl font-medium">{step.num}</span>
                <h3 className="font-heading text-lg text-loam mt-4 mb-2 font-semibold">{step.title}</h3>
                <p className="text-loam/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-white" data-testid="features-section">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sage font-medium text-sm tracking-wide uppercase">Features</span>
            <h2 className="font-heading text-3xl sm:text-4xl text-loam mt-3 font-semibold">Everything You Need</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div
                key={feat.title}
                className="bg-bone border border-stone/50 rounded-2xl p-8 card-hover opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${feat.color} mb-5`}>
                  <feat.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg text-loam mb-2 font-semibold">{feat.title}</h3>
                <p className="text-loam/60 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6" data-testid="cta-section">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-loam mb-6 font-semibold">
            Ready to Close the Loop?
          </h2>
          <p className="text-loam/60 text-base mb-10 max-w-xl mx-auto">
            Join the movement towards sustainable, waste-free food systems. Whether you cook or grow, your decisions matter.
          </p>
          <Link to="/auth" data-testid="cta-join-btn">
            <Button className="bg-sage hover:bg-sage-dark text-white rounded-full px-10 py-6 text-base font-semibold btn-press shadow-lg">
              Join HarvestConnect <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone py-8 px-6" data-testid="landing-footer">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 text-sage" />
            <span className="text-sm text-loam/60 font-medium">HarvestConnect</span>
          </div>
          <p className="text-xs text-loam/40">AI-Driven Sustainable Food Planning</p>
        </div>
      </footer>
    </div>
  );
}
