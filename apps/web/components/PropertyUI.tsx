
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Heart, X, Info, Calendar, SlidersHorizontal, MapPin, Sparkles, Send, CheckCircle2, Inbox, Calculator, DollarSign, Percent, ChevronDown, Share2, Link as LinkIcon, MessageSquare, Trash2 } from 'lucide-react';
import { Listing } from '../types';
import { getListingInsights } from '../services/geminiService';

// Average Property Tax Rates by State (approximate percentages)
const STATE_TAX_RATES: Record<string, number> = {
  'AL': 0.41, 'AK': 1.19, 'AZ': 0.62, 'AR': 0.62, 'CA': 0.76, 'CO': 0.49, 'CT': 2.14, 'DE': 0.56, 
  'FL': 0.89, 'GA': 0.90, 'HI': 0.28, 'ID': 0.63, 'IL': 2.27, 'IN': 0.81, 'IA': 1.57, 'KS': 1.41, 
  'KY': 0.86, 'LA': 0.55, 'ME': 1.30, 'MD': 1.09, 'MA': 1.23, 'MI': 1.54, 'MN': 1.12, 'MS': 0.81, 
  'MO': 0.97, 'MT': 0.84, 'NE': 1.77, 'NV': 0.60, 'NH': 2.18, 'NJ': 2.49, 'NM': 0.80, 'NY': 1.72, 
  'NC': 0.80, 'ND': 0.99, 'OH': 1.57, 'OK': 0.90, 'OR': 0.97, 'PA': 1.58, 'RI': 1.63, 'SC': 0.57, 
  'SD': 1.31, 'TN': 0.71, 'TX': 1.80, 'UT': 0.63, 'VT': 1.90, 'VA': 0.82, 'WA': 0.94, 'WV': 0.58, 
  'WI': 1.85, 'WY': 0.61, 'DC': 0.56
};

