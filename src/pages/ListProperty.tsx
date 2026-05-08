import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, MapPin, IndianRupee, Users, 
  CheckCircle2, ChevronRight, ChevronLeft, 
  Upload, Image as ImageIcon, X, ShieldCheck,
  Coffee, Wifi, Car, Tv, Wind, 
  Utensils, Zap, Lock, Info
} from 'lucide-react';
import { Button, GlassCard } from '../components/ui/Layout';
import { cn } from '../lib/utils';

type Step = 'Basic' | 'Pricing' | 'Features' | 'Photos' | 'Success';

export default function ListProperty() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>('Basic');
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    type: 'PG',
    locality: '',
    landmark: '',
    rent: '',
    deposit: '',
    sharing: 'Single',
    foodIncluded: false,
    availability: 'Immediate',
    amenities: [] as string[],
    rules: [] as string[],
    description: ''
  });

  const amenitiesOptions = [
    { name: 'WiFi', icon: Wifi },
    { name: 'AC', icon: Wind },
    { name: 'Parking', icon: Car },
    { name: 'Power Backup', icon: Zap },
    { name: 'TV', icon: Tv },
    { name: 'Laundry', icon: Utensils },
    { name: 'Security', icon: Lock },
    { name: 'Meals', icon: Coffee },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // In a real app, we'd upload these to a server. 
      // For now, we'll create local URLs.
      const newImages = Array.from(files).map(file => URL.createObjectURL(file as File));
      setImages(prev => [...prev, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const toggleAmenity = (name: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(name) 
        ? prev.amenities.filter(a => a !== name)
        : [...prev.amenities, name]
    }));
  };

  const nextStep = () => {
    if (currentStep === 'Basic') setCurrentStep('Pricing');
    else if (currentStep === 'Pricing') setCurrentStep('Features');
    else if (currentStep === 'Features') setCurrentStep('Photos');
    else if (currentStep === 'Photos') setCurrentStep('Success');
  };

  const prevStep = () => {
    if (currentStep === 'Pricing') setCurrentStep('Basic');
    else if (currentStep === 'Features') setCurrentStep('Pricing');
    else if (currentStep === 'Photos') setCurrentStep('Features');
  };

  const renderBasic = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-bold font-display tracking-tight text-slate-900">The Essentials<span className="text-brand-primary">.</span></h2>
        <p className="text-slate-500 font-medium italic">Define the core identity of your property.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="editorial-label ml-1">Property Name</label>
          <input 
            type="text" 
            placeholder="e.g. Skyline Elite PG"
            className="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div className="space-y-3">
          <label className="editorial-label ml-1">Accommodation Type</label>
          <select 
            className="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-bold text-[10px] uppercase tracking-widest text-slate-800"
            value={formData.type}
            onChange={e => setFormData({...formData, type: e.target.value})}
          >
            <option>PG</option>
            <option>Room</option>
            <option>Hostel</option>
            <option>Homestay</option>
          </select>
        </div>
        <div className="space-y-3">
          <label className="editorial-label ml-1">Locality</label>
          <div className="relative">
            <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="e.g. HSR Layout, Sector 2"
              className="w-full h-16 pl-14 pr-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
              value={formData.locality}
              onChange={e => setFormData({...formData, locality: e.target.value})}
            />
          </div>
        </div>
        <div className="space-y-3">
          <label className="editorial-label ml-1">Nearby Landmark</label>
          <input 
            type="text" 
            placeholder="e.g. Opposite BDA Complex"
            className="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800"
            value={formData.landmark}
            onChange={e => setFormData({...formData, landmark: e.target.value})}
          />
        </div>
      </div>
    </motion.div>
  );

  const renderPricing = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-bold font-display tracking-tight text-slate-900">Value Structure<span className="text-brand-primary">.</span></h2>
        <p className="text-slate-500 font-medium italic">Transparency drives trust and immediate booking.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <label className="editorial-label ml-1">Monthly Rent (₹)</label>
          <div className="relative">
            <IndianRupee className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="number" 
              placeholder="0.00"
              className="w-full h-16 pl-14 pr-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-bold text-slate-900"
              value={formData.rent}
              onChange={e => setFormData({...formData, rent: e.target.value})}
            />
          </div>
        </div>
        <div className="space-y-3">
          <label className="editorial-label ml-1">Security Deposit (₹)</label>
          <div className="relative">
            <IndianRupee className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="number" 
              placeholder="0.00"
              className="w-full h-16 pl-14 pr-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-bold text-slate-900"
              value={formData.deposit}
              onChange={e => setFormData({...formData, deposit: e.target.value})}
            />
          </div>
        </div>
        <div className="space-y-3">
          <label className="editorial-label ml-1">Sharing Configuration</label>
          <select 
            className="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-bold text-[10px] uppercase tracking-widest text-slate-800"
            value={formData.sharing}
            onChange={e => setFormData({...formData, sharing: e.target.value})}
          >
            <option>Single</option>
            <option>Double</option>
            <option>Triple</option>
            <option>Private</option>
          </select>
        </div>
        <div className="space-y-3">
          <label className="editorial-label ml-1">Availability</label>
          <select 
            className="w-full h-16 px-6 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-bold text-[10px] uppercase tracking-widest text-slate-800"
            value={formData.availability}
            onChange={e => setFormData({...formData, availability: e.target.value})}
          >
            <option>Immediate</option>
            <option>Next 15 Days</option>
            <option>Next 30 Days</option>
            <option>Reserved</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <button 
            onClick={() => setFormData({...formData, foodIncluded: !formData.foodIncluded})}
            className={cn(
              "w-full h-16 px-8 rounded-2xl border flex items-center justify-between transition-all group",
              formData.foodIncluded ? "bg-emerald-500/5 border-emerald-500/20" : "bg-slate-50 border-slate-100"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                formData.foodIncluded ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-400"
              )}>
                <Coffee size={20} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-900 leading-none mb-1">Food Included</p>
                <p className="text-[11px] font-medium text-slate-500">Meals are included in the monthly rent</p>
              </div>
            </div>
            <div className={cn(
              "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
              formData.foodIncluded ? "border-emerald-500 bg-emerald-500" : "border-slate-300"
            )}>
              {formData.foodIncluded && <CheckCircle2 size={14} className="text-white" />}
            </div>
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderFeatures = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-bold font-display tracking-tight text-slate-900">Comfort Amenities<span className="text-brand-primary">.</span></h2>
        <p className="text-slate-500 font-medium italic">Select the features that define the MoveWise living experience.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {amenitiesOptions.map((opt) => (
          <button
            key={opt.name}
            onClick={() => toggleAmenity(opt.name)}
            className={cn(
              "p-6 rounded-[2rem] border transition-all flex flex-col items-center gap-3 group",
              formData.amenities.includes(opt.name)
                ? "bg-brand-primary border-brand-primary text-white shadow-xl shadow-brand-primary/20"
                : "bg-slate-50 border-slate-100 text-slate-400 hover:border-brand-primary/30"
            )}
          >
            <opt.icon size={24} strokeWidth={1.5} />
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">{opt.name}</span>
          </button>
        ))}
      </div>

      <div className="space-y-3 pt-4">
        <label className="editorial-label ml-1">Property Description</label>
        <textarea 
          placeholder="Describe the vibe, neighborhood, and unique features..."
          className="w-full h-40 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all font-medium text-slate-800 resize-none"
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
        />
      </div>
    </motion.div>
  );

  const renderPhotos = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-bold font-display tracking-tight text-slate-900">Visual Portfolio<span className="text-brand-primary">.</span></h2>
        <p className="text-slate-500 font-medium italic">High-fidelity imagery leads to high-trust applications.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <label className="aspect-square rounded-[2.5rem] border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-center p-6 cursor-pointer hover:border-brand-primary transition-all group overflow-hidden relative">
          <input type="file" multiple className="hidden" onChange={handleImageUpload} accept="image/*" />
          <Upload className="text-slate-300 group-hover:text-brand-primary transition-colors mb-3" size={32} />
          <div className="space-y-1">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-900">Upload Visuals</p>
            <p className="text-[7px] text-slate-300 group-hover:text-slate-400 max-w-[80px] mx-auto font-bold uppercase tracking-tighter">Rooms • Building • Washrooms • Common Area</p>
          </div>
          <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </label>

        {images.map((img, i) => (
          <div key={i} className="aspect-square rounded-[2.5rem] overflow-hidden relative group">
            <img src={img} alt="Property" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <button 
              onClick={() => removeImage(i)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full glass-dark flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="p-8 bg-brand-primary/5 rounded-[2rem] border border-brand-primary/10 flex items-start gap-5">
        <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-brand-primary shrink-0 shadow-sm">
          <Info size={20} />
        </div>
        <div className="space-y-1">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-primary">MoveWise Privacy Protocol</h4>
          <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
            Your exact address and phone number are <span className="font-bold text-slate-900">never visible publicly</span>. Users can only reach you through MoveWise verified connection requests.
          </p>
        </div>
      </div>
    </motion.div>
  );

  const renderSuccess = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12 space-y-10"
    >
      <div className="relative mx-auto w-32 h-32">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12, stiffness: 100 }}
          className="w-full h-full bg-brand-primary rounded-[3rem] shadow-3xl shadow-brand-primary/30 flex items-center justify-center text-white"
        >
          <CheckCircle2 size={48} strokeWidth={2.5} />
        </motion.div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 bg-brand-primary rounded-[3rem] -z-10"
        />
      </div>

      <div className="space-y-4 max-w-md mx-auto">
        <h2 className="title-xl !text-5xl text-slate-900 tracking-tighter">Draft Live<span className="text-brand-primary">.</span></h2>
        <p className="text-slate-500 font-medium leading-relaxed">
          Your property listing is successfully uploaded and currently undergoing our <span className="font-bold text-slate-900">Trust Integrity Audit</span>.
        </p>
      </div>

      <GlassCard className="max-w-md mx-auto p-8 border-slate-50 bg-slate-50/50 space-y-6" hover={false}>
        <div className="flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Verification Pipeline</span>
           </div>
           <span className="text-[10px] font-bold text-amber-600">Pending Review</span>
        </div>
        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "35%" }}
            transition={{ duration: 1.5 }}
            className="h-full bg-brand-primary"
          />
        </div>
        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">Expected Activation: ~4 Hours</p>
      </GlassCard>

      <div className="pt-8">
        <Button 
          className="rounded-full px-12 h-16 text-xs font-black uppercase tracking-widest"
          onClick={() => navigate('/owner')}
        >
          Return to Command Center
        </Button>
      </div>
    </motion.div>
  );

  return (
    <div className="page-container py-16">
      <div className="max-w-4xl mx-auto">
        {currentStep !== 'Success' && (
          <nav className="flex items-center justify-between mb-16">
            <button 
              onClick={() => navigate('/owner')}
              className="flex items-center gap-3 editorial-label text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-[0.2em]"
            >
              <ChevronLeft size={16} /> Exit
            </button>
            <div className="flex items-center gap-4">
              {['Basic', 'Pricing', 'Features', 'Photos'].map((step, idx) => (
                <div key={step} className="flex items-center gap-4">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all duration-500",
                    currentStep === step ? "bg-brand-primary shadow-[0_0_10px_rgba(99,102,241,0.5)] scale-125" : "bg-slate-200"
                  )} />
                  {idx < 3 && <div className="w-8 h-px bg-slate-100" />}
                </div>
              ))}
            </div>
            <div className="w-20" /> {/* Spacer */}
          </nav>
        )}

        <AnimatePresence mode="wait">
          {currentStep === 'Basic' && renderBasic()}
          {currentStep === 'Pricing' && renderPricing()}
          {currentStep === 'Features' && renderFeatures()}
          {currentStep === 'Photos' && renderPhotos()}
          {currentStep === 'Success' && renderSuccess()}
        </AnimatePresence>

        {currentStep !== 'Success' && (
          <div className="mt-16 pt-12 border-t border-slate-50 flex items-center justify-between">
            <Button 
              variant="outline" 
              className={cn("h-14 px-8 border-slate-100 font-bold editorial-label rounded-xl", currentStep === 'Basic' && "opacity-0 pointer-events-none")}
              onClick={prevStep}
            >
              <ChevronLeft size={18} className="mr-3" />
              Previous
            </Button>
            <Button 
              className="h-16 px-12 font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-2xl shadow-brand-primary/20"
              onClick={nextStep}
            >
              {currentStep === 'Photos' ? 'Finalize Listing' : 'Next Interaction'}
              <ChevronRight size={18} className="ml-3" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
