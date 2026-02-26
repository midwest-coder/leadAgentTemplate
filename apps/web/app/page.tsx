
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Home, Building2, ExternalLink, Settings } from 'lucide-react';
import { AppRole, Tenant } from '../types';
import { auth, db } from '@repo/api';
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";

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

  if (!tenant) return null; // Handled by HomeRoot redirect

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
                <ListingCard key={listing.id} listing={listing} onSave={() => { }} saved={false} onOpen={() => { }} />
              ))}
            </div>
          </div>
        )}
        {activeTab === 'dash' && accountRole === AppRole.AGENT && (
          <div className="p-6 h-full overflow-y-auto">
            <AgentDashboard onViewProfile={() => { }} agentName={user?.displayName} />
          </div>
        )}
        {/* Additional tabs like schedule, leads, etc follow the same pattern */}
      </div>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} role={accountRole} />
    </div>
  );
};

export default function HomeRoot() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingTenant, setCheckingTenant] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tenantParam = params.get('tenant');

    // If no tenant is specified in the URL or via subdomain logic, redirect to marketing
    if (!tenantParam) {
      router.push('/marketing');
    } else {
      setCheckingTenant(false);
    }

    if (params.get('admin') === 'true') setIsAdmin(true);
  }, [router]);

  if (checkingTenant) {
    return <div className="h-screen w-full bg-primary flex items-center justify-center"><div className="w-10 h-10 border-2 border-secondary border-t-transparent rounded-full animate-spin" /></div>;
  }

  if (isAdmin) {
    router.push('/admin/clients');
    return null;
  }

  return (
    <TenantProvider>
      <TenantApp onOpenAdmin={() => router.push('/admin/clients')} />
    </TenantProvider>
  );
}
