import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Leaf, LogOut, Menu, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useState } from 'react';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const householdLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/meal-plan', label: 'Meal Plan' },
    { to: '/grocery-list', label: 'Grocery List' },
    { to: '/preservation', label: 'Preservation' },
  ];

  const farmerLinks = [
    { to: '/farmer/dashboard', label: 'Dashboard' },
    { to: '/farmer/recommendations', label: 'Crop Guide' },
    { to: '/farmer/harvest', label: 'Harvest Plan' },
  ];

  const links = user?.role === 'farmer' ? farmerLinks : householdLinks;

  if (!user) return null;

  return (
    <nav className="glass-nav fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-full px-6 py-3 shadow-lg flex items-center gap-6 max-w-3xl w-[calc(100%-2rem)]" data-testid="main-navbar">
      <Link to={user?.role === 'farmer' ? '/farmer/dashboard' : '/dashboard'} className="flex items-center gap-2 shrink-0" data-testid="nav-logo">
        <div className="w-8 h-8 bg-sage rounded-full flex items-center justify-center">
          <Leaf className="w-4 h-4 text-white" />
        </div>
        <span className="font-heading font-semibold text-loam hidden sm:block">HarvestConnect</span>
      </Link>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            data-testid={`nav-${link.label.toLowerCase().replace(/\s/g, '-')}`}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              location.pathname === link.to
                ? 'bg-sage text-white'
                : 'text-loam/70 hover:text-loam hover:bg-bone-dark'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-3 shrink-0">
        <span className="text-xs text-loam/60 font-medium">{user?.name}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          data-testid="nav-logout-btn"
          className="rounded-full text-loam/60 hover:text-terracotta hover:bg-terracotta/10"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>

      {/* Mobile toggle */}
      <button
        className="md:hidden ml-auto text-loam"
        onClick={() => setMobileOpen(!mobileOpen)}
        data-testid="nav-mobile-toggle"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl p-4 md:hidden animate-fade-in">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-medium mb-1 ${
                location.pathname === link.to ? 'bg-sage text-white' : 'text-loam hover:bg-bone-dark'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-terracotta hover:bg-terracotta/10 mt-2"
          >
            Sign Out
          </button>
        </div>
      )}
    </nav>
  );
}
