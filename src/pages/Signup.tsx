import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, UserCheck, Sparkles, Building2 } from 'lucide-react';
import { Button, GlassCard } from '../components/ui/Layout';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student' as 'student' | 'owner'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate signup delay
    setTimeout(() => {
      setLoading(false);
      login({
        name: formData.name,
        email: formData.email,
        role: formData.role
      });
      navigate(formData.role === 'owner' ? '/dashboard/owner' : '/dashboard/user');
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex flex-col justify-center relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-brand-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-brand-secondary/5 rounded-full blur-[150px]" />

      <div className="max-w-md w-full mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4 mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-[10px] font-black uppercase tracking-widest text-brand-primary">
            <Sparkles size={12} />
            Join the Ecosystem
          </div>
          <h1 className="text-4xl font-extrabold font-display tracking-tighter text-slate-900 leading-[0.9]">
            Create <span className="gradient-text">Identity.</span>
          </h1>
          <p className="text-slate-500 font-medium italic">Start your journey with MoveWise verified network.</p>
        </motion.div>

        <GlassCard className="p-10 border-none shadow-2xl bg-white/80 backdrop-blur-xl" hover={false}>
          {/* Role Selector */}
          <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl mb-8">
            <button
              onClick={() => setFormData({ ...formData, role: 'student' })}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2",
                formData.role === 'student' ? "bg-white text-brand-primary shadow-sm" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <UserCheck size={14} />
              Seeker
            </button>
            <button
              onClick={() => setFormData({ ...formData, role: 'owner' })}
              className={cn(
                "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2",
                formData.role === 'owner' ? "bg-white text-brand-primary shadow-sm" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <Building2 size={14} />
              Owner
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="editorial-label ml-1">Full Legal Name</label>
              <div className="relative">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  required
                  placeholder="Johnathan Doe"
                  className="w-full h-14 pl-14 pr-6 bg-slate-50/50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="editorial-label ml-1">Network Email</label>
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  required
                  placeholder="name@institute.com"
                  className="w-full h-14 pl-14 pr-6 bg-slate-50/50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="editorial-label ml-1">Secure Access Key</label>
              <div className="relative">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  required
                  placeholder="Minimum 8 characters"
                  className="w-full h-14 pl-14 pr-6 bg-slate-50/50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                size="lg"
                className="w-full h-14 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-brand-primary/20"
                isLoading={loading}
              >
                Create Account
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100 text-center text-sm font-medium text-slate-400">
            Already have an identity?{' '}
            <Link to="/login" className="text-brand-primary font-bold hover:underline">Sign In</Link>
          </div>
        </GlassCard>

        <p className="mt-8 text-center text-[10px] text-slate-400 font-medium px-4">
          By joining, you agree to our <span className="text-slate-600 font-bold">Trust Framework</span> and <span className="text-slate-600 font-bold">Residency Principles</span>.
        </p>
      </div>
    </div>
  );
}
