import React from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { 
  MapPin, ShieldCheck, Heart, Navigation, Info, 
  ChevronRight, Star, Clock, Filter, Search, X, Radar
} from 'lucide-react';
import { Button, GlassCard } from '../components/ui/Layout';
import { PROPERTIES } from '../data/mockData';
import { cn } from '../lib/utils';
import { AccommodationType } from '../types';
import LocationSearch from '../components/LocationSearch';
import { calculateDistance, estimateCommuteTime } from '../lib/distance';

export default function Listings() {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = React.useState<AccommodationType | 'All'>(
    location.state?.activeCategory || 'All'
  );
  const [showFilters, setShowFilters] = React.useState(false);
  const [budgetRange, setBudgetRange] = React.useState(25000);
  
  // Use state from navigation or initialize with null
  const [targetLocation, setTargetLocation] = React.useState<{ lat: number, lng: number } | null>(
    location.state?.targetLocation || (location.state?.lat && location.state?.lng ? { lat: location.state.lat, lng: location.state.lng } : null)
  );

  // Auto-radius mode is active when location exists
  const isAutoRadiusMode = !!targetLocation;

  const filteredProperties = PROPERTIES.map(p => {
    if (!targetLocation || !p.lat || !p.lng) {
      return { ...p, distance: 0, commuteTime: 'N/A' };
    }
    
    const dist = calculateDistance(targetLocation.lat, targetLocation.lng, p.lat, p.lng);
    const time = estimateCommuteTime(dist, 'driving');
    
    return {
      ...p,
      distance: parseFloat(dist.toFixed(1)),
      commuteTime: `${time} mins`
    };
  }).filter(p => {
    const matchesCategory = activeCategory === 'All' || p.type === activeCategory;
    const matchesBudget = p.rent <= budgetRange;
    
    if (isAutoRadiusMode && p.lat && p.lng) {
      // Prompt requirement: "only show listings between 2km and 5km radius"
      const isWithinRadius = p.distance >= 2 && p.distance <= 5;
      return matchesCategory && matchesBudget && isWithinRadius;
    }
    
    return matchesCategory && matchesBudget;
  });

  const displayTitle = isAutoRadiusMode ? "Nearby" : "Verified";
  const displaySubtitle = isAutoRadiusMode 
    ? `Discovering trusted stays within smart radius of your position.`
    : "Curated results based on trust & safety metrics.";

  return (
    <div className="page-container flex flex-col gap-12 relative">
      {/* Mobile Filter Toggle */}
      <button 
        onClick={() => setShowFilters(!showFilters)}
        className="lg:hidden fixed bottom-10 right-10 z-40 bg-white text-slate-900 border border-slate-200 rounded-full p-5 shadow-2xl flex items-center gap-2 transform active:scale-95 transition-all"
      >
        {showFilters ? <X size={20} /> : <Filter size={20} />}
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Constraints Sidebar */}
        <aside className={cn(
          "lg:w-[320px] flex-shrink-0 transition-all duration-500",
          showFilters ? "fixed inset-0 z-50 bg-white p-10 overflow-y-auto" : "hidden lg:block"
        )}>
          <div className="space-y-12 pb-24">
            <div>
              <h3 className="text-2xl font-bold font-display tracking-tight mb-8">Discovery Filters</h3>
              
              <div className="space-y-10">
                <section className="space-y-4">
                  <h4 className="editorial-label">Location Focus</h4>
                  <LocationSearch 
                    placeholder="College or Office..." 
                    onSelect={(loc) => setTargetLocation({ lat: loc.lat, lng: loc.lng })}
                  />
                  <div className={cn(
                    "mt-3 p-4 rounded-2xl border flex items-center gap-3 transition-colors",
                    isAutoRadiusMode 
                      ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-600" 
                      : "bg-brand-primary/5 border-brand-primary/10 text-brand-primary"
                  )}>
                    <Radar size={14} className={cn(isAutoRadiusMode && "animate-pulse")} />
                    <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                      {isAutoRadiusMode ? 'Filtering 2km - 5km Radius' : 'Smart Locality Radius'}
                    </span>
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="flex justify-between items-end">
                    <h4 className="editorial-label">Max Budget</h4>
                    <span className="text-sm font-bold text-slate-900 tracking-tight">₹{budgetRange.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="5000" 
                    max="50000" 
                    step="1000"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-brand-primary" 
                  />
                </section>

                <section className="space-y-4">
                  <h4 className="editorial-label">Sharing Type</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {['Private', 'Double', 'Triple', 'Quad'].map(s => (
                      <button key={s} className="px-4 py-3 bg-white border border-slate-100 rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:border-brand-primary hover:text-brand-primary hover:shadow-lg hover:shadow-brand-primary/5 transition-all">{s}</button>
                    ))}
                  </div>
                </section>

                <Button className="w-full py-5 font-black text-[10px] uppercase tracking-[0.2em] shadow-brand-primary/30">Apply Intelligence</Button>
              </div>
            </div>
          </div>
        </aside>

        {/* Results Main Area */}
        <section className="flex-1 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <h1 className="text-5xl md:text-6xl font-extrabold font-display tracking-tighter leading-none">{displayTitle} <span className="gradient-text">Stays.</span></h1>
                {isAutoRadiusMode && (
                  <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-emerald-500/10 rounded-full text-emerald-500 editorial-label text-[10px] animate-pulse h-fit">
                    <Navigation size={12} fill="currentColor" />
                    Geo-Sync Active
                  </div>
                )}
              </div>
              <p className="text-slate-400 font-medium">{displaySubtitle}</p>
            </div>
            <div className="flex items-center gap-2 p-1.5 bg-slate-100/50 rounded-full border border-slate-100 overflow-x-auto scrollbar-hide">
              {['All', 'PG', 'Room', 'Hostel', 'Homestay'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                    activeCategory === cat ? "bg-slate-900 text-white shadow-xl shadow-slate-200" : "text-slate-500 hover:text-slate-900"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-24">
            {filteredProperties.length > 0 ? filteredProperties.map((prop, idx) => (
              <motion.div 
                key={prop.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link to={`/property/${prop.id}`}>
                  <GlassCard className="p-0 border-none overflow-hidden h-full flex flex-col group cursor-pointer" hover={true}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={prop.images[0]} 
                      alt={prop.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/60 to-transparent pointer-events-none" />
                    
                    <div className="absolute top-6 left-6 flex gap-2">
                      <div className="px-4 py-1.5 glass-dark border-white/20 rounded-full text-[10px] font-black text-white uppercase tracking-widest backdrop-blur-xl">
                        {prop.type}
                      </div>
                      {prop.verified && (
                        <div className="px-4 py-1.5 bg-brand-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-2xl flex items-center gap-2">
                          <ShieldCheck size={12} />
                          Verified
                        </div>
                      )}
                    </div>
                    <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-dark flex items-center justify-center text-white hover:text-brand-accent transition-all transform active:scale-90">
                      <Heart size={18} />
                    </button>
                  </div>

                  <div className="p-8 flex-1 flex flex-col space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold font-display text-slate-800 mb-1 group-hover:text-brand-primary transition-colors">{prop.name}</h3>
                        <div className="flex items-center gap-1 text-[11px] text-slate-400 font-bold uppercase tracking-widest">
                          <MapPin size={12} className="text-brand-primary" />
                          {prop.locality}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-extrabold text-slate-900 tracking-tighter">₹{prop.rent.toLocaleString()}</p>
                        <p className="editorial-label opacity-60">per month</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {prop.amenities.slice(0, 3).map(a => (
                        <span key={a} className="px-3 py-1 bg-slate-50 border border-slate-100/50 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{a}</span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5 text-emerald-600">
                            <Navigation size={12} strokeWidth={3} />
                            <span className="text-[10px] font-black uppercase tracking-widest">
                              {prop.distance} km • {prop.commuteTime}
                            </span>
                          </div>
                          <span className="editorial-label scale-[0.8] origin-left">Arrival Velocity</span>
                        </div>
                        <div className="w-px h-8 bg-slate-100" />
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1.5 text-slate-900">
                            <ShieldCheck size={12} className="text-brand-primary" strokeWidth={3} />
                            <span className="text-[10px] font-black uppercase tracking-widest">{prop.trustScore}%</span>
                          </div>
                          <span className="editorial-label scale-[0.8] origin-left">Trust Matrix</span>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-brand-primary group-hover:text-white group-hover:border-brand-primary transition-all duration-500">
                        <ChevronRight size={20} />
                      </div>
                    </div>
                  </div>
                </GlassCard>
                </Link>
              </motion.div>
            )) : (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-300">
                  <Search size={40} />
                </div>
                <h3 className="text-xl font-bold">No verified stays found</h3>
                <p className="text-slate-500">Try adjusting your filters or search radius.</p>
                <Button variant="outline" onClick={() => setBudgetRange(50000)}>Clear All Filters</Button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
