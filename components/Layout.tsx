
import React from 'react';
import { Home, Search, Heart, User, LayoutDashboard, MessageCircle, Users, Target } from 'lucide-react';
import { AppRole } from '../types';

export const TopNav = ({ role, onProfileClick, onInboxClick, user, brandData, hasUnread, activeTab }: { 
  role: AppRole, 
  onProfileClick: () => void,
  onInboxClick?: () => void,
  user: any,
  brandData?: any,
  hasUnread?: boolean,
  activeTab?: string
}) => {
  const brandName = brandData?.displayName || "Shantih Fouts";
  const isMessagesActive = activeTab === 'messages';
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0">
            <Home className="w-6 h-6 stroke-[2.5px]" />
          </div>
          <div className="flex flex-col -space-y-0.5">
            <h1 className="text-lg font-black tracking-tighter text-slate-900 leading-tight">{brandName}</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Real Estate Expert</p>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-1 sm:gap-2">
            {onInboxClick && (
              <button 
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onInboxClick();
                }}
                className={`p-2.5 transition-all relative group rounded-xl ${isMessagesActive ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}
                aria-label="Messages"
              >
                <MessageCircle className={`w-6 h-6 transition-transform ${isMessagesActive ? 'stroke-[2.5px] scale-110' : 'group-hover:scale-110'}`} />
                {hasUnread && (
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white animate-pulse"></span>
                )}
              </button>
            )}
            <button 
              onClick={onProfileClick}
              className="w-10 h-10 rounded-xl border border-slate-200 shadow-sm overflow-hidden ring-2 ring-transparent hover:ring-emerald-500/20 transition-all ml-1"
            >
              <img 
                src={user.photoURL || `https://api.dicebear.com/7.x/identicon/svg?seed=${user.uid}&backgroundColor=f1f5f9`} 
                alt="Profile" 
                className="w-full h-full object-cover" 
              />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export const BottomNav = ({ activeTab, setActiveTab, role }: { activeTab: string, setActiveTab: (t: string) => void, role: AppRole }) => {
  // Removed 'messages' from here to unify access through the TopNav icon
  const tabs = role === AppRole.CLIENT ? [
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'saved', icon: Heart, label: 'Saved' },
    { id: 'agent', icon: User, label: 'Agent' }
  ] : [
    { id: 'dash', icon: LayoutDashboard, label: 'Dash' },
    { id: 'clients', icon: Users, label: 'Clients' },
    { id: 'leads', icon: Target, label: 'Leads' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-slate-100 shadow-xl">
      <div className="max-w-lg mx-auto px-6 py-3 flex justify-between items-center pb-8 lg:pb-3">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${activeTab === tab.id ? 'text-emerald-600 scale-110' : 'text-slate-400'}`}
          >
            <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? 'stroke-[2.5px]' : 'stroke-2'}`} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
