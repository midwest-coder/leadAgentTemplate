import React, { useState } from 'react';
import { X, Navigation, ChevronLeft } from 'lucide-react';

export const FiltersPage = ({ filters, setFilters, onClose }: { filters: any, setFilters: (f: any) => void, onClose: () => void }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const handleSave = () => { setFilters(localFilters); onClose(); };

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
          onClick={() => setLocalFilters({ priceMin: 0, priceMax: 10000000, type: 'All', beds: 0, baths: 0, sqft: 0, stories: 'All' })} 
          className="text-emerald-600 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-colors"
        >
          Reset
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-10 no-scrollbar pb-32">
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

        <section className="space-y-4">
          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Property Type</h4>
          <div className="grid grid-cols-2 gap-2">
            {['All', 'House', 'Condo', 'Townhouse'].map(type => (
              <button key={type} onClick={() => setLocalFilters({...localFilters, type})} className={`px-4 py-4 rounded-2xl text-xs font-black border transition-all ${localFilters.type === type ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                {type}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Bedrooms</h4>
          <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            {[0, 1, 2, 3, 4].map(num => (
              <button key={num} onClick={() => setLocalFilters({...localFilters, beds: num})} className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${localFilters.beds === num ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}>
                {num === 0 ? 'Any' : `${num}+`}
              </button>
            ))}
          </div>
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