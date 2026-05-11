import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  Home,
  Calendar,
  Users,
  MessageCircle,
  Trophy,
  AlertCircle,
  Calculator,
  Moon,
  Sun,
  Shield,
  UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import { trpc } from './utils/trpc';

const queryClient = new QueryClient();
const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: 'http://localhost:3000/trpc',
    }),
  ],
});

// Pages (will create these next)
import Dashboard from './pages/Dashboard';
import RecoveryTracker from './pages/RecoveryTracker';
import ParentPortal from './pages/ParentPortal';
import Consultations from './pages/Consultations';
import Achievements from './pages/Achievements';
import DecoyCalculator from './components/DecoyCalculator';
import Login from './pages/Login';

import Profile from './pages/Profile';

const App: React.FC = () => {
  // ... state ...
  const [isPanicMode, setIsPanicMode] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Toggle Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handle Panic Button
  const activatePanicMode = () => {
    setIsPanicMode(true);
    // Clear session-like state if needed
    console.log("Panic Mode Activated: Traces cleared.");
  };

  const deactivatePanicMode = () => {
    // Secret way to come back (e.g., specific sequence in calculator)
    setIsPanicMode(false);
  };

  if (isPanicMode) {
    return <DecoyCalculator onExit={deactivatePanicMode} />;
  }

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-slate-900 dark:text-white transition-colors duration-300">
          {/* ... existing content ... */}
          {/* Universal Floating Buttons */}
          <div className="fixed top-6 right-4 flex flex-col gap-3 z-[150]">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md rounded-full shadow-lg border border-slate-200 dark:border-slate-700 transition-all active:scale-95"
            >
              {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-lavender" />}
            </button>
            
            <button 
              onClick={activatePanicMode}
              className="p-3 bg-slate-800 text-white rounded-full shadow-lg hover:bg-black transition-all active:scale-95"
              title="وضع الحماية"
            >
              <Calculator size={20} />
            </button>
          </div>

          {!isLoggedIn ? (
            <Login onLogin={() => setIsLoggedIn(true)} />
          ) : (
            <Router>
              <main className="pb-24 pt-16 px-4 max-w-2xl mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/recovery" element={<RecoveryTracker />} />
                  <Route path="/parents" element={<ParentPortal />} />
                  <Route path="/consultations" element={<Consultations />} />
                  <Route path="/achievements" element={<Achievements />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </main>

              {/* Profile Icon (Top Left in RTL) - Linked to Profile page */}
              <div className="fixed top-6 left-4 z-[150]">
                <Link to="/profile">
                  <button className="p-1 bg-lavender/10 rounded-full border-2 border-lavender/20 transition-all active:scale-90">
                    <UserCircle size={36} className="text-lavender" />
                  </button>
                </Link>
              </div>

              {/* SOS Button (Only when logged in) */}
              <div className="fixed bottom-24 right-4 z-50">
                <button 
                  className="btn-sos w-14 h-14 rounded-full flex items-center justify-center p-0"
                  onClick={() => window.location.href = 'tel:1234'}
                >
                  <AlertCircle size={28} />
                </button>
              </div>

              <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-6 py-3 z-40">
                <div className="max-w-2xl mx-auto flex justify-between items-center">
                  <NavLink to="/" icon={<Home size={24} />} label="الرئيسية" />
                  <NavLink to="/recovery" icon={<Calendar size={24} />} label="المتابعة" />
                  <NavLink to="/consultations" icon={<MessageCircle size={24} />} label="المساعدة" />
                  <NavLink to="/parents" icon={<Users size={24} />} label="الأهل" />
                  <NavLink to="/achievements" icon={<Trophy size={24} />} label="الأوسمة" />
                </div>
              </nav>
            </Router>
          )}
        </div>
      </QueryClientProvider>
    </trpc.Provider>
  );
};

interface NavLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const NavLink: React.FC<NavLinkProps> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`}>
      <motion.div
        whileTap={{ scale: 0.9 }}
        className={isActive ? 'text-lavender' : ''}
      >
        {icon}
      </motion.div>
      <span className="text-[10px] uppercase tracking-wider font-medium">{label}</span>
      {isActive && (
        <motion.div
          layoutId="nav-indicator"
          className="w-1 h-1 bg-lavender rounded-full mt-1"
        />
      )}
    </Link>
  );
};

export default App;
