import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, Landmark, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface LocationSearchProps {
  onSelect?: (location: { name: string; lat: number; lng: number }) => void;
  placeholder?: string;
  className?: string;
  icon?: React.ReactNode;
}

interface PhotonFeature {
  properties: {
    name: string;
    city?: string;
    state?: string;
    country?: string;
    osm_type?: string;
    type?: string;
  };
  geometry: {
    coordinates: [number, number]; // [lng, lat]
  };
}

export default function LocationSearch({ onSelect, placeholder = "Search college, office or city...", className, icon }: LocationSearchProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<PhotonFeature[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Photon API handler (OpenStreetMap based search)
  useEffect(() => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        // We focus search on India for this specific app context
        const response = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5&bbox=68.1,6.5,97.4,35.5`);
        const data = await response.json();
        setSuggestions(data.features || []);
      } catch (error) {
        console.error("Geocoding error:", error);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (feature: PhotonFeature) => {
    const name = feature.properties.name || feature.properties.city || "";
    const description = [
      name,
      feature.properties.city,
      feature.properties.state
    ].filter(Boolean).join(', ');

    setQuery(description);
    setSuggestions([]);
    setIsOpen(false);
    
    if (onSelect) {
      onSelect({
        name: description,
        lat: feature.geometry.coordinates[1],
        lng: feature.geometry.coordinates[0]
      });
    }
  };

  const getIcon = (type?: string) => {
    if (type === 'university' || type === 'school' || type === 'college') return <Landmark size={14} />;
    if (type === 'work' || type === 'office') return <Building2 size={14} />;
    return <MapPin size={14} />;
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div className="relative group">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-primary transition-colors">
          {icon || <Search size={20} />}
        </div>
        <input 
          type="text" 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-16 pr-6 py-5 bg-white border border-slate-100 rounded-[2rem] text-sm font-bold shadow-sm outline-none focus:border-brand-primary focus:shadow-2xl focus:shadow-brand-primary/10 transition-all placeholder:text-slate-300 placeholder:font-medium"
        />
        
        {isLoading && (
          <div className="absolute right-6 top-1/2 -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-brand-primary/20 border-t-brand-primary rounded-full animate-spin" />
          </div>
        )}
      </div>

      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="absolute top-full left-0 right-0 mt-3 bg-white border border-slate-50 rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] overflow-hidden z-[2000] p-3"
          >
            <div className="p-4 border-b border-slate-50">
               <h4 className="editorial-label text-[9px] text-slate-400">Locality Vectors Detected</h4>
            </div>
            <div className="max-h-[320px] overflow-y-auto scrollbar-hide py-2">
              {suggestions.map((s, i) => (
                <motion.button
                  key={`${s.properties.name}-${i}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => handleSelect(s)}
                  className="w-full px-5 py-4 flex items-start gap-4 hover:bg-slate-50 transition-colors text-left group rounded-2xl"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                    {getIcon(s.properties.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate tracking-tight">
                      {s.properties.name || s.properties.city}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium truncate italic">
                      {[s.properties.city, s.properties.state, s.properties.country].filter(Boolean).join(', ')}
                    </p>
                  </div>
                  <div className="self-center flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="editorial-label text-[8px] text-brand-primary">Select</span>
                    <Navigation size={10} className="text-brand-primary" />
                  </div>
                </motion.button>
              ))}
            </div>
            
            <div className="p-4 bg-slate-50/50 flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-slate-100">
                 <Search size={12} className="text-brand-primary" />
              </div>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-tight">
                Operating via <span className="text-slate-900">Locality Intelligence Hub</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
