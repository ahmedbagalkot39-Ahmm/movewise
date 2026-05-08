import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Listings from './pages/Listings';
import PropertyDetail from './pages/PropertyDetail';
import OwnerDashboard from './pages/OwnerDashboard';
import UserDashboard from './pages/UserDashboard';
import ListProperty from './pages/ListProperty';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';

import { AuthProvider } from './context/AuthContext';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/listings" element={<PageWrapper><Listings /></PageWrapper>} />
        <Route path="/property/:id" element={<PageWrapper><PropertyDetail /></PageWrapper>} />
        <Route path="/dashboard/owner" element={<PageWrapper><OwnerDashboard /></PageWrapper>} />
        <Route path="/owner/list-property" element={<PageWrapper><ListProperty /></PageWrapper>} />
        <Route path="/dashboard/user" element={<PageWrapper><UserDashboard /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><Signup /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="pt-24 min-h-screen"
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="bg-[#f8fafc] min-h-screen font-sans selection:bg-brand-primary selection:text-white">
          <Navbar />
          <main className="pb-12">
            <AnimatedRoutes />
          </main>
          
          <footer className="py-24 border-t border-slate-100 bg-white">
            <div className="page-container">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24">
                <div className="md:col-span-5 space-y-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold">M</div>
                    <span className="text-xl font-extrabold font-display tracking-tighter">MoveWise.</span>
                  </div>
                  <p className="text-slate-400 font-medium leading-relaxed max-w-sm">
                    The trust-first protocol for modern city living. We modernize how professionals and students find verified stays through locality intelligence.
                  </p>
                  <div className="flex gap-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-brand-primary hover:border-brand-primary cursor-pointer transition-all duration-300" />
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2 space-y-8">
                  <h4 className="editorial-label text-[9px]">Platform</h4>
                  <ul className="space-y-4 text-sm font-semibold text-slate-500">
                    <li className="hover:text-brand-primary cursor-pointer transition-colors">How it Works</li>
                    <li className="hover:text-brand-primary cursor-pointer transition-colors">Trust Verification</li>
                    <li className="hover:text-brand-primary transition-colors">
                      <Link to="/owner/list-property">List a Property</Link>
                    </li>
                    <li className="hover:text-brand-primary cursor-pointer transition-colors">Safety Guide</li>
                  </ul>
                </div>

                <div className="md:col-span-2 space-y-8">
                  <h4 className="editorial-label text-[9px]">Connect</h4>
                  <ul className="space-y-4 text-sm font-semibold text-slate-500">
                    <li className="hover:text-brand-primary cursor-pointer transition-colors">About Us</li>
                    <li className="hover:text-brand-primary cursor-pointer transition-colors">Help Centre</li>
                    <li className="hover:text-brand-primary cursor-pointer transition-colors">Contact Press</li>
                    <li className="hover:text-brand-primary cursor-pointer transition-colors">Careers</li>
                  </ul>
                </div>

                <div className="md:col-span-3 space-y-8">
                  <h4 className="editorial-label text-[9px]">Trust Indicators</h4>
                  <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 space-y-3">
                    <div className="flex items-center gap-2 mb-2">
                      <ShieldCheck size={16} className="text-emerald-500" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Active Vigilance</span>
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase tracking-tighter">
                      Zero tolerance for broker spam. Every enquiry is manually bridging for absolute safety.
                    </p>
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-100 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">© 2024 MoveWise Protocol. Built for Trust.</p>
                <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <span className="hover:text-slate-900 cursor-pointer transition-colors">Privacy</span>
                  <span className="hover:text-slate-900 cursor-pointer transition-colors">Terms</span>
                  <span className="hover:text-slate-900 cursor-pointer transition-colors">Cookies</span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}
