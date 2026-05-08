import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button, GlassCard } from '../components/ui/Layout';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      setLoading(false);
      login({
        name: 'John Doe',
        email: formData.email,
        role: 'student'
      });
      navigate('/dashboard/user');
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex flex-col justify-center relative overflow-hidden">
      {/* Animated Background Accents */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="max-w-md w-full mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4 mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <ShieldCheck size={12} className="text-brand-primary" />
            Secure Entry Protocol
          </div>
          <h1 className="text-4xl font-extrabold font-display tracking-tighter text-slate-900">
            Welcome <span className="gradient-text">Back.</span>
          </h1>
          <p className="text-slate-500 font-medium">Access your trusted residency dashboard.</p>
        </motion.div>

        <GlassCard className="p-10 border-none shadow-2xl bg-white/80 backdrop-blur-xl" hover={false}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="editorial-label ml-1">Email Intelligence</label>
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  placeholder="name@university.com"
                  className="w-full h-14 pl-14 pr-6 bg-slate-50/50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="editorial-label">Access Key</label>
                <button type="button" className="text-[10px] font-black uppercase tracking-widest text-brand-primary hover:text-indigo-700">Lost Key?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full h-14 pl-14 pr-6 bg-slate-50/50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-14 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-brand-primary/20"
              isLoading={loading}
            >
              Initialize Session
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm font-medium text-slate-400">
              New to the ecosystem?{' '}
              <Link to="/signup" className="text-brand-primary font-bold hover:underline">Create Identity</Link>
            </p>
          </div>
        </GlassCard>

        <div className="mt-8 text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">
            Node: BGR-South-1 • Verified Auth
          </p>
        </div>
      </div>
    </div>
  );
}
