import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, Users, CreditCard, ShieldCheck, Plus, 
  Eye, TrendingUp, Star, Filter, ArrowUpRight, 
  MapPin, Clock, CheckCircle2, ChevronRight,
  Activity, Zap, Target, Settings, X, Search,
  ArrowRight,
  TrendingDown,
  MessageSquare
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer
} from 'recharts';
import { Button, GlassCard } from '../components/ui/Layout';
import { PROPERTIES } from '../data/mockData';
import { cn } from '../lib/utils';

const ANALYTICS_DATA = [
  { name: 'Mon', leads: 12, views: 45 },
  { name: 'Tue', leads: 18, views: 52 },
  { name: 'Wed', leads: 15, views: 48 },
  { name: 'Thu', leads: 22, views: 61 },
  { name: 'Fri', leads: 31, views: 78 },
  { name: 'Sat', leads: 28, views: 85 },
  { name: 'Sun', leads: 24, views: 72 },
];

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const stats = [
    { label: 'Total Earnings', value: '₹1.2L', icon: TrendingUp, color: 'text-emerald-500 bg-emerald-500/10', trend: '+12.5%' },
    { label: 'Verified Leads', value: '48', icon: ShieldCheck, color: 'text-brand-primary bg-brand-primary/10', trend: '+18.2%' },
    { label: 'Active Listings', value: '04', icon: Building2, color: 'text-brand-secondary bg-brand-secondary/10', trend: 'Stable' },
    { label: 'Trust Rating', value: '98%', icon: Star, color: 'text-amber-500 bg-amber-500/10', trend: 'Top 1%' },
  ];

  const recentLeads = [
    { 
      user: 'Rohan Malhotra', 
      type: 'Verified Pro', 
      property: 'Serene Stays Luxury', 
      date: '2h ago', 
      status: 'Reviewing', 
      verified: true 
    },
    { 
      user: 'Ananya Gupta', 
      type: 'Verified Student', 
      property: 'Indiranagar Urban PG', 
      date: '5h ago', 
      status: 'Connected', 
      verified: true 
    },
    { 
      user: 'Kevin Dsouza', 
      type: 'Standard User', 
      property: 'Serene Stays Luxury', 
      date: '1d ago', 
      status: 'Pending', 
      verified: false 
    },
  ];

  return (
    <div className="page-container space-y-16 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Premium Header */}
      <header className="flex flex-col md:flex-row md:items-start justify-between gap-10 pt-12">
        <div className="space-y-4 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white editorial-label text-[8px]"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
            Portfolio Live Monitor
          </motion.div>
          <h1 className="title-xl !text-6xl md:!text-8xl">Command<br/>Center<span className="text-brand-primary">.</span></h1>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Architecting trust and occupancy for your high-growth property portfolio. 
            Your current status is <span className="text-emerald-600 font-bold">Optimal</span>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="outline" className="h-16 px-8 border-slate-100 hover:bg-white hover:shadow-2xl transition-all font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl">
            <Settings size={18} className="mr-3" />
            Config
          </Button>
          <Button 
            className="h-16 px-10 font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/30 rounded-2xl"
            onClick={() => navigate('/owner/list-property')}
          >
            <Plus size={20} className="mr-3" />
            List Your Property
          </Button>
        </div>
      </header>

      {/* Stats Bento */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
          >
            <GlassCard className="p-10 border-slate-50 flex flex-col justify-between min-h-[220px] group overflow-hidden relative" hover={true}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:bg-brand-primary/5 transition-colors duration-700" />
              <div className={cn("w-14 h-14 rounded-[2rem] flex items-center justify-center transition-all duration-700 group-hover:scale-110 shadow-2xl", stat.color)}>
                <stat.icon size={26} strokeWidth={1.5} />
              </div>
              <div className="space-y-2 relative z-10">
                <h3 className="text-5xl font-black font-display text-slate-900 tracking-tighter leading-none">{stat.value}</h3>
                <div className="flex items-center justify-between">
                  <p className="editorial-label text-slate-400 text-[9px]">{stat.label}</p>
                  <span className={cn(
                    "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
                    stat.trend.includes('+') ? 'text-emerald-500 bg-emerald-50' : 'text-slate-400 bg-slate-100'
                  )}>
                    {stat.trend}
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Pipeline Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <section className="lg:col-span-8 flex flex-col">
          <GlassCard className="p-12 border-slate-50 bg-white/40 flex-1" hover={false}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-2">
                <h2 className="title-xl !text-4xl text-slate-900">Lead Velocity</h2>
                <p className="editorial-label text-slate-400">Weekly Performance Index</p>
              </div>
              <div className="flex p-1.5 bg-slate-100 rounded-2xl overflow-hidden">
                <button className="px-6 py-2.5 text-[9px] font-black uppercase tracking-widest bg-white shadow-xl rounded-xl text-slate-900">Current Iteration</button>
                <button className="px-6 py-2.5 text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">Historical</button>
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ANALYTICS_DATA}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="#f8fafc" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 800, fill: '#94a3b8', transform: 'translate(0, 10)' }} 
                  />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 40px 60px -15px rgb(0 0 0 / 0.1)', padding: '20px' }}
                    labelStyle={{ fontWeight: 900, color: '#0f172a', marginBottom: '8px', fontSize: '12px' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="leads" 
                    stroke="#6366f1" 
                    strokeWidth={5} 
                    fillOpacity={1} 
                    fill="url(#colorLeads)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </section>

        <section className="lg:col-span-4 flex flex-col">
          <GlassCard className="p-12 bg-slate-900 border-none relative overflow-hidden flex-1 shadow-2xl" hover={false}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-[80px]" />
            <div className="relative z-10 flex items-center justify-between mb-10">
              <h2 className="text-2xl font-bold font-display text-white tracking-tight">Verified Feed</h2>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
            </div>

            <div className="relative z-10 space-y-6">
              {recentLeads.map((lead, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-white/5 rounded-3xl hover:bg-white/10 transition-all cursor-pointer group border border-white/0 hover:border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center font-bold text-slate-500 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500">
                      {lead.user.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-tight group-hover:text-brand-primary transition-colors">{lead.user}</h4>
                      <p className="editorial-label text-[8px] text-slate-500">{lead.property}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={cn(
                      "text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full",
                      lead.status === 'Connected' ? 'bg-emerald-500/20 text-emerald-400' : 
                      lead.status === 'Reviewing' ? 'bg-amber-500/20 text-amber-400' : 'bg-white/5 text-slate-500'
                    )}>
                      {lead.status}
                    </span>
                    <p className="editorial-label text-[7px] text-slate-600 mt-2">{lead.date}</p>
                  </div>
                </div>
              ))}

              <Button variant="ghost" className="w-full h-14 bg-white/5 text-white hover:bg-white/10 text-[10px] font-black uppercase tracking-widest rounded-2xl mt-4">
                Full Connection Hub
              </Button>
            </div>
          </GlassCard>
        </section>
      </div>

      {/* Inventory Hub */}
      <section className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2">
            <h2 className="title-xl !text-4xl text-slate-900">Inventory Ecosystem</h2>
            <p className="editorial-label text-slate-400 tracking-normal">Status, Occupancy, and Listing Audit</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 px-5 py-3 bg-emerald-50 text-emerald-600 rounded-2xl editorial-label">
              <CheckCircle2 size={16} strokeWidth={2.5} />
              Protocol Nominal
            </div>
            <Button variant="outline" className="h-12 border-slate-100 bg-white rounded-2xl editorial-label h-12 px-6 hover:bg-slate-50">
              <Filter size={18} className="mr-3" />
              Categorize
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PROPERTIES.slice(0, 3).map((prop, i) => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-0 border-slate-50 rounded-[2.5rem] overflow-hidden group shadow-xl hover:shadow-3xl transition-all duration-700" hover={false}>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={prop.images[0]} alt={prop.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-6 left-6 flex gap-3">
                    <span className="editorial-label bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-slate-900">
                      {prop.type}
                    </span>
                    <span className="editorial-label bg-emerald-500 text-white px-4 py-1.5 rounded-full shadow-2xl">
                      Live
                    </span>
                  </div>
                </div>
                <div className="p-10 space-y-8 bg-white">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="text-2xl font-bold font-display text-slate-900 group-hover:text-brand-primary transition-colors tracking-tight leading-tight">{prop.name}</h4>
                      <p className="editorial-label italic text-slate-400 tracking-normal flex items-center gap-2">
                        <MapPin size={14} className="text-brand-primary" /> {prop.locality}
                      </p>
                    </div>
                    <div className="text-right">
                       <p className="editorial-label text-slate-400 text-[8px] mb-1">Fill Rate</p>
                       <p className="text-2xl font-black text-slate-900 font-display tracking-tighter">95%</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-5 bg-slate-50 rounded-[1.5rem] flex flex-col gap-2 group/stat">
                      <span className="editorial-label text-slate-400 text-[8px]">Audience (7d)</span>
                      <div className="flex items-center gap-2">
                        <Activity size={16} className="text-emerald-500" />
                        <span className="text-lg font-bold text-slate-900 tracking-tight">1,204</span>
                      </div>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-[1.5rem] flex flex-col gap-2 group/stat">
                      <span className="editorial-label text-slate-400 text-[8px]">Conversions (7d)</span>
                      <div className="flex items-center gap-2">
                        <Target size={16} className="text-brand-primary" />
                        <span className="text-lg font-bold text-slate-900 tracking-tight">42</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                    <button className="editorial-label text-slate-400 hover:text-slate-900 transition-colors">Config</button>
                    <button className="editorial-label text-brand-primary hover:text-brand-secondary transition-colors underline decoration-2 underline-offset-8">Audit Depth</button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
          
          <GlassCard 
            className="p-12 min-h-[450px] border-2 border-dashed border-slate-100 bg-white shadow-sm flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-slate-50 hover:border-brand-primary transition-all rounded-[2.5rem]" 
            hover={false}
            onClick={() => navigate('/owner/list-property')}
          >
            <motion.div 
               whileHover={{ scale: 1.1, rotate: 90 }}
               className="w-24 h-24 bg-slate-900 rounded-[2rem] shadow-2xl flex items-center justify-center text-white transition-all duration-700"
            >
              <Plus size={40} strokeWidth={2.5} />
            </motion.div>
            <h4 className="mt-8 text-2xl font-bold font-display text-slate-900 tracking-tight">Add Property</h4>
            <p className="mt-3 text-sm font-medium text-slate-400 max-w-[200px] leading-relaxed">System-ready to onboard your next high-yield unit.</p>
          </GlassCard>
        </div>
      </section>

      {/* Trust & Analytics Profile */}
      <section>
        <GlassCard className="p-16 border-none bg-slate-900 overflow-hidden relative rounded-[4rem] shadow-3xl" hover={false}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent)] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center relative z-10">
            <div className="md:col-span-12 lg:col-span-5 space-y-10">
              <div className="w-20 h-20 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 shadow-2xl">
                <ShieldCheck size={40} strokeWidth={1.5} />
              </div>
              <div className="space-y-4">
                <h2 className="title-xl !text-5xl md:!text-7xl text-white tracking-tighter leading-[0.9]">
                  Integrity<br/><span className="text-brand-primary">Escalation.</span>
                </h2>
                <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">
                  Your portfolio index is currently in the <span className="text-white">top 1.2%</span> of the network. High-integrity hosts achieve <span className="text-emerald-400 font-bold tracking-tight">4.2x faster conversion</span> cycles.
                </p>
              </div>
              <div className="flex items-center gap-16">
                <div className="space-y-2">
                   <p className="editorial-label text-slate-500 text-[8px]">Network Tier</p>
                   <p className="text-4xl font-black text-white font-display tracking-tighter italic uppercase">Alpha 1</p>
                </div>
                <div className="h-12 w-px bg-white/10" />
                <div className="space-y-2">
                   <p className="editorial-label text-slate-400 text-[8px]">Badge Verified</p>
                   <p className="text-4xl font-black text-brand-primary font-display flex items-center gap-3 uppercase tracking-tighter">Gold <ChevronRight size={32} /></p>
                </div>
              </div>
            </div>

            <div className="md:col-span-12 lg:col-span-7 space-y-8">
              <h3 className="editorial-label text-slate-500 mb-6">User Signal Index</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2].map((i) => (
                  <GlassCard key={i} className="p-8 bg-white/5 border-white/5 rounded-[2.5rem] space-y-6 hover:bg-white/[0.08] hover:border-white/10 transition-all duration-700" hover={false}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-800 grayscale opacity-50" />
                        <div>
                          <h4 className="text-sm font-bold text-white tracking-tight uppercase">User Node {i}</h4>
                          <p className="editorial-label text-[8px] text-slate-500">Verified Protocol</p>
                        </div>
                      </div>
                      <div className="flex text-amber-500 gap-0.5">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} fill="currentColor" strokeWidth={0} />)}
                      </div>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-serif italic font-medium">
                      "The structural layout surpassed common market standard. Communication protocol was near-instant."
                    </p>
                  </GlassCard>
                ))}
              </div>
              <button className="flex items-center gap-3 editorial-label text-white hover:text-brand-primary transition-all group mt-8">
                Global Response Interface <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
