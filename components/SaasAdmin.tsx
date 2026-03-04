
"use client";

import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Tenant, BillingProfile } from '../types';
import { Plus, X, Loader2, Search, TrendingUp, Users, Building2, Crown, Check, ArrowRight, ShieldAlert, LayoutDashboard, Wallet, ExternalLink, RefreshCw } from 'lucide-react';

const TIERS = [
  { id: 'solo', name: 'Solo Agent', price: 49, description: 'Perfect for individual agents.', features: ['Personal Website', 'Basic CRM', '5 Listings'], icon: Users, color: 'bg-blue-500', textColor: 'text-blue-500', gradient: 'from-blue-500 to-cyan-400' },
  { id: 'team', name: 'Lead Agent', price: 199, description: 'For high-performing teams.', features: ['Team Management', 'AI Lead Gen', 'Unlimited Listings'], icon: TrendingUp, color: 'bg-emerald-500', textColor: 'text-emerald-500', gradient: 'from-emerald-500 to-teal-400' },
  { id: 'brokerage', name: 'Brokerage', price: 499, description: 'Complete firm infrastructure.', features: ['Multi-Office', 'Compliance Tools', 'API Access'], icon: Building2, color: 'bg-purple-500', textColor: 'text-purple-500', gradient: 'from-purple-600 to-indigo-500' },
  { id: 'luxury', name: 'Luxury Estate', price: 999, description: 'For multi-million dollar assets.', features: ['Private Security', 'Concierge Onboarding', 'AI Interior Staging'], icon: Crown, color: 'bg-amber-500', textColor: 'text-amber-500', gradient: 'from-amber-400 via-orange-400 to-amber-600' }
];

export const SaasAdmin = ({ onExit }: { onExit: () => void }) => {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [creationStep, setCreationStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [selectedTierId, setSelectedTierId] = useState<string>('solo');
  const [newName, setNewName] = useState('');
  const [newSubdomain, setNewSubdomain] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#2563eb');
  const [secondaryColor, setSecondaryColor] = useState('#10b981');

  useEffect(() => { fetchTenants(); }, []);

  const fetchTenants = async () => {
    try {
      setPageLoading(true);
      const snap = await getDocs(collection(db, 'tenants'));
      setTenants(snap.docs.map(d => ({ id: d.id, ...d.data() } as Tenant)));
    } finally { setPageLoading(false); }
  };

  const handleCreateTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const tier = TIERS.find(t => t.id === selectedTierId) || TIERS[0];
    try {
      const newTenant: Omit<Tenant, 'id'> = {
        name: newName,
        subdomain: newSubdomain.toLowerCase().replace(/[^a-z0-9-]/g, ''),
        domain: '',
        primaryColor,
        secondaryColor,
        billing: { planName: tier.name, initialFee: tier.price * 2, recurringFee: tier.price, currency: 'USD', startDate: new Date().toISOString(), nextPaymentDate: new Date().toISOString(), status: 'active' },
        uiOverrides: {},
        createdAt: new Date().toISOString()
      };
      await addDoc(collection(db, 'tenants'), newTenant);
      window.location.search = `?tenant=${newSubdomain.toLowerCase()}`;
    } finally { setLoading(false); }
  };

  if (pageLoading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-500" /></div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-6 overflow-y-auto">
      <nav className="max-w-7xl mx-auto flex justify-between items-center mb-10 bg-slate-900/50 p-6 rounded-[2rem] border border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20"><LayoutDashboard className="w-6 h-6 text-white" /></div>
          <h1 className="text-2xl font-black text-white">SaaS Master Control</h1>
        </div>
        <div className="flex gap-4">
          <button onClick={onExit} className="px-6 py-3 rounded-2xl font-bold text-slate-400 hover:text-white">Exit Admin</button>
          <button onClick={() => { setShowCreate(true); setCreationStep(1); }} className="bg-emerald-500 text-white px-8 py-3 rounded-2xl font-black flex items-center gap-2 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-all"><Plus className="w-5 h-5" /> Create Business</button>
        </div>
      </nav>

      {/* Admin stats and lists would go here - simplified for brevity */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
         {TIERS.map(tier => (
            <div key={tier.id} className="bg-slate-900 border border-white/5 p-6 rounded-3xl">
               <tier.icon className={`w-8 h-8 ${tier.textColor} mb-4`} />
               <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{tier.name}</p>
               <p className="text-2xl font-black text-white mt-1">${tier.price}/mo</p>
            </div>
         ))}
      </div>
      
      {/* Creation Modal */}
      {showCreate && (
         <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-6">
            <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] w-full max-w-lg overflow-hidden flex flex-col shadow-2xl">
               <div className="p-8 border-b border-white/5 flex justify-between items-center">
                  <h3 className="text-xl font-black text-white">Launch New Tenant</h3>
                  <button onClick={() => setShowCreate(false)} className="text-slate-500"><X /></button>
               </div>
               <form onSubmit={handleCreateTenant} className="p-8 space-y-6">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Business Name</label>
                    <input type="text" value={newName} onChange={e => setNewName(e.target.value)} required className="w-full bg-black/20 border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-emerald-500" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Subdomain</label>
                    <input type="text" value={newSubdomain} onChange={e => setNewSubdomain(e.target.value)} required className="w-full bg-black/20 border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-emerald-500" />
                  </div>
                  <button type="submit" className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black shadow-xl shadow-emerald-500/10">Launch Agency</button>
               </form>
            </div>
         </div>
      )}
    </div>
  );
};
