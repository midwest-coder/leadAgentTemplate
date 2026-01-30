
import React, { useState } from 'react';
import { Target, SlidersHorizontal, ChevronRight, Bell, Sparkles, TrendingUp, User, Inbox, MapPin, X, Users } from 'lucide-react';
import { Lead, ClientProfile, Listing } from '../types';
import { generateLeads } from '../services/geminiService';

const getPlaceholder = (seed: string) => `https://api.dicebear.com/7.x/identicon/svg?seed=${seed}&backgroundColor=f1f5f9`;

export const AgentDashboard = ({ onViewProfile, agentName }: { onViewProfile: () => void, agentName?: string }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Morning, {agentName?.split(' ')[0] || "Agent"}</h2>
        <p className="text-slate-400 font-medium">Market trends are looking positive this week.</p>
      </div>
      <div className="flex gap-2">
        <button onClick={onViewProfile} className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-400 hover:bg-slate-50 transition-colors">
          <User className="w-6 h-6" />
        </button>
        <button className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-400 relative hover:bg-slate-50 transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute top-3 right-3 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="bg-gradient-to-br from-blue-600 to-emerald-600 p-6 rounded-[2.5rem] text-white shadow-xl shadow-emerald-100">
        <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-50">Career Volume</h4>
        <p className="text-3xl font-black mt-1">$258M</p>
        <div className="flex items-center gap-1 text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full mt-2 inline-flex">
          <TrendingUp className="w-3 h-3" /> Denver Top 1%
        </div>
      </div>
      <div className="bg-white p-6 rounded-[2.5rem] text-slate-900 shadow-sm border border-slate-100">
        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Denver Active</h4>
        <p className="text-3xl font-black mt-1 text-slate-900">12</p>
        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full mt-2 inline-block">3 Pending</span>
      </div>
    </div>

    <div className="bg-white rounded-[2.5rem] border border-slate-100 p-6 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-black text-lg text-slate-900">Recent Activity</h3>
        <button className="text-emerald-600 font-bold text-xs uppercase tracking-widest">View All</button>
      </div>
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-3xl transition-colors cursor-pointer group">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
               <img 
                 src={getPlaceholder(`user_${i+100}`)} 
                 alt="Avatar" 
                 className="w-full h-full object-cover" 
               />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-black text-slate-900">{i === 1 ? 'Sarah Johnson' : i === 2 ? 'Michael Chen' : 'David Miller'}</h4>
              <p className="text-[11px] text-slate-400 font-medium">{i === 1 ? 'Viewing Larimer Lofts' : 'New Saved Search'}</p>
            </div>
            <span className="text-[10px] font-bold text-slate-300">{i * 5}m ago</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const ClientList = ({ clients, listings }: { clients: any[], listings: Listing[] }) => {
  const [selectedClient, setSelectedClient] = useState<any | null>(null);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative pb-10">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Your Clients</h2>
        <button className="p-3 bg-white text-slate-400 border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 transition-all">
          <SlidersHorizontal className="w-5 h-5" />
        </button>
      </div>
      
      <div className="space-y-4">
        {clients && clients.length > 0 ? (
          clients.map(client => (
            <div 
              key={client.id} 
              onClick={() => setSelectedClient(client)}
              className="bg-white border border-slate-200 rounded-[2rem] p-5 shadow-sm hover:border-emerald-500/30 transition-all flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100">
                <img 
                  src={client.photoURL || getPlaceholder(client.id || client.uid)} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-black text-slate-900">{client.displayName || client.name || "Unnamed Client"}</h3>
                  {client.inquiredListings && client.inquiredListings.length > 0 && (
                    <span className="bg-emerald-100 text-emerald-600 text-[8px] font-black px-2 py-0.5 rounded-full uppercase">New Inquiry</span>
                  )}
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                  {client.email || "No Email"}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
            </div>
          ))
        ) : (
          <div className="py-20 text-center space-y-4 bg-white rounded-[2.5rem] border border-slate-100">
             <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
               <Users className="w-8 h-8 text-slate-200" />
             </div>
             <div className="space-y-1">
               <p className="text-sm font-black text-slate-900 uppercase tracking-widest">No Clients Yet</p>
               <p className="text-xs text-slate-400 font-medium">As users sign up, they will appear here in your CRM.</p>
             </div>
          </div>
        )}
      </div>

      {selectedClient && (
        <div className="fixed inset-0 z-[150] bg-black/40 backdrop-blur-sm flex items-end justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl animate-in slide-in-from-bottom duration-300 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden">
                   <img src={selectedClient.photoURL || getPlaceholder(selectedClient.id || selectedClient.uid)} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 leading-tight">{selectedClient.displayName || selectedClient.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Activity Detail</p>
                </div>
              </div>
              <button onClick={() => setSelectedClient(null)} className="p-2 bg-slate-50 text-slate-400 rounded-full hover:bg-slate-100 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              <div className="grid grid-cols-2 gap-3">
                 <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email</p>
                    <p className="text-xs font-black text-slate-900 truncate">{selectedClient.email}</p>
                 </div>
                 <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="text-xs font-black text-emerald-600 uppercase">Active</p>
                 </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Inquired Properties</h4>
                {(selectedClient.inquiredListings || []).length > 0 ? (
                  selectedClient.inquiredListings?.map((id: string) => {
                    const listing = listings.find(l => l.id === id);
                    if (!listing) return null;
                    return (
                      <div key={id} className="flex gap-4 p-4 bg-white border border-slate-100 rounded-3xl group cursor-pointer hover:shadow-md transition-all">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                          <img src={listing.images[0]} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-black text-slate-900">${listing.price.toLocaleString()}</h5>
                          <p className="text-xs text-slate-500 truncate flex items-center gap-1"><MapPin className="w-3 h-3" /> {listing.address}</p>
                          <div className="mt-2 flex items-center gap-2">
                             <span className="text-[10px] font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full uppercase">Requested Detail</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-8 text-center space-y-2 opacity-50 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No active property inquiries</p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 shrink-0 bg-slate-50/50">
               <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-sm active:scale-95 transition-all shadow-xl shadow-slate-200">Start Direct Message</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const LeadCenter = ({ leads }: { leads: Lead[] }) => {
  const [generatedLeads, setGeneratedLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const runLeadGen = async () => {
    setLoading(true);
    const result = await generateLeads("Luxury market trends, high demand areas");
    setGeneratedLeads(result);
    setLoading(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Leads</h2>
        <button onClick={runLeadGen} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-500 text-white px-4 py-2.5 rounded-2xl text-xs font-black shadow-lg shadow-emerald-100 hover:brightness-110 active:scale-95 transition-all">
          <span className="relative">
            <Sparkles className="w-4 h-4" />
          </span> AI Generate
        </button>
      </div>

      {loading && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-emerald-600 font-black text-sm uppercase tracking-widest">Scanning Market Gaps...</p>
        </div>
      )}

      <div className="space-y-4">
        {generatedLeads.map((gl, i) => (
          <div key={i} className="bg-gradient-to-br from-blue-600 to-emerald-600 rounded-[2rem] p-6 text-white shadow-xl shadow-emerald-100">
             <h4 className="text-lg font-black">{gl.name}</h4>
             <p className="text-xs text-emerald-100 font-medium mb-3">{gl.interest}</p>
             <div className="bg-white/10 rounded-xl p-4 text-xs font-bold leading-relaxed border border-white/20">
               {gl.strategy}
             </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Pipeline</h3>
        {leads.map(lead => (
          <div key={lead.id} className="bg-white border border-slate-200 rounded-[2rem] p-5 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 font-black text-lg border border-slate-100">
                {lead.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-black text-slate-900">{lead.name}</h4>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tighter">{lead.source} • {lead.interest}</p>
              </div>
            </div>
            <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${lead.status === 'New' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
              {lead.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
