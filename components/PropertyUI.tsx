
import React, { useState } from 'react';
import { Heart, X, Info, Calendar, SlidersHorizontal, MapPin, Sparkles, Send, CheckCircle2, Inbox } from 'lucide-react';
import { Listing } from '../types';
import { getListingInsights } from '../services/geminiService';

export const ListingCard: React.FC<{ 
  listing: Listing, 
  onSave: (id: string) => void, 
  saved: boolean, 
  onOpen: (l: Listing) => void 
}> = ({ listing, onSave, saved, onOpen }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 group cursor-pointer hover:border-emerald-500/30 transition-all" onClick={() => onOpen(listing)}>
    <div className="relative aspect-[4/3]">
      <img src={listing.images[0]} alt={listing.address} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <button 
        onClick={(e) => { e.stopPropagation(); onSave(listing.id); }}
        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${saved ? 'bg-red-500 text-white' : 'bg-black/20 text-white hover:bg-black/40'}`}
      >
        <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
      </button>
      <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-slate-900 border border-slate-100">
        {listing.type}
      </div>
    </div>
    <div className="p-4">
      <div className="flex justify-between items-start mb-1">
        <h3 className="text-xl font-bold text-slate-900">${listing.price.toLocaleString()}</h3>
        <div className="flex gap-2 text-xs font-medium text-slate-400">
          <span>{listing.beds} bds</span>
          <span>•</span>
          <span>{listing.baths} ba</span>
        </div>
      </div>
      <p className="text-sm text-slate-500 truncate">{listing.address}</p>
      <div className="flex justify-between items-center mt-2">
         <p className="text-xs text-slate-400">{listing.sqft.toLocaleString()} sqft</p>
         <p className="text-[10px] font-bold text-emerald-600 uppercase bg-emerald-50 px-2 py-0.5 rounded-full">{listing.stories} story</p>
      </div>
    </div>
  </div>
);

export const ListingDetails: React.FC<{ 
  listing: Listing, 
  onInquire: (id: string) => void,
  isInquired: boolean,
  onClose: () => void 
}> = ({ listing, onInquire, isInquired, onClose }) => {
  const [query, setQuery] = useState('');
  const [insights, setInsights] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  const askAI = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const result = await getListingInsights(listing, query);
    setInsights(result);
    setLoading(false);
  };

  const handleInquiry = () => {
    onInquire(listing.id);
    setInquirySuccess(true);
    setTimeout(() => setInquirySuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-[110] bg-white flex flex-col animate-in fade-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-slate-100">
        <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 rounded-full"><X /></button>
        <h3 className="font-black text-sm uppercase tracking-widest text-slate-400">Listing Detail</h3>
        <div className="w-10" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24 bg-slate-50/30">
        <div className="aspect-video w-full bg-slate-100">
          <img src={listing.images[0]} className="w-full h-full object-cover" />
        </div>

        <div className="p-6 space-y-8 max-w-2xl mx-auto">
          <section className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900">${listing.price.toLocaleString()}</h2>
            <div className="flex gap-4 text-sm font-bold text-slate-400 uppercase tracking-tighter">
              <span>{listing.beds} Bedrooms</span>
              <span>•</span>
              <span>{listing.baths} Bathrooms</span>
              <span>•</span>
              <span>{listing.sqft.toLocaleString()} Sqft</span>
            </div>
            <p className="text-slate-500 text-lg flex items-center gap-1"><MapPin className="w-4 h-4 text-emerald-500" /> {listing.address}</p>
          </section>

          <div className="bg-gradient-to-br from-blue-600 to-emerald-500 rounded-3xl p-6 text-white shadow-xl shadow-emerald-100 relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-100" />
                <h4 className="font-black uppercase text-xs tracking-widest text-emerald-500 bg-white px-2 py-1 rounded-lg">AI Concierge</h4>
              </div>
              <p className="text-sm font-medium leading-relaxed opacity-90">Ask me anything about this listing. I scan the data to provide instant details.</p>
              
              <div className="bg-white/10 rounded-2xl p-2 flex gap-2 border border-white/20">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Is there a backyard?"
                  className="bg-transparent border-none focus:ring-0 text-white placeholder:text-emerald-100/60 flex-1 text-sm font-bold px-3 outline-none"
                />
                <button onClick={askAI} disabled={loading} className="bg-white text-emerald-600 p-2 rounded-xl hover:bg-emerald-50 transition-colors shadow-lg">
                  {loading ? <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" /> : <Send className="w-5 h-5" />}
                </button>
              </div>

              {insights && (
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 text-sm font-medium border border-white/10 animate-in fade-in zoom-in duration-300">
                  {insights}
                </div>
              )}
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          </div>

          <section className="space-y-4">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">About this home</h4>
            <p className="text-slate-600 leading-relaxed text-sm font-medium">{listing.description}</p>
          </section>

          <section className="space-y-4">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Key Features</h4>
            <div className="grid grid-cols-2 gap-3">
              {listing.features.map(f => (
                <div key={f} className="flex items-center gap-2 text-sm font-bold text-slate-700 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {f}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <footer className="p-6 bg-white border-t border-slate-100 flex gap-4 shrink-0 max-w-2xl mx-auto w-full">
        <button className="flex-1 bg-slate-50 text-slate-900 border border-slate-200 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-slate-100 transition-all">
          <Calendar className="w-5 h-5" /> Schedule
        </button>
        <button 
          onClick={handleInquiry}
          disabled={isInquired || inquirySuccess}
          className={`flex-1 py-4 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 ${
            inquirySuccess ? 'bg-emerald-500 text-white shadow-emerald-200' : 
            isInquired ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none' : 
            'bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-emerald-100 hover:brightness-110 active:scale-95'
          }`}
        >
          {inquirySuccess ? <><CheckCircle2 className="w-5 h-5" /> Inquired</> : isInquired ? <><Inbox className="w-5 h-5" /> Already Inquired</> : 'Inquire Now'}
        </button>
      </footer>
    </div>
  );
};
