import React from 'react';
import { motion } from 'motion/react';
import { 
  User, Mail, ShieldCheck, MapPin, 
  Settings, Bell, CreditCard, LogOut,
  Camera, CheckCircle2, ChevronRight,
  Globe, Smartphone, Lock, Star
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button, GlassCard } from '../components/ui/Layout';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { title: 'Identity Verification', icon: ShieldCheck, description: 'Manage your trust credentials', badge: 'Verified', color: 'text-emerald-500' },
    { title: 'Discovery Preferences', icon: MapPin, description: 'Set your target locality radius', color: 'text-brand-primary' },
    { title: 'Security & Privacy', icon: Lock, description: 'Update keys and access protocols', color: 'text-amber-500' },
    { title: 'Notification Settings', icon: Bell, description: 'Configure real-time alerts', color: 'text-blue-500' },
  ];

  return (
    <div className="page-container py-16 max-w-5xl mx-auto">
      <header className="flex flex-col md:flex-row items-center gap-10 mb-16">
        <div className="relative group">
          <div className="w-32 h-32 rounded-[3.5rem] bg-slate-900 flex items-center justify-center text-white text-4xl font-bold shadow-2xl relative overflow-hidden">
            {user?.name.charAt(0) || 'U'}
            <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <button className="absolute -bottom-2 -right-2 w-10 h-10 rounded-2xl bg-white shadow-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-brand-primary transition-all">
            <Camera size={18} />
          </button>
        </div>

        <div className="text-center md:text-left space-y-4 flex-1">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <h1 className="text-4xl font-extrabold font-display tracking-tighter text-slate-900">{user?.name}</h1>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full text-emerald-500 editoral-label text-[10px]">
              <CheckCircle2 size={12} />
              Trust Verified
            </div>
          </div>
          <p className="text-slate-400 font-medium">Verified {user?.role === 'owner' ? 'Property Authority' : 'Residency Seeker'} • Member since May 2024</p>
          
          <div className="flex flex-wrap gap-3 pt-2 justify-center md:justify-start">
             <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl">
               <Mail size={14} className="text-slate-400" />
               <span className="text-xs font-bold text-slate-600 tracking-tight">{user?.email}</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl">
               <Smartphone size={14} className="text-slate-400" />
               <span className="text-xs font-bold text-slate-600 tracking-tight">+91 ••••• ••432</span>
             </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section className="space-y-6">
            <h3 className="editorial-label text-[10px] ml-1">Account Operations</h3>
            <div className="grid grid-cols-1 gap-4">
              {menuItems.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <GlassCard className="p-6 flex items-center justify-between group cursor-pointer hover:border-brand-primary/30" hover={false}>
                    <div className="flex items-center gap-5">
                      <div className={cn("w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center transition-colors group-hover:bg-brand-primary group-hover:text-white", item.color)}>
                        <item.icon size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 tracking-tight">{item.title}</h4>
                        <p className="text-[11px] font-medium text-slate-400">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {item.badge && (
                        <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-[9px] font-black uppercase tracking-widest">{item.badge}</span>
                      )}
                      <ChevronRight size={18} className="text-slate-200 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="editorial-label text-[10px] ml-1">Connected Identities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassCard className="p-6 bg-slate-50 border-none space-y-4" hover={false}>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white">
                     <Globe size={18} />
                   </div>
                   <div className="flex-1">
                     <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-900">University Portal</h5>
                     <p className="text-[11px] font-medium text-slate-400">Authenticated via SSO</p>
                   </div>
                   <CheckCircle2 size={16} className="text-emerald-500" />
                 </div>
              </GlassCard>
              <GlassCard className="p-6 bg-slate-50 border-none space-y-4" hover={false}>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                     <Lock size={18} />
                   </div>
                   <div className="flex-1">
                     <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Government ID</h5>
                     <p className="text-[11px] font-medium text-slate-400">E-KYC Verified</p>
                   </div>
                   <CheckCircle2 size={16} className="text-emerald-500" />
                 </div>
              </GlassCard>
            </div>
          </section>
        </div>

        <div className="space-y-8">
           <GlassCard className="p-8 bg-slate-900 text-white border-none space-y-6 overflow-hidden relative" hover={false}>
              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest">
                  <Star size={12} className="text-amber-400" />
                  Elite Status
                </div>
                <h4 className="text-2xl font-bold font-display tracking-tight">Trust Integrity Score</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Global percentile</span>
                    <span className="text-2xl font-black italic">99.2%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '99%' }}
                      transition={{ duration: 2, ease: "easeOut" }}
                      className="h-full bg-linear-to-r from-brand-primary to-emerald-400"
                    />
                  </div>
                </div>
                <p className="text-[11px] font-medium text-slate-400 leading-relaxed italic">
                  "Your behavior in the ecosystem is recognized as exemplary."
                </p>
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-primary/20 rounded-full blur-[80px]" />
           </GlassCard>

           <div className="space-y-3">
             <Button 
                variant="outline" 
                className="w-full h-14 border-slate-100 text-slate-600 hover:text-red-500 hover:bg-red-50 transition-all rounded-2xl flex items-center justify-center gap-3 font-bold text-xs"
                onClick={handleLogout}
              >
               <LogOut size={16} />
               Sign Out Interaction
             </Button>
             <p className="text-center text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">
               Session ID: MW-8294-ZX
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}
