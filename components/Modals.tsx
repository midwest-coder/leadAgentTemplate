
import React, { useState } from 'react';
import { X, Navigation, ChevronLeft, Check } from 'lucide-react';

const Toggle = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: (v: boolean) => void }) => (
  <div className="flex items-center justify-between py-2">
    <span className="text-sm font-bold text-slate-700">{label}</span>
    <button 
      onClick={() => onChange(!checked)}
      className={`w-12 h-7 rounded-full transition-all relative ${checked ? 'bg-emerald-500' : 'bg-slate-200'}`}
    >
      <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  </div>
);

export const FiltersPage = ({ filters, setFilters, onClose }: { filters: any, setFilters: (f: any) => void, onClose: () => void }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const handleSave = () => { setFilters(localFilters); onClose(); };

  const allTypes = ['House', 'Condo', 'Townhouse', 'Land'];

  const toggleType = (t: string) => {
    if (localFilters.types.includes(t)) {
      if (localFilters.types.length === 1) return; // Prevent deselecting all
      setLocalFilters({ ...localFilters, types: localFilters.types.filter((x: string) => x !== t) });
    } else {
      setLocalFilters({ ...localFilters, types: [...localFilters.types, t] });
    }
  };

  const resetFilters = () => {
    setLocalFilters({
      priceMin: 0,
      priceMax: 10000000,
      types: allTypes,
      beds: 0,
      baths: 0,
      sqftMin: 0,
      sqftMax: 10000,
      stories: 'All',
      hoaMax: 10000,
      hasPool: false,
      hasGarage: false,
      hasView: false
    });
  };

  return (
    <div className="fixed inset-0 z-[200] bg-white flex flex-col animate-in slide-in-from-right duration-300">
      <header className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h3 className="text-xl font-black text-slate-900">Filters</h3>
        </div>
        <button 
          onClick={resetFilters} 
          className="text-emerald-600 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-colors"
        >
          Reset
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-10 no-scrollbar pb-32">
        {/* Price Range */}
        <section className="space-y-4">
          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Price Range</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" value={localFilters.priceMin} onChange={(e) => setLocalFilters({...localFilters, priceMin: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-8 pr-4 py-4 text-sm font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Min" />
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input type="number" value={localFilters.priceMax} onChange={(e) => setLocalFilters({...localFilters, priceMax: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-8 pr-4 py-4 text-sm font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Max" />
            </div>
          </div>
        </section>

        {/* Property Type */}
        <section className="space-y-4">
          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Property Type</h4>
          <div className="flex flex-wrap gap-2">
            {allTypes.map(type => {
              const isActive = localFilters.types.includes(type);
              return (
                <button 
                  key={type} 
                  onClick={() => toggleType(type)} 
                  className={`px-4 py-3 rounded-2xl text-xs font-black border transition-all flex items-center gap-2 ${isActive ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-400'}`}
                >
                  {isActive && <Check className="w-3 h-3" />}
                  {type}
                </button>
              );
            })}
          </div>
        </section>

        {/* Beds & Baths */}
        <section className="space-y-6">
          <div className="space-y-3">
             <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Bedrooms</h4>
             <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar">
                {[0, 1, 2, 3, 4, 5].map(num => (
                  <button key={num} onClick={() => setLocalFilters({...localFilters, beds: num})} className={`flex-1 min-w-[3rem] py-3 text-xs font-black rounded-xl transition-all ${localFilters.beds === num ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}>
                    {num === 0 ? 'Any' : `${num}+`}
                  </button>
                ))}
             </div>
          </div>
          <div className="space-y-3">
             <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Bathrooms</h4>
             <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto no-scrollbar">
                {[0, 1, 2, 3, 4, 5].map(num => (
                  <button key={num} onClick={() => setLocalFilters({...localFilters, baths: num})} className={`flex-1 min-w-[3rem] py-3 text-xs font-black rounded-xl transition-all ${localFilters.baths === num ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}>
                    {num === 0 ? 'Any' : `${num}+`}
                  </button>
                ))}
             </div>
          </div>
        </section>

        {/* Square Footage & HOA */}
        <section className="space-y-6">
           <div className="space-y-4">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Square Feet</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <input type="number" value={localFilters.sqftMin || ''} onChange={(e) => setLocalFilters({...localFilters, sqftMin: Number(e.target.value)})} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 text-sm font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400" placeholder="Min Sqft" />
                </div>
                <div className="relative">
                  <input type="number" value={localFilters.sqftMax === 10000 ? '' : localFilters.sqftMax} onChange={(e) => setLocalFilters({...localFilters, sqftMax: Number(e.target.value) || 10000})} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 text-sm font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400" placeholder="Max Sqft" />
                </div>
              </div>
           </div>

           <div className="space-y-4">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Max HOA Fee</h4>
              <div className="relative">
                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                 <input type="number" value={localFilters.hoaMax === 10000 ? '' : localFilters.hoaMax} onChange={(e) => setLocalFilters({...localFilters, hoaMax: Number(e.target.value) || 10000})} className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-8 pr-4 py-4 text-sm font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400" placeholder="No Limit" />
                 <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs uppercase">/ Mo</span>
              </div>
           </div>
        </section>

        {/* Amenities Toggles */}
        <section className="space-y-2 bg-slate-50 p-6 rounded-3xl border border-slate-100">
           <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">Amenities</h4>
           <Toggle label="Must have Pool" checked={localFilters.hasPool} onChange={(v) => setLocalFilters({...localFilters, hasPool: v})} />
           <div className="border-t border-slate-200/50" />
           <Toggle label="Garage / Parking" checked={localFilters.hasGarage} onChange={(v) => setLocalFilters({...localFilters, hasGarage: v})} />
           <div className="border-t border-slate-200/50" />
           <Toggle label="Scenic View" checked={localFilters.hasView} onChange={(v) => setLocalFilters({...localFilters, hasView: v})} />
        </section>
      </div>

      <footer className="p-6 border-t border-slate-100 shrink-0 bg-white sticky bottom-0">
        <button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white py-5 rounded-3xl font-black text-sm shadow-xl shadow-emerald-100 hover:brightness-110 transition-all active:scale-[0.98]">
          Show Results
        </button>
      </footer>
    </div>
  );
};

export const LocationPrompt = ({ onAccept, onDecline }: { onAccept: () => void, onDecline: () => void }) => (
  <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xl text-center space-y-4 animate-in zoom-in duration-300">
    <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
      <Navigation className="w-8 h-8" />
    </div>
    <div className="space-y-1">
      <h3 className="font-black text-lg text-slate-900">Enable Location?</h3>
      <p className="text-sm text-slate-500">Find homes available in your immediate area via GPS.</p>
    </div>
    <div className="flex gap-3">
      <button onClick={onDecline} className="flex-1 py-3 bg-slate-50 text-slate-400 font-bold rounded-2xl text-sm hover:bg-slate-100 transition-colors">Not Now</button>
      <button onClick={onAccept} className="flex-1 py-3 bg-emerald-500 text-white font-bold rounded-2xl text-sm shadow-lg shadow-emerald-100 active:scale-95">Yes, Locate Me</button>
    </div>
  </div>
);
