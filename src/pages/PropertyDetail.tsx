import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Share2, Heart, ShieldCheck, MapPin, 
  Calendar, Users, Coffee, Waves, Wifi, Wind, 
  CheckCircle2, Star, MessageSquare, AlertCircle, 
  ArrowRight, CreditCard, CheckCircle, Info, Navigation, X
} from 'lucide-react';
import { Button, GlassCard } from '../components/ui/Layout';
import { PROPERTIES, REVIEWS } from '../data/mockData';
import { cn } from '../lib/utils';

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = PROPERTIES.find(p => p.id === id);
  const [activeImage, setActiveImage] = React.useState(0);
  const [showVisitModal, setShowVisitModal] = React.useState(false);
  const [visitStep, setVisitStep] = React.useState(1); // 1: Form, 2: Payment, 3: Success

  if (!property) return <div>Property not found</div>;

  const handleVisitRequest = () => {
    setShowVisitModal(true);
    setVisitStep(1);
  };

  return (
    <div className="page-container space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-700">
      {/* Navigation & Actions */}
      <div className="flex items-center justify-between">
        <Link to="/listings" className="flex items-center gap-3 text-slate-500 hover:text-slate-900 transition-all font-bold text-xs uppercase tracking-widest group">
          <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-all">
            <ChevronLeft size={20} />
          </div>
          Back to Explorations
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="w-12 h-12 p-0 rounded-full border border-slate-100 hover:bg-white hover:shadow-xl transition-all">
            <Share2 size={18} />
          </Button>
          <Button variant="ghost" className="w-12 h-12 p-0 rounded-full border border-slate-100 hover:bg-white hover:shadow-xl transition-all">
            <Heart size={18} />
          </Button>
        </div>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 aspect-[16/8] md:aspect-[16/7]">
        <motion.div 
          className="md:col-span-3 rounded-[2.5rem] overflow-hidden relative group shadow-2xl"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <img src={property.images[activeImage]} alt={property.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent pointer-events-none" />
        </motion.div>
        <div className="hidden md:flex flex-col gap-6">
          {property.images.map((img, i) => (
            <button 
              key={i} 
              onClick={() => setActiveImage(i)}
              className={cn(
                "flex-1 rounded-3xl overflow-hidden border-2 transition-all duration-500",
                activeImage === i ? "border-brand-primary scale-95 shadow-2xl" : "border-slate-100 opacity-60 hover:opacity-100 hover:scale-[1.02]"
              )}
            >
              <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Content Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-16">
          {/* Main Info */}
          <section className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
              <div className="space-y-6 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="editorial-label bg-slate-100 px-4 py-1.5 rounded-full text-slate-500">
                    {property.type} Protocol
                  </span>
                  {property.verified && (
                    <span className="px-4 py-1.5 trust-badge rounded-full editorial-label text-emerald-600 border-emerald-100/50 flex items-center gap-2">
                      <ShieldCheck size={14} strokeWidth={3} /> Trust Verified
                    </span>
                  )}
                </div>
                <h1 className="title-xl !text-5xl md:!text-7xl">{property.name}</h1>
                <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
                  <div className="flex items-center gap-3 editorial-label">
                    <MapPin size={18} className="text-brand-primary" />
                    {property.locality}, Bangalore
                  </div>
                  <div className="flex items-center gap-3 editorial-label italic tracking-normal text-slate-500 lowercase">
                    <Navigation size={18} className="text-emerald-500" />
                    {property.commuteTime} from your workplace
                  </div>
                </div>
              </div>
              <div className="text-left md:text-right p-10 bg-slate-900 rounded-[2.5rem] min-w-[280px] shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full -translate-x-4 -translate-y-4" />
                <p className="editorial-label text-slate-500 mb-3">Subscription starts at</p>
                <div className="flex items-baseline md:justify-end gap-1 text-white">
                   <span className="text-3xl font-bold">₹</span>
                   <span className="text-6xl font-black font-display tracking-tighter">{property.rent.toLocaleString()}</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full mt-6 overflow-hidden">
                   <motion.div 
                     initial={{ x: "-100%" }}
                     animate={{ x: "0%" }}
                     transition={{ duration: 1, ease: "circOut" }}
                     className="h-full w-2/3 bg-brand-primary" 
                   />
                </div>
              </div>
            </div>

            <div className="h-px bg-slate-100" />

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
              {[
                { label: 'Occupancy', value: property.sharing, icon: Users },
                { label: 'Nutrition', value: property.foodIncluded ? 'Full Support' : 'Self Service', icon: Coffee },
                { label: 'Integrity', value: 'Verified Hub', icon: CheckCircle2 },
                { label: 'Community', value: `${REVIEWS.length} Residents`, icon: MessageSquare },
              ].map((item, i) => (
                <div key={i} className="space-y-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-all duration-500">
                    <item.icon size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="editorial-label text-[9px] mb-1">{item.label}</h4>
                    <p className="text-base font-bold text-slate-900 tracking-tight">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Description */}
          <section className="space-y-6">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Stay Narrative</h2>
            <div className="space-y-6">
              <p className="text-2xl font-semibold text-slate-800 leading-snug tracking-tight">
                {property.description}
              </p>
              <p className="text-lg text-slate-500 leading-relaxed max-w-2xl font-medium">
                Designed for high-growth individuals, this {property.type.toLowerCase()} in {property.locality} is a distilled environment for focus and rest. 
                MoveWise verified protocols ensure that every resident meets our community safety standards.
              </p>
            </div>
          </section>

          {/* Amenities Grid */}
          <section className="space-y-8">
            <h2 className="editorial-label">Infrastructural Layout</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {property.amenities.map(a => (
                <div key={a} className="flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                    <CheckCircle2 size={18} strokeWidth={2.5} />
                  </div>
                  <span className="text-sm font-bold text-slate-700 tracking-tight">{a}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Trust Scores */}
          <section>
            <GlassCard className="bg-slate-900 border-none p-12 md:p-16 overflow-hidden relative" hover={false}>
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-primary/10 rounded-full blur-[100px]" />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
                <div className="md:col-span-4 space-y-4">
                  <h3 className="text-white text-3xl font-bold font-display tracking-tight">Trust Dynamics</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">System-generated verification metrics based on real-world property audits.</p>
                </div>
                <div className="md:col-span-8 flex flex-col gap-10">
                  <div className="space-y-4">
                    <div className="flex justify-between editorial-label text-slate-500">
                      <span>Infrastructural integrity</span>
                      <span className="text-brand-primary font-black">{property.trustScore}%</span>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0.5">
                      <motion.div 
                        initial={{ width: 0 }} 
                        whileInView={{ width: `${property.trustScore}%` }} 
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="h-full bg-brand-primary rounded-full shadow-[0_0_20px_rgba(99,102,241,0.6)]" 
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between editorial-label text-slate-500">
                      <span>Locality safety matrix</span>
                      <span className="text-emerald-400 font-black">{property.safetyScore}/100</span>
                    </div>
                    <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0.5">
                      <motion.div 
                        initial={{ width: 0 }} 
                        whileInView={{ width: `${property.safetyScore}%` }} 
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.2, ease: "circOut" }}
                        className="h-full bg-emerald-400 rounded-full shadow-[0_0_20px_rgba(52,211,153,0.6)]" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </section>

          {/* Reviews */}
          <section className="space-y-10">
            <div className="flex items-center justify-between">
              <h2 className="editorial-label">Community Signal</h2>
              <Button variant="outline" size="sm" className="rounded-full text-[10px] font-black uppercase tracking-widest h-10 px-6">Submit Report</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {REVIEWS.map(review => (
                <GlassCard key={review.id} className="p-8 space-y-6" hover={false}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={review.userImage} alt={review.userName} className="w-12 h-12 rounded-full border-2 border-brand-primary/10 object-cover" />
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center text-white">
                          <CheckCircle2 size={10} strokeWidth={3} />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 tracking-tight">{review.userName}</h4>
                        <p className="editorial-label text-[9px] text-slate-400">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5 text-brand-primary">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" strokeWidth={0} />)}
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium italic">
                    "{review.comment}"
                  </p>
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-50">
                    <span className="flex items-center gap-2 editorial-label text-[9px] text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Cleanliness {review.cleanliness}/5
                    </span>
                    <span className="flex items-center gap-2 editorial-label text-[9px] text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                      Safety {review.safety}/5
                    </span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>
        </div>

        {/* Floating Sidebar Action */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-8">
            <GlassCard className="p-10 border-slate-100 shadow-2xl relative overflow-hidden bg-white" hover={false}>
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-brand-primary to-brand-secondary" />
              
              <div className="mb-10 p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={24} className="text-brand-primary" strokeWidth={2.5} />
                  <span className="editorial-label text-slate-900">Privacy Shield</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  We prevent broker spam by manually bridging every verified connection. Your data remains encrypted until mutual intent is established.
                </p>
              </div>

              <div className="space-y-4">
                <Button size="lg" className="w-full h-16 text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-brand-primary/20 rounded-2xl" onClick={handleVisitRequest}>
                   Request Verified Connection
                </Button>
                
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="secondary" size="md" className="h-14 text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 transition-all">
                    <MessageSquare size={16} className="text-emerald-500" />
                    WhatsApp
                  </Button>
                  <Button variant="secondary" size="md" className="h-14 text-[9px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 transition-all">
                    <CreditCard size={16} className="text-brand-primary" />
                    Callback
                  </Button>
                </div>
                
                <div className="p-5 bg-slate-900 rounded-[2rem] flex flex-col items-center justify-center space-y-1 shadow-xl">
                   <p className="editorial-label text-slate-500 text-[8px]">Support Protocol</p>
                   <p className="text-lg font-black text-white tracking-tighter">+91 80 4220 9000</p>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-slate-100 space-y-6">
                <h4 className="editorial-label text-[9px]">Geographic Pulse</h4>
                <ul className="space-y-4">
                  {[
                    { label: 'Sony World Signal', dist: '200m' },
                    { label: 'Koramangala BDA Complex', dist: '450m' },
                    { label: 'Indigo Metro Station', dist: '1.2km' },
                  ].map((l, i) => (
                    <li key={i} className="flex items-center justify-between group/item">
                      <span className="text-sm font-bold text-slate-500 group-hover/item:text-slate-900 transition-colors tracking-tight">{l.label}</span>
                      <span className="text-[10px] font-black text-brand-primary bg-brand-primary/5 px-3 py-1 rounded-full uppercase tracking-widest">{l.dist}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>

            <div className="p-8 bg-linear-to-br from-brand-primary to-brand-secondary rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <h4 className="text-xl font-bold font-display tracking-tight mb-3">Group Logistics?</h4>
              <p className="text-sm text-white/80 mb-6 leading-relaxed font-medium">Moving with colleagues? Unlock corporate tier deposits and priority vetting.</p>
              <Button variant="glass" size="md" className="w-full font-black uppercase tracking-widest text-[10px] py-4 rounded-2xl">Initialize Group Audit</Button>
            </div>
          </div>
        </aside>
      </div>

      {/* Verified Visit Flow Modal */}
      <AnimatePresence>
        {showVisitModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
               onClick={() => setShowVisitModal(false)}
            />
            
            <motion.div
              layoutId="modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full relative z-10 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Background gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full -translate-x-12 -translate-y-12" />

              <div className="flex justify-between items-center mb-8 relative flex-shrink-0">
                <div>
                  <h3 className="text-2xl font-bold font-display tracking-tighter">Verified Connection</h3>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-1">Manual Trust Verification</p>
                </div>
                <button onClick={() => setShowVisitModal(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 -mr-2 scrollbar-thin">
                {visitStep === 1 && (
                  <div className="space-y-8 pb-4">
                    <div className="p-6 trust-badge rounded-[2rem] flex items-start gap-4">
                      <ShieldCheck size={24} className="mt-1 flex-shrink-0 text-emerald-600" strokeWidth={2.5} />
                      <p className="text-[11px] font-bold leading-relaxed text-emerald-950 uppercase tracking-tight">
                        MoveWise manual verification protocol. Our moderation team will bridge this connection after conducting a 360° trust audit of your profile.
                      </p>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="editorial-label text-[8px] text-slate-400">Biological Identity</label>
                          <input type="text" placeholder="e.g. Rohan Malhotra" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:bg-white outline-none text-sm font-bold transition-all" />
                        </div>
                        <div className="space-y-2">
                          <label className="editorial-label text-[8px] text-slate-400">Communication Terminal</label>
                          <input type="tel" placeholder="+91 91000..." className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:bg-white outline-none text-sm font-bold transition-all" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="editorial-label text-[8px] text-slate-400">Professional/Academic Vector</label>
                        <input type="text" placeholder="e.g. Senior Architect @ Studio X" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:bg-white outline-none text-sm font-bold transition-all" />
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                         <div className="space-y-2">
                          <label className="editorial-label text-[8px] text-slate-400">Arrival Horizon</label>
                          <input type="date" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:bg-white outline-none text-sm font-bold transition-all" />
                        </div>
                        <div className="space-y-2">
                          <label className="editorial-label text-[8px] text-slate-400">Economic Threshold</label>
                          <input type="number" placeholder="₹25,000" className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:bg-white outline-none text-sm font-bold transition-all" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="editorial-label text-[8px] text-slate-400">Mission Statement</label>
                        <textarea rows={3} placeholder="Why are you relocating? Mention specific needs." className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-brand-primary focus:bg-white outline-none text-sm font-bold transition-all resize-none" />
                      </div>

                      <div className="p-4 bg-slate-900 rounded-2xl flex items-center gap-4">
                         <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                         <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest leading-none">
                           Privacy Shield Active: Landlord will not see this until verification.
                         </p>
                      </div>
                    </div>
                  </div>
                )}

                {visitStep === 2 && (
                  <div className="space-y-8 text-center py-6">
                    <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500 shadow-2xl shadow-emerald-100">
                      <CheckCircle size={56} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-extrabold font-display tracking-tighter mb-3">Request Received.</h3>
                      <p className="text-sm text-slate-500 leading-relaxed px-6 font-medium">
                        Our human moderation team will verify your details and bridge the connection with the landlord shortly.
                      </p>
                    </div>
                    
                    <div className="p-4 glass border-slate-100 rounded-2xl">
                       <div className="flex items-center justify-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse" />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Moderation Pending</span>
                       </div>
                       <p className="text-[10px] text-slate-400 font-bold">Expect a callback in 2-4 business hours.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pb-4">
                       <Button variant="secondary" className="w-full text-[10px] font-black uppercase tracking-widest" onClick={() => navigate('/dashboard/user')}>
                          User Dashboard
                       </Button>
                       <Button className="w-full text-[10px] font-black uppercase tracking-widest" onClick={() => setShowVisitModal(false)}>
                          Finish
                       </Button>
                    </div>
                  </div>
                )}
              </div>

              {visitStep === 1 && (
                <div className="pt-6 flex-shrink-0 bg-white shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)]">
                  <Button className="w-full h-14 font-black uppercase tracking-widest text-xs" onClick={() => setVisitStep(2)}>
                    Submit for Verification <ArrowRight size={16} />
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
