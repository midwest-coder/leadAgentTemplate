
import React, { useState } from 'react';
import { Target, SlidersHorizontal, ChevronRight, Bell, Sparkles, TrendingUp, User, Inbox, MapPin, X, Users, ChevronLeft, MessageCircle, Mail } from 'lucide-react';
import { Lead, ClientProfile, Listing } from '../types';
import { generateLeads } from '../services/geminiService';
import { ListingDetails } from './PropertyUI';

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
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  if (selectedClient) {
    return (
      <div className="fixed inset-0 z-40 bg-slate-50 flex flex-col animate-in slide-in-from-right duration-300 pt-20 pb-24">
        <header className="px-6 py-4 flex items-center gap-3 shrink-0">
          <button onClick={() => setSelectedClient(null)} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h3 className="font-black text-slate-900 text-lg tracking-tight">Client Profile</h3>
        </header>

        <div className="flex-1 overflow-y-auto px-6 space-y-8 no-scrollbar pb-8">
          {/* Profile Header */}
          <div className="flex flex-col items-center text-center space-y-4 pt-2">
            <div className="w-32 h-32 rounded-[2.5rem] bg-slate-100 border-4 border-white shadow-2xl overflow-hidden shadow-emerald-500/10">
              <img src={selectedClient.photoURL || getPlaceholder(selectedClient.id || selectedClient.uid)} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{selectedClient.displayName || selectedClient.name}</h2>
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">Active Buyer</span>
              </div>
            </div>
          </div>

          {/* Contact Actions */}
          <div className="flex gap-4">
            <button className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-slate-200 flex items-center justify-center gap-2 active:scale-95 transition-all hover:brightness-110">
              <MessageCircle className="w-4 h-4" /> Message
            </button>
            <button className="flex-1 bg-white text-slate-900 border border-slate-200 py-4 rounded-2xl font-black text-sm shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-slate-50">
              <Mail className="w-4 h-4" /> Email
            </button>
          </div>

          {/* Stats/Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Budget</p>
              <p className="text-2xl font-black text-slate-900 tracking-tight">$1.2M</p>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Timeline</p>
              <p className="text-2xl font-black text-slate-900 tracking-tight">ASAP</p>
            </div>
          </div>

          {/* Contact Info */}
           <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
               <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Contact Information</h4>
               <div className="space-y-3">
                   <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50">
                       <Mail className="w-4 h-4 text-slate-400" />
                       <span className="text-sm font-bold text-slate-700">{selectedClient.email}</span>
                   </div>
               </div>
           </div>

          {/* Inquiries */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              Inquired Properties <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full text-[10px]">{(selectedClient.inquiredListings || []).length}</span>
            </h4>
            
            {(selectedClient.inquiredListings || []).length > 0 ? (
              <div className="space-y-3">
                {selectedClient.inquiredListings.map((id: string) => {
                  const listing = listings.find(l => l.id === id);
                  if (!listing) return null;
                  return (
                    <div 
                      key={id} 
                      onClick={() => setSelectedListing(listing)}
                      className="bg-white p-4 rounded-[2rem] border border-slate-200 shadow-sm cursor-pointer hover:border-emerald-500 transition-all group active:scale-[0.98]"
                    >
                      <div className="flex gap-4">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-slate-100 relative shadow-inner">
                          <img src={listing.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[8px] font-black px-2 py-0.5 rounded-lg shadow-md">NEW</div>
                        </div>
                        <div className="flex-1 flex flex-col justify-center min-w-0">
                          <h5 className="text-lg font-black text-slate-900 leading-tight mb-1">${listing.price.toLocaleString()}</h5>
                          <p className="text-xs font-bold text-slate-400 mb-3 truncate">{listing.address}</p>
                          <div className="flex items-center gap-2">
                            <span className="bg-emerald-50 text-emerald-600 text-[10px] font-black px-3 py-1.5 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-colors">View Details</span>
                          </div>
                        </div>
                        <div className="flex items-center text-slate-300 pr-2">
                          <ChevronRight className="w-5 h-5 group-hover:text-emerald-500 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-12 text-center bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200">
                <p className="text-xs font-bold text-slate-400">No active inquiries</p>
              </div>
            )}
          </div>
        </div>

        {selectedListing && (
          <div className="fixed inset-0 z-[110] bg-white">
            <ListingDetails 
              listing={selectedListing}
              // onInquire is intentionally undefined to disable inquiry removal/toggle for agents
              isInquired={true}
              onClose={() => setSelectedListing(null)}
              onSave={() => {}}
              isSaved={false}
            />
          </div>
        )}
      </div>
    );
  }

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
              className="bg-white border border-slate-200 rounded-[2rem] p-5 shadow-sm hover:border-emerald-500/30 transition-all flex items-center gap-4 group cursor-pointer active:scale-[0.98]"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100">
                <img 
                  src={client.photoURL || getPlaceholder(client.id || client.uid)} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-black text-slate-900 truncate">{client.displayName || client.name || "Unnamed Client"}</h3>
                  {client.inquiredListings && client.inquiredListings.length > 0 && (
                    <span className="bg-emerald-100 text-emerald-600 text-[8px] font-black px-2 py-0.5 rounded-full uppercase shrink-0">New Inquiry</span>
                  )}
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter truncate">
                  {client.email || "No Email"}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all shrink-0" />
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
