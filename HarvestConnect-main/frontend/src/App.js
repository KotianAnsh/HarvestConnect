import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { Navbar } from "@/components/Navbar";
import LandingPage from "@/pages/LandingPage";
import AuthPage from "@/pages/AuthPage";
import ProfileSetup from "@/pages/ProfileSetup";
import HouseholdDashboard from "@/pages/HouseholdDashboard";
import MealPlanView from "@/pages/MealPlanView";
import GroceryList from "@/pages/GroceryList";
import PreservationGuide from "@/pages/PreservationGuide";
import FarmerDashboard from "@/pages/FarmerDashboard";
import FarmerSetup from "@/pages/FarmerSetup";
import CropRecommendations from "@/pages/CropRecommendations";
import HarvestPlanning from "@/pages/HarvestPlanning";
import PostHarvestTips from "@/pages/PostHarvestTips";

function ProtectedRoute({ children, allowedRole }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-bone flex items-center justify-center"><div className="animate-pulse text-sage font-medium">Loading...</div></div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to={user.role === 'farmer' ? '/farmer/dashboard' : '/dashboard'} replace />;
  return children;
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-bone flex items-center justify-center"><div className="animate-pulse text-sage font-medium">Loading...</div></div>;
  if (user) return <Navigate to={user.role === 'farmer' ? '/farmer/dashboard' : '/dashboard'} replace />;
  return children;
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <>
      {user && <Navbar />}
      <Routes>
        <Route path="/" element={<PublicRoute><LandingPage /></PublicRoute>} />
        <Route path="/auth" element={<PublicRoute><AuthPage /></PublicRoute>} />

        {/* Household routes */}
        <Route path="/profile-setup" element={<ProtectedRoute allowedRole="household"><ProfileSetup /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute allowedRole="household"><HouseholdDashboard /></ProtectedRoute>} />
        <Route path="/meal-plan" element={<ProtectedRoute allowedRole="household"><MealPlanView /></ProtectedRoute>} />
        <Route path="/grocery-list" element={<ProtectedRoute allowedRole="household"><GroceryList /></ProtectedRoute>} />
        <Route path="/preservation" element={<ProtectedRoute allowedRole="household"><PreservationGuide /></ProtectedRoute>} />

        {/* Farmer routes */}
        <Route path="/farmer/setup" element={<ProtectedRoute allowedRole="farmer"><FarmerSetup /></ProtectedRoute>} />
        <Route path="/farmer/dashboard" element={<ProtectedRoute allowedRole="farmer"><FarmerDashboard /></ProtectedRoute>} />
        <Route path="/farmer/recommendations" element={<ProtectedRoute allowedRole="farmer"><CropRecommendations /></ProtectedRoute>} />
        <Route path="/farmer/harvest" element={<ProtectedRoute allowedRole="farmer"><HarvestPlanning /></ProtectedRoute>} />
        <Route path="/farmer/post-harvest" element={<ProtectedRoute allowedRole="farmer"><PostHarvestTips /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster position="top-right" richColors />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
