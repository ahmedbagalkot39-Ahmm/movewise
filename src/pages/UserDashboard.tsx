import React from 'react';
import { motion } from 'motion/react';
import { 
  Heart, Calendar, Wallet, CheckCircle2, Clock, 
  ChevronRight, ArrowRight, Settings, Bell, Star, ShieldCheck
} from 'lucide-react';
import { Button, GlassCard } from '../components/ui/Layout';
import { PROPERTIES } from '../data/mockData';
import { cn } from '../lib/utils';

export default function UserDashboard() {
  const stats = [
    { label: 'Saved Stays', value: '12', icon: Heart, color: 'text-red-500 bg-red-50' },
    { label: 'Verified Connections', value: '03', icon: ShieldCheck, color: 'text-brand-primary bg-brand-primary/10' },
    { label: 'Profile Score', value: '98%', icon: Star, color: 'text-emerald-500 bg-emerald-50' },
  ];

  const connections = [
    { name: 'Serene Stays Luxury PG', date: 'Requested Oct 12', status: 'Connected', detail: 'Owner Contact Shared' },
    { name: 'Indiranagar Urban Studio', date: 'Requested Oct 14', status: 'Reviewing', detail: 'In Moderation Queue' },
    { name: 'Heritage Homestay Garden', date: 'Requested Oct 10', status: 'Verified', detail: 'Visit Scheduled' },
  ];

  return (
    <div className="space-y-16">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10">
        <div>
          <h1 className="text-5xl font-extrabold font-display tracking-tighter text-slate-900 mb-2">My Stays.</h1>
          <p className="text-slate-400 text-sm font-medium tracking-tight">Managing your future home search with absolute trust.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="w-10 h-10 p-0 rounded-full">
            <Bell size={18} />
          </Button>
          <Button variant="outline" size="sm" className="w-10 h-10 p-0 rounded-full">
            <Settings size={18} />
          </Button>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
             <img src="https://i.pravatar.cc/150?u=a2" alt="pfp" />
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <GlassCard key={i} className="flex items-center gap-6 p-8 border-transparent hover:border-slate-200">
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", stat.color)}>
              <stat.icon size={28} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Visit Management */}
        <section className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold font-display flex items-center gap-2">
              <ShieldCheck className="text-brand-primary" size={24} />
              Trust Connections
            </h2>
            <Button variant="ghost" size="sm" className="text-xs">How it Works</Button>
          </div>
          <div className="space-y-4">
            {connections.map((conn, i) => (
              <GlassCard key={i} className="p-6 group hover:border-brand-primary/20 cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      conn.status === 'Connected' ? 'bg-emerald-50 text-emerald-500' : 
                      conn.status === 'Reviewing' ? 'bg-amber-50 text-amber-500' : 'bg-brand-primary/10 text-brand-primary'
                    )}>
                      {conn.status === 'Connected' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-brand-primary transition-colors">{conn.name}</h4>
                      <p className="text-xs text-slate-400 font-medium">{conn.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 inline-block",
                      conn.status === 'Connected' ? 'bg-emerald-100 text-emerald-600' : 
                      conn.status === 'Reviewing' ? 'bg-amber-100 text-amber-600' : 'bg-brand-primary/20 text-brand-primary'
                    )}>
                      {conn.status}
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 block uppercase tracking-tighter">{conn.detail}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Saved Items or Recs */}
        <section className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold font-display flex items-center gap-2">
              <Star className="text-brand-secondary" size={24} />
              Intelligent Recommendations
            </h2>
            <Button variant="ghost" size="sm" className="text-xs">Refresh</Button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {PROPERTIES.slice(0, 2).map((prop, i) => (
              <GlassCard key={i} className="p-0 border-none overflow-hidden h-32 flex group shadow-md hover:shadow-xl">
                 <div className="w-40 h-full overflow-hidden">
                    <img src={prop.images[0]} alt={prop.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 </div>
                 <div className="flex-1 p-4 flex flex-col justify-center">
                    <h4 className="font-bold text-slate-900 mb-1">{prop.name}</h4>
                    <p className="text-xs text-slate-400 mb-2">{prop.locality}</p>
                    <div className="flex items-center justify-between mt-auto">
                       <span className="text-sm font-bold text-brand-primary">₹{prop.rent}/mo</span>
                       <div className="p-2 rounded-full bg-slate-50 text-slate-400 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                          <ArrowRight size={14} />
                       </div>
                    </div>
                 </div>
              </GlassCard>
            ))}
            <div className="p-8 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-center space-y-3 opacity-50 hover:opacity-100 transition-opacity">
               <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                  <Heart size={20} />
               </div>
               <p className="text-sm font-medium text-slate-500">Save more stays to improve <br/> intelligent recommendations.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

