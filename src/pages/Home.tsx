import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, MapPin, Building2, Users, Home as HomeIcon, Coffee, 
  ShieldCheck, Search, Zap, Star, CheckCircle2, Heart, Navigation,
  Sparkles, LocateFixed, Radar
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button, GlassCard } from '../components/ui/Layout';
import { LOCALITIES, PROPERTIES } from '../data/mockData';
import LocationSearch from '../components/LocationSearch';
import { useGeolocation } from '../hooks/useGeolocation';
import { calculateDistance } from '../lib/distance';

export default function Home() {
  const navigate = useNavigate();
  const { request, loading, permissionStatus } = useGeolocation();
  const [showPermissionModal, setShowPermissionModal] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setShowPermissionModal(true);
  };

  const handleAllowLocation = () => {
    request((coords) => {
      setShowPermissionModal(false);
      navigate('/listings', { 
        state: { 
          targetLocation: coords,
          activeCategory: selectedCategory === 'All' ? 'All' : selectedCategory 
        } 
      });
    });
  };

  const handleNotNow = () => {
    setShowPermissionModal(false);
    navigate('/listings', { 
      state: { 
        activeCategory: selectedCategory === 'All' ? 'All' : selectedCategory 
      } 
    });
  };

  const categories = [
    { title: 'PGs', subtitle: 'Balanced living for students & professionals', icon: Building2, color: 'from-blue-500 to-indigo-600' },
    { title: 'Rooms', subtitle: 'Affordable private stays', icon: HomeIcon, color: 'from-purple-500 to-pink-600' },
    { title: 'Hostels', subtitle: 'Budget-friendly social living', icon: Users, color: 'from-orange-400 to-red-500' },
    { title: 'Homestays', subtitle: 'Comfortable family atmosphere', icon: Coffee, color: 'from-emerald-400 to-teal-500' },
  ];

  const trustFeatures = [
    { title: 'Verified Reviews', description: 'Real feedback from residents who actually lived there.', icon: Star },
    { title: 'Landlord Privacy', description: 'Contact owners securely without revealing private info.', icon: ShieldCheck },
    { title: 'Verified Visits', description: 'Physical property checks by our trust ambassadors.', icon: MapPin },
    { title: 'Anti-Spam', description: 'Zero broker tolerance. Direct interaction only.', icon: Zap },
  ];

  return (
    <div className="page-container space-y-40">
      {/* Hero Section - Editorial Grid */}
      <section className="relative min-h-[90vh] grid grid-cols-1 md:grid-cols-12 gap-16 items-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[140px] -z-10" />
        
        <div className="md:col-span-8 space-y-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full trust-badge editorial-label"
          >
            <ShieldCheck size={14} />
            Privacy-First Verification Active
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="title-xl"
          >
            Find <span className="gradient-text">Trusted</span> Stays<br/>Near Your Work.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 max-w-xl leading-relaxed font-medium"
          >
            Discover verified PGs, rooms, and homestays with locality intelligence. No brokers, no fake listings, only absolute safety.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-6 pt-4"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200" />
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-white bg-brand-primary flex items-center justify-center text-[10px] text-white font-black shadow-lg">
                +12k
              </div>
            </div>
            <span className="text-xs font-medium text-slate-400 max-w-[180px]">
              Trust verified by professionals in Bangalore & Mumbai
            </span>
          </motion.div>
        </div>

        <motion.aside 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-4"
        >
          <GlassCard className="p-10 border-slate-200 shadow-2xl space-y-10" hover={false}>
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="editorial-label ml-1">Target Location</label>
                <LocationSearch 
                  placeholder="HSR Layout, Bangalore"
                  onSelect={(loc) => navigate('/listings', { state: { targetLocation: loc } })} 
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="editorial-label ml-1">Commute (Max)</label>
                  <select className="w-full p-5 bg-slate-50/50 border border-slate-100 rounded-3xl text-sm font-bold outline-none appearance-none cursor-pointer">
                    <option>2.5 KM</option>
                    <option>5.0 KM</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="editorial-label ml-1">Budget</label>
                  <select className="w-full p-5 bg-slate-50/50 border border-slate-100 rounded-3xl text-sm font-bold outline-none appearance-none cursor-pointer">
                    <option>₹15k - ₹25k</option>
                  </select>
                </div>
              </div>

              <Button size="lg" className="w-full h-16 text-xs font-black uppercase tracking-[0.2em] shadow-brand-primary/40" onClick={() => navigate('/listings')}>
                Search Verified Stays
              </Button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                <CheckCircle2 size={14} className="text-emerald-500" />
                No Landlord Details Shared Publicly
              </div>
            </div>
          </GlassCard>
        </motion.aside>
      </section>

      {/* Categories - Premium Startup Aesthetic */}
      <section className="px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-500">
                <Sparkles size={12} className="text-brand-primary" />
                Discovery Engine v2.0
              </div>
              <h2 className="text-5xl font-extrabold font-display tracking-tighter text-slate-900 leading-[0.9]">Choose Your <span className="gradient-text">Vibe.</span></h2>
              <p className="text-slate-500 font-medium max-w-md">Whatever your budget or lifestyle, we've curated the perfect trusted spot for your next move.</p>
            </div>
            <div className="hidden md:block h-px flex-1 bg-linear-to-r from-slate-200 to-transparent mx-12 mb-4" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: 'PGs', 
                subtitle: 'Balanced living for students & professionals', 
                icon: Building2, 
                gradient: 'from-indigo-500/10 via-brand-primary/5 to-transparent',
                accent: 'bg-brand-primary',
                glow: 'group-hover:shadow-brand-primary/30',
                type: 'PG'
              },
              { 
                title: 'Rooms', 
                subtitle: 'Affordable private stays', 
                icon: HomeIcon, 
                gradient: 'from-purple-500/10 via-brand-secondary/5 to-transparent',
                accent: 'bg-brand-secondary',
                glow: 'group-hover:shadow-brand-secondary/30',
                type: 'Room'
              },
              { 
                title: 'Hostels', 
                subtitle: 'Budget-friendly social stays', 
                icon: Users, 
                gradient: 'from-emerald-500/10 via-emerald-400/5 to-transparent',
                accent: 'bg-emerald-500',
                glow: 'group-hover:shadow-emerald-500/30',
                type: 'Hostel'
              },
              { 
                title: 'Homestays', 
                subtitle: 'Comfortable family atmosphere', 
                icon: Coffee, 
                gradient: 'from-orange-500/10 via-orange-400/5 to-transparent',
                accent: 'bg-orange-500',
                glow: 'group-hover:shadow-orange-500/30',
                type: 'Homestay'
              },
            ].map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => handleCategoryClick(cat.type)}
                className="cursor-pointer group relative"
              >
                {/* Glow Effect Layer */}
                <div className={cn(
                  "absolute -inset-0.5 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl -z-10",
                  cat.glow
                )} />
                
                <GlassCard className={cn(
                  "h-80 flex flex-col justify-between p-10 border-white/20 rounded-[2.5rem] bg-linear-to-br transition-all duration-500 overflow-hidden relative",
                  cat.gradient
                )} hover={false}>
                  {/* Decorative background circle */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />

                  <div className="relative z-10">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-8 shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                      cat.accent
                    )}>
                      <cat.icon size={32} strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-3xl font-extrabold font-display text-slate-900 mb-3 tracking-tighter">{cat.title}</h3>
                    <p className="text-sm font-medium text-slate-500 leading-relaxed max-w-[200px]">{cat.subtitle}</p>
                  </div>

                  <div className="relative z-10 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 opacity-40 group-hover:opacity-100 transition-all">
                    Explore Now
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Location Permission Modal */}
        <AnimatePresence>
          {showPermissionModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
              >
                <GlassCard className="max-w-lg w-full p-12 bg-white/95 border-none shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] space-y-8" hover={false}>
                  <div className="w-20 h-20 rounded-[2rem] bg-brand-primary/10 flex items-center justify-center text-brand-primary mx-auto mb-2">
                    <Radar size={40} className="animate-pulse" />
                  </div>
                  
                  <div className="text-center space-y-4">
                    <h3 className="text-3xl font-bold font-display tracking-tight text-slate-900">Nearby Intelligence</h3>
                    <p className="text-slate-500 leading-relaxed">
                      MoveWise uses your location to discover trusted stays within a smart <span className="font-bold text-slate-900">2km - 5km</span> radius of your current position.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button 
                      size="lg" 
                      className="h-16 text-xs font-black uppercase tracking-widest relative overflow-hidden" 
                      onClick={handleAllowLocation}
                      isLoading={loading}
                    >
                      {loading ? 'Locating Stays...' : 'Allow Location'}
                    </Button>
                    <button 
                      className="h-14 font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
                      onClick={handleNotNow}
                    >
                      Not Now, Show All
                    </button>
                  </div>

                  <p className="text-[9px] text-center text-slate-400 font-bold uppercase tracking-widest">
                    Privacy Secured • Zero Data Storage
                  </p>
                </GlassCard>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>

      {/* Smart Search UI - Editorial Bento */}
      <section className="px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <GlassCard className="md:col-span-8 p-12 bg-white/40 border-white/40 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
            <h2 className="text-4xl font-extrabold font-display tracking-tighter mb-10">Locality Intelligence</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Target Hub</label>
                <LocationSearch 
                  placeholder="Workplace or College"
                  icon={<Building2 size={20} />}
                  onSelect={(loc) => navigate('/listings', { state: { targetLocation: loc } })} 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Commute Velocity</label>
                <div className="flex items-center gap-4 p-5 bg-white/60 border border-slate-100 rounded-2xl shadow-sm">
                  <Navigation size={22} className="text-emerald-500" />
                  <select className="bg-transparent border-none outline-none text-slate-800 font-bold w-full appearance-none">
                    <option>Under 15 mins</option>
                    <option>Under 30 mins</option>
                  </select>
                </div>
              </div>
            </div>
            <Button size="lg" className="mt-10 px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest" onClick={() => navigate('/listings')}>
              Analyze Neighbourhoods
            </Button>
          </GlassCard>

          <GlassCard className="md:col-span-4 bg-slate-900 border-none p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-brand-primary">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white font-display">100% Direct</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Zero brokers. Zero spam. We verify every inquiry to ensure a pure landlord-tenant interaction.
              </p>
            </div>
            <div className="pt-8 border-t border-white/10">
              <div className="flex items-center justify-between text-[10px] font-black uppercase text-white/40 tracking-widest mb-2">
                <span>Verification engine</span>
                <span className="text-brand-primary">Active</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[88%] bg-brand-primary" />
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Locality Cards */}
      <section className="px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-slate-900 mb-2">Popular Neighborhoods</h2>
            <p className="text-slate-500">Hand-picked localities with the best living standards.</p>
          </div>
          <Button variant="outline">View All Cities</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LOCALITIES.map((loc) => (
            <motion.div key={loc.id} whileHover={{ y: -5 }}>
              <GlassCard className="p-0 border-none relative h-[400px] group overflow-hidden">
                <img src={loc.image} alt={loc.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-slate-900/20 to-transparent p-8 flex flex-col justify-end">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 rounded-full glass-dark text-[10px] font-bold text-white uppercase tracking-widest border-white/20">
                          {loc.commuteEstimate} commute
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-white font-display mb-2">{loc.name}</h3>
                      <div className="flex gap-4 mb-4">
                        <div className="flex items-center gap-1">
                          <CheckCircle2 size={16} className="text-emerald-400" />
                          <span className="text-white/80 text-sm font-medium">Safety: {loc.safetyScore}/100</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ShieldCheck size={16} className="text-brand-primary" />
                          <span className="text-white/80 text-sm font-medium">Trust: {loc.trustScore}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-xs uppercase font-bold mb-1">Starts from</p>
                      <p className="text-2xl font-bold text-white">₹{loc.avgRent.toLocaleString()}<span className="text-sm font-normal text-white/60 ml-1">/mo</span></p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-4">
        <GlassCard className="bg-slate-900 p-12 md:p-20 overflow-hidden relative border-none">
          {/* Decorative background circle */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px]" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-brand-secondary/20 rounded-full blur-[100px]" />

          <div className="relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white font-display mb-6">Designed for Real Trust</h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                We've built a multi-layered verification system to ensure you never have to deal with fake listings or broker spam.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {trustFeatures.map((feature, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-brand-primary shadow-inner border border-white/5">
                    <feature.icon size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-white font-display">{feature.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Testimonials - Refined Editorial */}
      <section className="px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <h2 className="text-5xl font-extrabold font-display tracking-tighter">Moving Stories.</h2>
            <p className="text-slate-400 max-w-xs text-sm font-medium">Join 50,000+ others who built their city life on trust.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-8">
                <div className="text-4xl font-serif text-brand-primary/20 leading-none">“</div>
                <p className="text-lg font-medium text-slate-800 leading-relaxed">
                  {i === 1 ? "the trust verification flow gave me so much peace of mind. I booked a verified visit, and everything matches the photos perfectly." : 
                   i === 2 ? "No broker calls, no fake listings. Just pure transparency. Finding my PG in Bangalore was finally stress-free." : 
                   "Locality intelligence helped me find a spot within 5 mins of my office. Absolute life-saver for a new city move."}
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-slate-200 grayscale" />
                  <div>
                    <h5 className="text-[11px] font-black uppercase tracking-widest text-slate-900">Rahul Deshmukh</h5>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Microsoft • SWE</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="pb-12 px-4">
        <motion.div
           whileHover={{ scale: 1.01 }}
           className="bg-linear-to-tr from-brand-primary via-brand-secondary to-brand-accent p-12 md:p-24 rounded-3xl text-center relative overflow-hidden shadow-2xl shadow-brand-primary/20"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display mb-8 relative z-10 leading-tight">
            Ready to Find Your <br className="hidden md:block" /> Next Stay?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Button variant="glass" size="lg" className="w-full sm:w-auto px-12 bg-white text-slate-900 hover:bg-slate-50">
              Get Started Now
            </Button>
            <Button variant="glass" size="lg" className="w-full sm:w-auto px-12 border-white/30 text-white hover:bg-white/10">
              Explore Locally
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