const MortgageCalculator = ({ price }: { price: number }) => {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [state, setState] = useState('CO');

  const calculations = useMemo(() => {
    const downPayment = price * (downPaymentPercent / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = term * 12;
    
    // Principal and Interest
    const principalAndInterest = (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -numberOfPayments));
    
    // Estimated Tax (Monthly)
    const annualTaxRate = STATE_TAX_RATES[state] || 1.0;
    const propertyTax = (price * (annualTaxRate / 100)) / 12;
    
    // Estimated Insurance (0.35% estimate)
    const homeInsurance = (price * 0.0035) / 12;

    const total = principalAndInterest + propertyTax + homeInsurance;

    return {
      downPayment,
      loanAmount,
      principalAndInterest,
      propertyTax,
      homeInsurance,
      total
    };
  }, [price, downPaymentPercent, interestRate, term, state]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200 shadow-sm text-emerald-600">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-black text-slate-900 text-lg">Mortgage Calculator</h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Est. Monthly Payment</p>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Result Header */}
        <div className="text-center">
          <span className="text-5xl font-black text-slate-900 tracking-tight">
            ${Math.round(calculations.total).toLocaleString()}
          </span>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">/ month</p>
        </div>

        {/* Inputs */}
        <div className="space-y-6">
          {/* State Selector */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Location & Tax Laws</label>
            <div className="relative">
              <select 
                value={state} 
                onChange={(e) => setState(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 font-bold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {Object.keys(STATE_TAX_RATES).sort().map(s => (
                  <option key={s} value={s}>{s} - {STATE_TAX_RATES[s]}% Avg Tax</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Down Payment */}
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Down Payment</label>
              <div className="text-right">
                <span className="text-sm font-black text-slate-900">${Math.round(calculations.downPayment).toLocaleString()}</span>
                <span className="text-xs font-medium text-slate-400 ml-1">({downPaymentPercent}%)</span>
              </div>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              step="1"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Interest Rate</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  step="0.1"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-4 pr-8 font-bold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Percent className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Loan Term</label>
              <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-200">
                <button 
                  onClick={() => setTerm(30)}
                  className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${term === 30 ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}
                >
                  30 Yr
                </button>
                <button 
                  onClick={() => setTerm(15)}
                  className={`flex-1 py-2 text-xs font-black rounded-xl transition-all ${term === 15 ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}
                >
                  15 Yr
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-slate-50 rounded-2xl p-4 space-y-3 border border-slate-100">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="font-medium text-slate-600">Principal & Interest</span>
            </div>
            <span className="font-black text-slate-900">${Math.round(calculations.principalAndInterest).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="font-medium text-slate-600">Property Tax ({STATE_TAX_RATES[state]}%)</span>
            </div>
            <span className="font-black text-slate-900">${Math.round(calculations.propertyTax).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-400" />
              <span className="font-medium text-slate-600">Home Insurance</span>
            </div>
            <span className="font-black text-slate-900">${Math.round(calculations.homeInsurance).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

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
  onInquire?: (id: string) => void,
  onSchedule?: (l: Listing) => void,
  isInquired: boolean,
  onClose: () => void,
  onSave?: (id: string) => void,
  isSaved?: boolean
}> = ({ listing, onInquire, onSchedule, isInquired, onClose, onSave, isSaved }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'ai'>('details');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Hello! I'm your AI Concierge for this property. I've analyzed the listing data—what would you like to know?" }
  ]);

  const askAI = async () => {
    if (!query.trim()) return;
    const userMsg = query;
    setQuery('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    
    const result = await getListingInsights(listing, userMsg);
    setChatHistory(prev => [...prev, { role: 'ai', text: result }]);
    setLoading(false);
  };

  useEffect(() => {
    if (activeTab === 'ai') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, activeTab]);

  const handleInquiryToggle = () => {
    if (!onInquire) return;
    if (isInquired) {
      // Removing inquiry: skip success state
      onInquire(listing.id);
      setInquirySuccess(false);
    } else {
      // Adding inquiry: show success
      onInquire(listing.id);
      setInquirySuccess(true);
      setTimeout(() => setInquirySuccess(false), 3000);
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}?share=${listing.id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="fixed inset-0 z-[110] bg-white flex flex-col animate-in fade-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 flex flex-col">
        <div className="px-4 py-4 flex items-center justify-between">
          <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 rounded-full"><X /></button>
          <div className="flex items-center gap-2">
            {onSave && (
              <button 
                onClick={() => onSave(listing.id)} 
                className={`p-2 rounded-full transition-colors ${isSaved ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            )}
            <button 
              onClick={handleShare}
              className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors relative"
            >
              {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Share2 className="w-5 h-5" />}
              {copied && <span className="absolute top-10 right-0 bg-slate-900 text-white text-[10px] py-1 px-2 rounded-lg font-bold">Link Copied</span>}
            </button>
          </div>
        </div>
        
        <div className="px-4 flex gap-6">
          <button 
            onClick={() => setActiveTab('details')}
            className={`pb-3 text-sm font-black uppercase tracking-widest relative transition-colors ${activeTab === 'details' ? 'text-slate-900' : 'text-slate-400'}`}
          >
            Details
            {activeTab === 'details' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-900" />}
          </button>
          <button 
            onClick={() => setActiveTab('ai')}
            className={`pb-3 text-sm font-black uppercase tracking-widest relative transition-colors ${activeTab === 'ai' ? 'text-emerald-600' : 'text-slate-400'}`}
          >
            <span className="flex items-center gap-1"><Sparkles className="w-4 h-4" /> AI Concierge</span>
            {activeTab === 'ai' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600" />}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar bg-slate-50/30 flex flex-col">
        {activeTab === 'details' ? (
          <div className="pb-24">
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

              <section>
                 <MortgageCalculator price={listing.price} />
              </section>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col h-full bg-slate-50 relative">
             <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-4">
                {chatHistory.map((msg, i) => (
                   <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm ${
                         msg.role === 'user' 
                         ? 'bg-slate-900 text-white rounded-br-none' 
                         : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                      }`}>
                         {msg.text}
                      </div>
                   </div>
                ))}
                {loading && (
                   <div className="flex justify-start">
                      <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-slate-100 shadow-sm flex gap-1">
                         <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" />
                         <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce delay-100" />
                         <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce delay-200" />
                      </div>
                   </div>
                )}
                <div ref={chatEndRef} />
             </div>
             
             <div className="p-4 bg-white border-t border-slate-100 relative z-20">
               <div className="flex gap-2 relative">
                 <input 
                   type="text" 
                   value={query}
                   onChange={(e) => setQuery(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && askAI()}
                   placeholder="Ask about HOA, nearby schools..."
                   className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-4 pr-12 py-3.5 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500"
                 />
                 <button 
                   onClick={askAI} 
                   disabled={loading || !query.trim()} 
                   className="absolute right-2 top-2 bottom-2 aspect-square bg-emerald-500 text-white rounded-xl flex items-center justify-center hover:bg-emerald-600 transition-colors disabled:opacity-50 disabled:hover:bg-emerald-500"
                 >
                   <Send className="w-4 h-4" />
                 </button>
               </div>
             </div>
          </div>
        )}
      </div>

      <footer className="p-6 bg-white border-t border-slate-100 flex gap-4 shrink-0 max-w-2xl mx-auto w-full relative z-30">
        <button 
          onClick={() => { onClose(); if(onSchedule) onSchedule(listing); }}
          className="flex-1 bg-slate-50 text-slate-900 border border-slate-200 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-slate-100 transition-all"
        >
          <Calendar className="w-5 h-5" /> Schedule
        </button>
        {onInquire ? (
          <button 
            onClick={handleInquiryToggle}
            className={`flex-1 py-4 rounded-2xl font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 ${
              inquirySuccess ? 'bg-emerald-500 text-white shadow-emerald-200' : 
              isInquired ? 'bg-red-50 text-red-500 border border-red-100 shadow-none hover:bg-red-100' : 
              'bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-emerald-100 hover:brightness-110 active:scale-95'
            }`}
          >
            {inquirySuccess ? <><CheckCircle2 className="w-5 h-5" /> Sent</> : isInquired ? <><X className="w-5 h-5" /> Remove</> : 'Inquire Now'}
          </button>
        ) : (
          <button 
            disabled
            className={`flex-1 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 cursor-default ${
               isInquired ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-50 text-slate-400 border border-slate-200'
            }`}
          >
            {isInquired ? <><CheckCircle2 className="w-5 h-5" /> Client Inquired</> : 'View Only'}
          </button>
        )}
      </footer>
    </div>
  );
};

export const SharedListingView: React.FC<{ listing: Listing }> = ({ listing }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
       <header className="p-4 bg-white border-b border-slate-100 sticky top-0 z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-lg flex items-center justify-center text-white">
               <MapPin className="w-5 h-5" />
             </div>
             <span className="font-black tracking-tight text-slate-900">EstatePro View</span>
          </div>
          <a href="/" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">View All Listings</a>
       </header>
       <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className="max-w-4xl mx-auto bg-white shadow-xl min-h-screen">
            <div className="aspect-video w-full bg-slate-100">
              <img src={listing.images[0]} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 space-y-8">
               <section className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900">${listing.price.toLocaleString()}</h2>
                <div className="flex gap-4 text-base font-bold text-slate-400 uppercase tracking-tighter">
                  <span>{listing.beds} Beds</span>
                  <span>•</span>
                  <span>{listing.baths} Baths</span>
                  <span>•</span>
                  <span>{listing.sqft.toLocaleString()} Sqft</span>
                </div>
                <p className="text-slate-600 text-xl flex items-center gap-2 pt-2"><MapPin className="w-5 h-5 text-emerald-500" /> {listing.address}</p>
              </section>

              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                 <h3 className="font-black text-slate-900 mb-2 uppercase tracking-widest text-xs">Description</h3>
                 <p className="text-slate-600 leading-relaxed">{listing.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 {listing.features.map(f => (
                   <div key={f} className="p-4 border border-slate-100 rounded-xl flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                      <span className="font-bold text-slate-700 text-sm">{f}</span>
                   </div>
                 ))}
              </div>

              <section>
                 <MortgageCalculator price={listing.price} />
              </section>
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100 text-center">
               <p className="font-bold text-slate-500 mb-4">Interested in this property?</p>
               <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-transform">Contact Agent</button>
            </div>
          </div>
       </div>
    </div>
  );
};
