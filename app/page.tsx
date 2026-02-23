
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Home, Sparkles, Building2, ExternalLink, Settings, LayoutDashboard, ArrowRight } from 'lucide-react';
import { AppRole, Tenant } from '../types';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

// Component Imports
import { SaasAdmin } from '../components/SaasAdmin';
import { TenantProvider, useTenant } from '../contexts/TenantContext';
import { AICustomizer } from '../components/AICustomizer';
import { TopNav, BottomNav } from '../components/Layout';
import { ListingCard, ListingDetails } from '../components/PropertyUI';
import { AgentDashboard, ClientList, LeadCenter } from '../components/AgentUI';
import { ScheduleView } from '../components/ScheduleUI';
import { MOCK_LISTINGS, MOCK_LEADS } from '../constants';

const getPlaceholder = (seed: string) => `https://api.dicebear.com/7.x/identicon/svg?seed=${seed}&backgroundColor=f1f5f9`;

const BusinessSelector = ({ onOpenAdmin }: { onOpenAdmin: () => void }) => {
  const [availableTenants, setAvailableTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const snap = await getDocs(collection(db, 'tenants'));
        setAvailableTenants(snap.docs.map(d => ({ id: d.id, ...d.data() } as Tenant)));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const selectTenant = (subdomain: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('tenant', subdomain);
    window.location.href = url.toString();
  };

  return (
     <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50 text-center p-8 overflow-y-auto">
        <Building2 className="w-16 h-16 text-slate-300 mb-4" />
        <h1 className="text-2xl font-black text-slate-900">Business Not Found</h1>
        <p className="text-slate-500 mt-2 max-w-md">Connect to your real estate agency to begin.</p>
        
        <div className="flex flex-col gap-3 mt-8 w-full max-w-sm">
           <button onClick={onOpenAdmin} className="w-full px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-2">
             <Settings className="w-4 h-4" /> SaaS Master Control
           </button>
        </div>

        {loading ? (
          <div className="mt-8 flex items-center gap-2 text-slate-400">
             <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
             <span className="text-xs font-bold uppercase tracking-widest">Searching Businesses...</span>
          </div>
        ) : availableTenants.length > 0 && (
          <div className="mt-8 w-full max-w-sm text-left">
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 text-center">Available Real Estate Agencies</h3>
             <div className="space-y-2">
                {availableTenants.map(t => (
                  <div 
                    key={t.id} 
                    onClick={() => selectTenant(t.subdomain)}
                    className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-2xl hover:border-emerald-500 transition-all group cursor-pointer shadow-sm"
                  >
                     <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold" style={{ backgroundImage: `linear-gradient(135deg, ${t.primaryColor}, ${t.secondaryColor})` }}>
                        {t.name.charAt(0)}
                     </div>
                     <div className="flex-1">
                        <p className="font-bold text-slate-900">{t.name}</p>
                        <p className="text-xs text-slate-400">{t.subdomain}.estatepro.ai</p>
                     </div>
                     <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
                  </div>
                ))}
             </div>
          </div>
        )}
     </div>
  );
};

const TenantApp = ({ onOpenAdmin }: { onOpenAdmin: () => void }) => {
  const { tenant, loading: tenantLoading, gradientStyle, getStyle } = useTenant();
  const [user, setUser] = useState<any>(null);
  const [accountRole, setAccountRole] = useState<AppRole>(AppRole.CLIENT);
  const [activeTab, setActiveTab] = useState('search');
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, "users", firebaseUser.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
           const data = snap.data();
           setUser({ ...firebaseUser, ...data });
           setAccountRole(data.role as AppRole);
           if (data.role === AppRole.AGENT) setActiveTab('dash');
        } else {
           setUser(firebaseUser);
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  if (tenantLoading) return <div className="h-screen w-full flex items-center justify-center bg-slate-950 text-white"><div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  if (!tenant) return <BusinessSelector onOpenAdmin={onOpenAdmin} />;

  return (
    <div className="h-[100dvh] w-full bg-slate-50 text-slate-900 flex flex-col overflow-hidden font-sans">
      <AICustomizer isEditMode={isEditMode} setEditMode={setIsEditMode} />
      
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm" style={getStyle('top-nav')}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0" style={gradientStyle}>
              <Home className="w-6 h-6 stroke-[2.5px]" />
            </div>
            <div className="flex flex-col -space-y-0.5">
              <h1 className="text-lg font-black tracking-tighter text-slate-900 leading-tight">{tenant.name}</h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Real Estate Expert</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onOpenAdmin} className="text-[10px] font-black uppercase text-slate-400 hover:text-slate-900 transition-colors hidden md:block">Switch Business</button>
            {user && (
              <div className="w-10 h-10 rounded-xl bg-slate-100 overflow-hidden border border-slate-200">
                <img src={user.photoURL || getPlaceholder(user.uid)} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 mt-16 pb-20 overflow-hidden">
        {activeTab === 'search' && (
          <div className="h-full overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_LISTINGS.map(listing => (
                <ListingCard key={listing.id} listing={listing} onSave={() => {}} saved={false} onOpen={() => {}} />
              ))}
            </div>
          </div>
        )}
        {activeTab === 'dash' && accountRole === AppRole.AGENT && (
          <div className="p-6 h-full overflow-y-auto">
            <AgentDashboard onViewProfile={() => {}} agentName={user?.displayName} />
          </div>
        )}
        {/* Additional tabs like schedule, leads, etc follow the same pattern */}
      </div>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} role={accountRole} />
    </div>
  );
};

export default function HomeRoot() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') setIsAdmin(true);
  }, []);

  if (isAdmin) {
    return <SaasAdmin onExit={() => setIsAdmin(false)} />;
  }

  return (
    <TenantProvider>
      <TenantApp onOpenAdmin={() => setIsAdmin(true)} />
    </TenantProvider>
  );
}
