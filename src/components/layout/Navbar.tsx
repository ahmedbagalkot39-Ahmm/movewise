import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, Search, Heart, User, ShieldCheck, Menu, X, Sparkles, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const navItems = [
    { name: 'Discover', path: '/', icon: Home },
    { name: 'Stays', path: '/listings', icon: Search },
    { name: 'Whitelist', path: '/dashboard/user', icon: Heart },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 pointer-events-none">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between pointer-events-auto">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-all duration-500">
            <ShieldCheck size={20} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-extrabold font-display tracking-tighter text-slate-900">
            MoveWise<span className="text-brand-primary">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2 p-1.5 bg-white/60 backdrop-blur-2xl rounded-full border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 group/item",
                location.pathname === item.path 
                  ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                  : "text-slate-500 hover:text-slate-900 hover:bg-white/50"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          {!isAuthenticated ? (
            <>
              <Link 
                to="/login" 
                className="editorial-label text-[9px] hover:text-brand-primary transition-colors uppercase tracking-widest font-black"
              >
                Sign In
              </Link>
              <Link 
                to="/signup"
                className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-brand-primary transition-all duration-300"
              >
                Get Started
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link 
                to="/profile"
                className="flex items-center gap-3 px-4 py-2 bg-white/60 backdrop-blur-xl rounded-full border border-white/40 hover:bg-white hover:shadow-lg transition-all duration-500 group"
              >
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  <User size={16} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 truncate max-w-[100px]">
                  {user?.name.split(' ')[0]}
                </span>
              </Link>
              <button 
                onClick={logout}
                className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-xl flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all shadow-sm border border-white/40"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-10 h-10 rounded-full glass flex items-center justify-center text-slate-900"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-4 right-4 p-6 glass rounded-2xl flex flex-col gap-4 pointer-events-auto"
        >
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-lg font-medium text-slate-700 p-2 rounded-lg hover:bg-white/50"
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
          <div className="h-px bg-slate-200 my-2" />
          
          {!isAuthenticated ? (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-lg font-medium text-slate-700 p-2">
                <User size={20} />
                Sign In
              </Link>
              <Link to="/signup" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-lg font-medium text-brand-primary p-2">
                <Sparkles size={20} />
                Get Started
              </Link>
            </>
          ) : (
            <>
              <Link 
                to="/profile" 
                onClick={() => setIsOpen(false)} 
                className="flex items-center gap-3 text-lg font-medium text-slate-700 p-2"
              >
                <User size={20} />
                Profile
              </Link>
              <button 
                onClick={() => { logout(); setIsOpen(false); }} 
                className="flex items-center gap-3 text-lg font-medium text-red-500 p-2"
              >
                <LogOut size={20} />
                Logout
              </button>
            </>
          )}
        </motion.div>
      )}
    </nav>
  );
}
