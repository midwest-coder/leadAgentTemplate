
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Map as MapIcon, List as ListIcon, SlidersHorizontal, Heart, ChevronLeft, Mail, Lock, User as UserIcon, ArrowRight, Home, Sparkles, Building2, Globe, CheckCircle2, LogOut, ChevronRight, Settings, Bell, ShieldCheck, Navigation, Camera, Phone, Award, Star, TrendingUp, Inbox, MessageCircle, Eye, EyeOff, Check, X, Trash2 } from 'lucide-react';
import { AppRole, Listing, ClientProfile, Appointment, AgentAvailability } from './types';
import { MOCK_LISTINGS, MOCK_LEADS, MOCK_APPOINTMENTS } from './constants';
import { TopNav, BottomNav } from './components/Layout';
import { ListingCard, ListingDetails, SharedListingView } from './components/PropertyUI';
import { InteractiveMap } from './components/PropertyMap';
import { AgentDashboard, ClientList, LeadCenter } from './components/AgentUI';
import { ScheduleView } from './components/ScheduleUI';
import { FiltersPage } from './components/Modals';
import { ChatWindow, MessageInbox } from './components/MessagingUI';

// Firebase Imports
import { auth, db, storage } from './firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged, 
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp, onSnapshot, collection, query, where, limit, getDocs, Timestamp, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// CONFIG: Designated agent email
const DESIGNATED_AGENT_EMAIL = "ks@gmail.com"; 

const getPlaceholder = (seed: string) => `https://api.dicebear.com/7.x/identicon/svg?seed=${seed}&backgroundColor=f1f5f9`;

const AgentProfilePage = ({ agentData, onClose, isOwnProfile }: { agentData: any, onClose: () => void, isOwnProfile: boolean }) => {
  const displayPhoto = agentData?.photoURL || getPlaceholder(agentData?.id || 'agent');
  const displayName = agentData?.displayName || "Shantih Fouts";

  return (
    <div className="fixed inset-0 z-[300] bg-white flex flex-col animate-in slide-in-from-right duration-500 overflow-y-auto no-scrollbar">
      <header className="sticky top-0 z-50 p-6 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-slate-100">
        <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-1 group">
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold">Back</span>
        </button>
        <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">{displayName}</h3>
        <div className="w-12" />
      </header>

      <div className="flex-1 pb-20">
        <div className="h-48 bg-gradient-to-br from-blue-600 to-emerald-500 relative">
          <div className="absolute -bottom-16 left-8">
            <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl bg-white">
              <img src={displayPhoto} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-20 px-8 space-y-8">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">{displayName}</h1>
                <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                  <Award className="w-4 h-4" /> Elite Multi-Million Dollar Club
                </p>
              </div>
              {!isOwnProfile && (
                <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-sm shadow-xl hover:scale-105 transition-transform active:scale-95">
                  Connect
                </button>
              )}
            </div>
            <p className="text-slate-500 leading-relaxed max-w-2xl font-medium">
              Specializing in premium neighborhoods, {displayName} brings a data-driven approach to luxury real estate. With extensive experience in the local market, we facilitate exclusive residential transactions across the city's most desirable districts.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
              <p className="text-2xl font-black text-slate-900">15+</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Years Exp.</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
              <p className="text-2xl font-black text-slate-900">482</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Homes Sold</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
              <p className="text-2xl font-black text-slate-900">4.9</p>
              <div className="flex items-center justify-center gap-0.5 text-yellow-500">
                <Star className="w-3 h-3 fill-current" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfilePage = ({ user, agentBrandName, viewMode, onViewModeChange, onLogout, onClose, onViewAgentProfile }: { user: any, agentBrandName: string, viewMode: AppRole, onViewModeChange: (m: AppRole) => void, onLogout: () => void, onClose: () => void, onViewAgentProfile: () => void }) => {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const brandName = agentBrandName || "Shantih Fouts";

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && auth.currentUser) {
      setIsUploading(true);
      try {
        const fileExt = file.name.split('.').pop();
        const storageRef = ref(storage, `profiles/${auth.currentUser.uid}/profile_pic.${fileExt}`);
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        await updateProfile(auth.currentUser, { photoURL: downloadURL });
        await setDoc(doc(db, "users", auth.currentUser.uid), { photoURL: downloadURL }, { merge: true });
      } catch (err) {
        console.error("Failed to update profile picture", err);
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[250] bg-white flex flex-col animate-in slide-in-from-bottom duration-500">
      <header className="p-6 flex items-center justify-between border-b border-slate-100 shrink-0">
        <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-1 group">
          <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold">Back</span>
        </button>
        <div className="flex items-center gap-2">
           <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center text-white shadow-md">
             <Home className="w-5 h-5 stroke-[2.5px]" />
           </div>
           <h4 className="text-sm font-black tracking-tighter text-slate-900 leading-tight">{brandName}</h4>
        </div>
        <div className="w-12" />
      </header>

      <div className="flex-1 flex flex-col p-6 space-y-8 overflow-hidden">
        <div className="flex flex-col items-center text-center space-y-4 shrink-0">
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
          <div onClick={() => fileInputRef.current?.click()} className="w-28 h-28 rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl cursor-pointer hover:ring-emerald-500/50 transition-all">
            <img src={user?.photoURL || getPlaceholder(user?.uid || 'guest')} className="w-full h-full object-cover bg-slate-50" />
            {isUploading && <div className="absolute inset-0 bg-black/20 flex items-center justify-center"><div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" /></div>}
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">{user?.displayName || brandName}</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{user?.email}</p>
          </div>
        </div>

        {user?.role === AppRole.AGENT && (
          <div className="space-y-3">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">App Mode</h4>
            <div className="bg-slate-100 p-1.5 rounded-2xl flex border border-slate-200 shadow-inner">
              <button onClick={() => onViewModeChange(AppRole.CLIENT)} className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${viewMode === AppRole.CLIENT ? 'bg-white text-emerald-600 shadow-md' : 'text-slate-400'}`}>Client View</button>
              <button onClick={() => onViewModeChange(AppRole.AGENT)} className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${viewMode === AppRole.AGENT ? 'bg-white text-emerald-600 shadow-md' : 'text-slate-400'}`}>Agent View</button>
            </div>
          </div>
        )}

        <div className="pt-4 pb-8 shrink-0">
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-3 bg-red-50 text-red-600 border border-red-100 py-5 rounded-3xl font-black text-sm active:scale-[0.98] shadow-sm">
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

const SplashScreen = ({ onBegin, onLogin, agentData }: { onBegin: () => void, onLogin: () => void, agentData: any }) => {
  const brandName = agentData?.displayName || "Shantih Fouts";
  const bgImage = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000";

  return (
    <div className="fixed inset-0 z-[300] bg-slate-950 flex flex-col overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={bgImage} alt="Luxury Home" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-30">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0">
            <Home className="w-6 h-6 stroke-[2.5px]" />
          </div>
          <div className="flex flex-col -space-y-0.5">
            <h1 className="text-lg font-black tracking-tighter text-white leading-tight">{brandName}</h1>
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-none">Real Estate Expert</p>
          </div>
        </div>
        <button onClick={onLogin} className="px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-emerald-500/50 text-white font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all active:scale-95">Login</button>
      </div>

      <div className="flex-1 relative z-10 flex flex-col justify-center px-6 md:px-16 lg:px-24">
        <div className="max-w-2xl animate-in slide-in-from-left duration-700 flex flex-col items-start gap-8">
          <div className="bg-black/20 backdrop-blur-xl p-6 md:p-10 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-[11px] font-black text-white uppercase tracking-widest">Premium Market Access</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-[0.95] tracking-tight">Experience Your <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Next Chapter.</span></h2>
              <p className="text-slate-200 text-lg max-w-xl font-medium leading-relaxed">Partner with {brandName} for premium listing insights, curated neighborhood intelligence, and a tailored search experience.</p>
            </div>
            <div className="grid grid-cols-2 gap-6 max-w-md">
              {[
                { icon: Globe, label: "Live Market Maps" },
                { icon: Building2, label: "Premium Listings" },
                { icon: CheckCircle2, label: "Expert Guidance" },
                { icon: Sparkles, label: "AI Insights" }
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-100">
                  <feature.icon className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-tight">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={onBegin} className="w-[80%] group flex items-center justify-between gap-4 bg-gradient-to-r from-blue-600 to-emerald-500 text-white px-8 h-16 rounded-2xl font-black text-base shadow-xl shadow-emerald-900/20 hover:brightness-110 active:scale-95 transition-all">
            <span className="tracking-tight text-base">Begin Your Search</span>
            <div className="relative">
              <div className="absolute inset-0 bg-white/40 rounded-full animate-ping opacity-20" style={{ animationDuration: '2s' }} />
              <div className="absolute inset-0 bg-white/40 rounded-full animate-ping opacity-20 delay-700" style={{ animationDuration: '2s', animationDelay: '1s' }} />
              <div className="relative w-8 h-8 rounded-full bg-white/20 flex items-center justify-center border border-white/10 backdrop-blur-sm">
                <ArrowRight className="w-4 h-4 text-white group-hover:scale-110 transition-transform duration-500 ease-in-out" />
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

const AuthScreen = ({ onBack, agentName, initialIsLogin = true }: { onBack: () => void, agentName: string, initialIsLogin?: boolean }) => {
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Set persistence based on user preference
      await setPersistence(auth, keepLoggedIn ? browserLocalPersistence : browserSessionPersistence);

      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        const role = email.toLowerCase() === DESIGNATED_AGENT_EMAIL.toLowerCase() ? AppRole.AGENT : AppRole.CLIENT;
        await setDoc(doc(db, "users", userCredential.user.uid), { 
          uid: userCredential.user.uid, email: email.toLowerCase(), displayName: name, role: role, createdAt: serverTimestamp(), lastViewedMessages: serverTimestamp() 
        });
      }
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await setPersistence(auth, keepLoggedIn ? browserLocalPersistence : browserSessionPersistence);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        const role = user.email?.toLowerCase() === DESIGNATED_AGENT_EMAIL.toLowerCase() ? AppRole.AGENT : AppRole.CLIENT;
        await setDoc(userRef, { 
          uid: user.uid, 
          email: user.email?.toLowerCase(), 
          displayName: user.displayName, 
          photoURL: user.photoURL,
          role: role, 
          createdAt: serverTimestamp(), 
          lastViewedMessages: serverTimestamp() 
        });
      }
    } catch (err: any) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-4">
      <div className="w-full max-w-md bg-slate-900 rounded-[2rem] p-6 border border-white/5 animate-in zoom-in duration-300 relative shadow-2xl">
        <button onClick={onBack} className="absolute top-6 left-6 p-2 text-slate-400 hover:text-white transition-colors flex items-center gap-1 group">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Back</span>
        </button>
        
        <div className="text-center mb-5 pt-1">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-emerald-500/20 shadow-xl mx-auto mb-3">
            <Home className="w-6 h-6 stroke-[2.5px]" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mt-1">{agentName} Real Estate</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {!isLogin && (
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input type="text" placeholder="Full Name" required value={name} onChange={e => setName(e.target.value)} className="w-full bg-slate-950 border border-white/5 rounded-xl py-3.5 pl-10 pr-4 text-sm font-bold text-white placeholder:text-slate-600 focus:ring-2 focus:ring-emerald-500 transition-all outline-none" />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input type="email" placeholder="Email Address" required value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-slate-950 border border-white/5 rounded-xl py-3.5 pl-10 pr-4 text-sm font-bold text-white placeholder:text-slate-600 focus:ring-2 focus:ring-emerald-500 transition-all outline-none" />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full bg-slate-950 border border-white/5 rounded-xl py-3.5 pl-10 pr-12 text-sm font-bold text-white placeholder:text-slate-600 focus:ring-2 focus:ring-emerald-500 transition-all outline-none" 
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex items-center justify-between px-1 py-2">
             <span className="text-xs font-bold text-slate-400">Keep me signed in</span>
             <button 
                type="button" 
                onClick={() => setKeepLoggedIn(!keepLoggedIn)} 
                className={`w-11 h-6 rounded-full transition-colors relative ${keepLoggedIn ? 'bg-emerald-500' : 'bg-slate-700'}`}
             >
                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform shadow-md ${keepLoggedIn ? 'translate-x-5' : 'translate-x-0'}`} />
             </button>
          </div>

          <button disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white h-14 rounded-xl font-black text-sm active:scale-95 transition-all shadow-xl shadow-emerald-500/10 hover:brightness-110">
            {loading ? 'Working...' : (isLogin ? 'Sign In' : 'Sign Up')}
          </button>
        </form>
        
        <button onClick={() => setIsLogin(!isLogin)} className="w-full text-center mt-3 text-[10px] font-black text-emerald-400 hover:text-emerald-300 uppercase tracking-widest">
          {isLogin ? "Need an account? Sign Up" : "Have an account? Sign In"}
        </button>

        <div className="mt-3 flex flex-col gap-2">
          <div className="relative flex items-center py-1">
            <div className="grow border-t border-white/10"></div>
            <span className="shrink-0 px-2 text-[9px] text-slate-500 font-bold uppercase tracking-widest">Or</span>
            <div className="grow border-t border-white/10"></div>
          </div>
          <button 
            type="button"
            onClick={handleGoogleLogin} 
            disabled={loading}
            className="w-full bg-white text-slate-900 h-14 rounded-xl font-black text-xs active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 hover:bg-slate-50"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 4.6c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.7 0 3.99 2.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
          </button>
        </div>

      </div>
    </div>
  );
};

const INITIAL_FILTERS = {
  priceMin: 0,
  priceMax: 10000000,
  types: ['House', 'Condo', 'Townhouse', 'Land'], // All selected by default
  beds: 0,
  baths: 0,
  sqftMin: 0,
  sqftMax: 10000,
  stories: 'All',
  hoaMax: 10000,
  // Toggles
  hasPool: false,
  hasGarage: false,
  hasView: false
};

const ClientSearchScreen = ({ onSave, onInquire, onSchedule, savedIds, inquiredIds }: { onSave: (id: string) => void, onInquire: (id: string) => void, onSchedule: (l: Listing) => void, savedIds: string[], inquiredIds: string[] }) => {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('list');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const filteredListings = useMemo(() => {
    return MOCK_LISTINGS.filter(l => {
      // Price
      if (l.price < filters.priceMin || l.price > filters.priceMax) return false;
      
      // Type (Multi-select)
      if (filters.types.length > 0 && !filters.types.includes(l.type)) return false;
      
      // Beds & Baths (Greater than or equal)
      if (l.beds < filters.beds) return false;
      if (l.baths < filters.baths) return false;

      // Sqft Range
      if (l.sqft < filters.sqftMin || l.sqft > filters.sqftMax) return false;

      // Features / Amenities Toggles
      if (filters.hasPool && !l.features.some(f => f.toLowerCase().includes('pool'))) return false;
      if (filters.hasGarage && !l.features.some(f => f.toLowerCase().includes('garage') || f.toLowerCase().includes('parking'))) return false;
      if (filters.hasView && !l.features.some(f => f.toLowerCase().includes('view'))) return false;

      return true;
    });
  }, [filters]);

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      <div className="px-4 pt-5 pb-3 flex gap-3 bg-white border-b border-slate-100 z-20 shrink-0 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.1)]">
        <div className="flex-1 bg-slate-100/50 rounded-2xl border border-slate-200/60 flex items-center px-4 py-3.5 focus-within:bg-white focus-within:border-emerald-500/50 focus-within:ring-4 focus-within:ring-emerald-500/10 transition-all">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input type="text" placeholder="Search by location..." className="bg-transparent border-none text-sm font-bold w-full text-slate-900 outline-none placeholder:text-slate-400/80" />
        </div>
        <button onClick={() => setShowFilters(true)} className="p-3.5 bg-white border border-slate-200 rounded-2xl shadow-sm text-slate-600 hover:text-emerald-600 hover:border-emerald-500/30 active:scale-95 transition-all">
          <SlidersHorizontal className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 relative overflow-hidden">
        <div className={`absolute inset-0 transition-opacity duration-300 z-10 ${viewMode === 'list' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="h-full overflow-y-auto pt-4 pb-24 px-4 space-y-4 no-scrollbar">
            {filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map(l => <ListingCard key={l.id} listing={l} onSave={onSave} saved={savedIds.includes(l.id)} onOpen={setSelectedListing} />)}
              </div>
            ) : (
               <div className="flex flex-col items-center justify-center pt-20 text-center opacity-50">
                  <Home className="w-16 h-16 text-slate-300 mb-4" />
                  <h3 className="text-lg font-black text-slate-900">No Listings Found</h3>
                  <p className="text-sm font-medium text-slate-500 max-w-xs mx-auto">Try adjusting your filters to see more properties.</p>
                  <button onClick={() => setFilters(INITIAL_FILTERS)} className="mt-6 text-emerald-600 font-black text-xs uppercase tracking-widest">Clear All Filters</button>
               </div>
            )}
          </div>
        </div>
        <div className={`absolute inset-0 transition-opacity duration-300 z-0 ${viewMode === 'map' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <InteractiveMap listings={filteredListings} onSelectListing={setSelectedListing} isVisible={viewMode === 'map'} userLocation={null} />
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
          <div className="flex bg-slate-900 rounded-full p-1.5 shadow-2xl border border-white/10">
            <button onClick={() => setViewMode('list')} className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-black transition-all ${viewMode === 'list' ? 'bg-white text-slate-900' : 'text-white/60'}`}><ListIcon className="w-4 h-4" /> List</button>
            <button onClick={() => setViewMode('map')} className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-black transition-all ${viewMode === 'map' ? 'bg-white text-slate-900' : 'text-white/60'}`}><MapIcon className="w-4 h-4" /> Map</button>
          </div>
        </div>
      </div>
      {showFilters && <FiltersPage filters={filters} setFilters={setFilters} onClose={() => setShowFilters(false)} />}
      {selectedListing && (
         <ListingDetails 
           listing={selectedListing} 
           onInquire={onInquire} 
           onSchedule={onSchedule}
           isInquired={inquiredIds.includes(selectedListing.id)} 
           onClose={() => setSelectedListing(null)} 
           onSave={onSave}
           isSaved={savedIds.includes(selectedListing.id)}
         />
      )}
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [agentProfile, setAgentProfile] = useState<any>(null);
  const [clients, setClients] = useState<any[]>([]);
  const [activeChatClient, setActiveChatClient] = useState<string | null>(null);
  const [chatMetadata, setChatMetadata] = useState<Record<string, any>>({});
  
  const [accountRole, setAccountRole] = useState<AppRole>(AppRole.CLIENT);
  const [viewMode, setViewMode] = useState<AppRole | null>(null);
  const [activeTab, setActiveTab] = useState('search');
  const [savedSubTab, setSavedSubTab] = useState<'favorites' | 'inquiries'>('favorites');
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showAgentProfile, setShowAgentProfile] = useState(false);
  const [initializing, setInitializing] = useState(true);

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [inquiredIds, setInquiredIds] = useState<string[]>([]);
  const [hasUnread, setHasUnread] = useState(false);

  // Scheduling State
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [listingForBooking, setListingForBooking] = useState<Listing | null>(null);
  
  // New State for Saved Tab Detail View
  const [savedTabSelectedListing, setSavedTabSelectedListing] = useState<Listing | null>(null);

  // Optimistic State
  const [localLastInboxVisit, setLocalLastInboxVisit] = useState<number>(0);
  const [localChatReads, setLocalChatReads] = useState<Record<string, number>>({});

  // Track if we have already set the initial view mode to avoid flicker on subsequent updates
  const hasInitializedMode = useRef(false);

  // Check for shared URL params
  const [sharedListing, setSharedListing] = useState<Listing | null>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedId = params.get('share');
    if (sharedId) {
      const found = MOCK_LISTINGS.find(l => l.id === sharedId);
      if (found) {
        setSharedListing(found);
        setShowSplash(false); // Skip splash if sharing
      }
    }
  }, []);

  // Real-time Agent Search - with robust cleanup and error handling
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "users"), where("role", "==", "AGENT"), limit(1));
    const unsub = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const docSnap = snapshot.docs[0];
        setAgentProfile({ id: docSnap.id, ...docSnap.data() });
      }
    }, (err) => {
      if (err.code !== 'permission-denied') console.debug("Agent list listener error", err);
    });
    return () => unsub();
  }, [user]);

  // Real-time Client List - with robust cleanup and error handling
  useEffect(() => {
    if (!user || viewMode !== AppRole.AGENT) return;
    const q = query(collection(db, "users"), where("role", "==", "CLIENT"));
    const unsub = onSnapshot(q, (snapshot) => {
      const clientData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setClients(clientData);
    }, (err) => {
      if (err.code !== 'permission-denied') console.debug("Client list listener error", err);
    });
    return () => unsub();
  }, [user, viewMode]);

  // Real-time Appointments Listener
  useEffect(() => {
    if (!user) return;
    // Listen to ALL appointments so we can calculate availability
    // In a real app with multiple agents, we would filter by agentId or participants
    const q = query(collection(db, "appointments"));
    const unsub = onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Appointment[];
      setAppointments(apps);
    }, (err) => {
      if (err.code !== 'permission-denied') console.debug("Appointment listener error", err);
    });
    return () => unsub();
  }, [user]);

  // Unified Unread & Metadata Listener
  useEffect(() => {
    if (!user) return;
    
    // Listen to all chats where user is a participant
    const q = query(collection(db, "chats"), where("participants", "array-contains", user.uid));
    
    const unsub = onSnapshot(q, (snapshot) => {
      let unreadFound = false;
      const metadata: Record<string, any> = {};
      
      snapshot.docs.forEach(doc => {
        const data = doc.data();
        const lastMsgTime = data.lastMessageTimestamp instanceof Timestamp ? data.lastMessageTimestamp.toMillis() : 0;
        
        // Find the other participant's ID
        const otherId = data.participants.find((p: string) => p !== user.uid);
        
        if (otherId) {
          metadata[otherId] = {
            ...data,
            id: doc.id,
            lastMessageTimestamp: lastMsgTime
          };
        }

        // IMPROVED Unread Logic:
        // Check per-chat lastRead vs lastMessageTimestamp
        // If lastRead field doesn't exist, fall back to user's global lastViewedMessages
        // CRITICAL: Also check against localLastInboxVisit for immediate optimistic clearing
        const lastReadField = `lastRead_${user.uid}`;
        const serverLastReadTime = data[lastReadField] instanceof Timestamp 
          ? data[lastReadField].toMillis() 
          : (user.lastViewedMessages instanceof Timestamp ? user.lastViewedMessages.toMillis() : 0);
        
        // The effective read time is the max of server data and our local optimistic timestamp
        const effectiveReadTime = Math.max(serverLastReadTime, localLastInboxVisit);

        if (lastMsgTime > effectiveReadTime && data.lastMessageSenderId !== user.uid) {
          unreadFound = true;
        }
      });

      setChatMetadata(metadata);
      setHasUnread(unreadFound);

    }, (err) => {
      if (err.code !== 'permission-denied') console.debug("Chat listener error", err);
    });
    
    return () => unsub();
  }, [user, localLastInboxVisit]); // Re-evaluate whenever localLastInboxVisit changes

  // Handle Tab Switching & Optimistic Clearing
  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    if (newTab === 'messages' && user) {
      const now = Date.now();
      setLocalLastInboxVisit(now); // Optimistically clear global dot
      setActiveChatClient(null); // Reset active chat
      setDoc(doc(db, "users", user.uid), { lastViewedMessages: serverTimestamp() }, { merge: true });
    }
  };

  const handleOpenChat = (clientId: string) => {
    setActiveChatClient(clientId);
    // Optimistically mark this specific chat as read
    setLocalChatReads(prev => ({ ...prev, [clientId]: Date.now() }));
  };

  useEffect(() => {
    let unsubProfile: (() => void) | null = null;
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      // Immediately stop profile listener if user logs out
      if (unsubProfile) {
        unsubProfile();
        unsubProfile = null;
      }

      if (firebaseUser) {
        unsubProfile = onSnapshot(doc(db, "users", firebaseUser.uid), (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUser({ ...firebaseUser, ...data });
            if (data.savedListings) setSavedIds(data.savedListings);
            if (data.inquiredListings) setInquiredIds(data.inquiredListings);
            if (data.role) {
              setAccountRole(data.role as AppRole);
              // Only set default view mode once to prevent tab resetting on profile updates
              if (!hasInitializedMode.current) {
                setViewMode(data.role as AppRole);
                setActiveTab(data.role === AppRole.CLIENT ? 'search' : 'dash');
                hasInitializedMode.current = true;
              }
            }
          }
          // Move these inside the snapshot callback to ensure data is loaded before rendering
          setShowSplash(false);
          setIsAuthenticating(false);
          setInitializing(false);
        }, (err) => {
          if (err.code !== 'permission-denied') console.error("Profile listen error", err);
          setInitializing(false);
        });
      } else {
        setUser(null);
        setViewMode(null);
        hasInitializedMode.current = false;
        setShowSplash(true);
        setInitializing(false);
      }
    });

    return () => {
      unsubscribe();
      if (unsubProfile) unsubProfile();
    };
  }, []);

  const toggleSave = async (id: string) => { 
    const newSaved = savedIds.includes(id) ? savedIds.filter(i => i !== id) : [...savedIds, id];
    setSavedIds(newSaved);
    if (user) await setDoc(doc(db, "users", user.uid), { savedListings: newSaved }, { merge: true });
  };

  const handleInquire = async (id: string) => {
    // Toggle inquiry: if exists, remove it. If not, add it.
    const newInquired = inquiredIds.includes(id) 
      ? inquiredIds.filter(i => i !== id) 
      : [...inquiredIds, id];
      
    setInquiredIds(newInquired);
    if (user) await setDoc(doc(db, "users", user.uid), { inquiredListings: newInquired }, { merge: true });
  };

  // Schedule Handler
  const handleScheduleRequest = (listing: Listing) => {
    setListingForBooking(listing);
    setActiveTab('schedule');
  };

  const handleBookAppointment = async (newAppt: Omit<Appointment, 'id' | 'agentId'>) => {
    try {
      await addDoc(collection(db, "appointments"), {
        ...newAppt,
        agentId: agentProfile?.id || 'unknown_agent',
        createdAt: serverTimestamp()
      });
      // No need to update state manually, onSnapshot will handle it
    } catch (err) {
      console.error("Booking error", err);
      alert("Failed to book appointment. Please try again.");
    }
  };
  
  const handleUpdateAvailability = async (availability: AgentAvailability) => {
    if (!user) return;
    try {
      await setDoc(doc(db, "users", user.uid), { availability }, { merge: true });
    } catch (err) {
      console.error("Failed to update availability", err);
    }
  };

  // Sort clients based on chat activity
  const sortedClients = useMemo(() => {
    return [...clients].sort((a, b) => {
      const timeA = chatMetadata[a.id]?.lastMessageTimestamp || 0;
      const timeB = chatMetadata[b.id]?.lastMessageTimestamp || 0;
      return timeB - timeA;
    });
  }, [clients, chatMetadata]);

  if (sharedListing) return <SharedListingView listing={sharedListing} />;
  if (initializing) return <div className="h-screen w-full flex items-center justify-center bg-slate-50"><div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" /></div>;

  const brandName = agentProfile?.displayName || "Shantih Fouts";

  if (showSplash) return <SplashScreen onBegin={() => { setShowSplash(false); setIsAuthenticating(true); }} onLogin={() => { setShowSplash(false); setIsAuthenticating(true); }} agentData={agentProfile} />;
  if (isAuthenticating && !user) return <AuthScreen onBack={() => setShowSplash(true)} agentName={brandName} />;

  const currentViewMode = viewMode || AppRole.CLIENT;

  return (
    <div className="h-[100dvh] w-full bg-slate-50 text-slate-900 flex flex-col overflow-hidden">
      <TopNav 
        role={accountRole} 
        onProfileClick={() => setShowProfile(true)} 
        onInboxClick={() => handleTabChange('messages')}
        user={user} 
        brandData={agentProfile} 
        hasUnread={hasUnread && activeTab !== 'messages'}
        activeTab={activeTab}
      />
      <div className="flex-1 mt-16 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto h-full overflow-hidden">
          {currentViewMode === AppRole.CLIENT ? (
            <div className="h-full flex flex-col overflow-hidden">
              {activeTab === 'search' && <ClientSearchScreen onSave={toggleSave} onInquire={handleInquire} onSchedule={handleScheduleRequest} savedIds={savedIds} inquiredIds={inquiredIds} />}
              {activeTab === 'saved' && (
                <div className="flex flex-col h-full animate-in fade-in duration-500 overflow-hidden">
                   <div className="bg-white pt-10 border-b border-slate-100 shrink-0">
                    <div className="flex w-full">
                      {['favorites', 'inquiries'].map(t => (
                        <button key={t} onClick={() => setSavedSubTab(t as any)} className={`flex-1 pb-4 text-xs font-black uppercase tracking-widest relative text-center transition-colors ${savedSubTab === t ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {t} {savedSubTab === t && <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-600 rounded-t-full" />}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                    {savedSubTab === 'favorites' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_LISTINGS.filter(l => savedIds.includes(l.id)).map(l => (
                          <ListingCard key={l.id} listing={l} onSave={toggleSave} saved={true} onOpen={setSavedTabSelectedListing} />
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_LISTINGS.filter(l => inquiredIds.includes(l.id)).map(l => (
                          <div 
                            key={l.id} 
                            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 group cursor-pointer hover:border-emerald-500/30 transition-all flex flex-col"
                            onClick={() => setSavedTabSelectedListing(l)}
                          >
                             <div className="relative aspect-video">
                               <img src={l.images[0]} className="w-full h-full object-cover" />
                               <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[8px] font-black uppercase px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
                                 <Check className="w-2.5 h-2.5" /> Inquired
                               </div>
                             </div>
                             <div className="p-4 flex-1">
                                <h3 className="text-lg font-bold text-slate-900">${l.price.toLocaleString()}</h3>
                                <p className="text-xs text-slate-500 truncate">{l.address}</p>
                             </div>
                             <button 
                                onClick={(e) => { e.stopPropagation(); handleInquire(l.id); }}
                                className="w-full py-3 bg-red-50 text-red-500 text-xs font-black uppercase tracking-widest hover:bg-red-100 transition-colors flex items-center justify-center gap-2 border-t border-red-100"
                             >
                                <Trash2 className="w-3.5 h-3.5" /> Remove
                             </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {savedTabSelectedListing && (
                    <ListingDetails 
                       listing={savedTabSelectedListing} 
                       onInquire={handleInquire}
                       onSchedule={handleScheduleRequest}
                       isInquired={inquiredIds.includes(savedTabSelectedListing.id)} 
                       onClose={() => setSavedTabSelectedListing(null)} 
                       onSave={toggleSave}
                       isSaved={savedIds.includes(savedTabSelectedListing.id)}
                    />
                  )}
                </div>
              )}
              {activeTab === 'schedule' && (
                <ScheduleView 
                  role={AppRole.CLIENT}
                  appointments={appointments}
                  preSelectedListing={listingForBooking}
                  user={user}
                  agentAvailability={agentProfile?.availability} // Pass agent schedule to client view
                  onBookAppointment={handleBookAppointment}
                  onClearListing={() => setListingForBooking(null)}
                />
              )}
              {activeTab === 'messages' && (
                <div className="flex flex-col h-full p-6 animate-in slide-in-from-bottom duration-300 overflow-hidden">
                  <ChatWindow currentUser={user} otherUser={agentProfile} listings={MOCK_LISTINGS} />
                </div>
              )}
              {activeTab === 'agent' && (
                <div className="p-6 h-full bg-white space-y-8 animate-in slide-in-from-bottom overflow-y-auto no-scrollbar">
                  <div className="text-center space-y-2">
                    <div className="w-28 h-28 rounded-[2.5rem] bg-slate-50 overflow-hidden mx-auto border-4 border-white shadow-2xl shadow-emerald-50"><img src={agentProfile?.photoURL || getPlaceholder('agent')} className="w-full h-full object-cover" /></div>
                    <h2 className="text-3xl font-black text-slate-900">{agentProfile?.displayName || "Shantih Fouts"}</h2>
                    <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-4 py-1 rounded-full inline-block">Real Estate Expert</p>
                  </div>
                  <button onClick={() => handleTabChange('messages')} className="w-full bg-slate-900 text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-slate-200 active:scale-95 transition-all">Message Concierge</button>
                  <button onClick={() => setShowAgentProfile(true)} className="w-full bg-white text-slate-500 border border-slate-200 py-4 rounded-3xl font-black text-sm active:scale-95 transition-all">View Profile</button>
                </div>
              )}
            </div>
          ) : (
            <div className="h-full px-6 overflow-y-auto no-scrollbar py-8">
              {activeTab === 'dash' && <AgentDashboard onViewProfile={() => setShowAgentProfile(true)} agentName={user?.displayName} />}
              {activeTab === 'clients' && <ClientList clients={clients} listings={MOCK_LISTINGS} />}
              {activeTab === 'schedule' && (
                <div className="h-full overflow-hidden rounded-[2.5rem] border border-slate-100 shadow-sm">
                   <ScheduleView 
                    role={AppRole.AGENT}
                    appointments={appointments}
                    user={user}
                    onBookAppointment={handleBookAppointment} // Agents can also book blocks
                    onUpdateAvailability={handleUpdateAvailability}
                  />
                </div>
              )}
              {activeTab === 'messages' && (
                activeChatClient ? (
                  <div className="h-full flex flex-col overflow-hidden">
                    <button onClick={() => setActiveChatClient(null)} className="mb-4 flex items-center gap-2 text-slate-400 font-bold text-xs shrink-0"><ChevronLeft className="w-4 h-4" /> Back to Inbox</button>
                    <div className="flex-1 overflow-hidden">
                      <ChatWindow 
                        key={activeChatClient} // CRITICAL: Forces remount when switching clients
                        currentUser={user} 
                        otherUser={clients.find(c => c.id === activeChatClient)} 
                        listings={MOCK_LISTINGS}
                      />
                    </div>
                  </div>
                ) : (
                  <MessageInbox 
                    clients={sortedClients} 
                    onSelectClient={handleOpenChat} 
                    chatMetadata={chatMetadata} 
                    currentUser={user} 
                    localChatReads={localChatReads}
                  />
                )
              )}
              {activeTab === 'leads' && <LeadCenter leads={MOCK_LEADS} />}
            </div>
          )}
        </div>
      </div>
      <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} role={currentViewMode} />
      {showProfile && user && <ProfilePage user={user} agentBrandName={brandName} viewMode={currentViewMode} onViewModeChange={(m) => { setViewMode(m); handleTabChange(m === AppRole.CLIENT ? 'search' : 'dash'); }} onLogout={async () => { await signOut(auth); setShowProfile(false); }} onClose={() => setShowProfile(false)} onViewAgentProfile={() => setShowAgentProfile(true)} />}
      {showAgentProfile && <AgentProfilePage agentData={agentProfile || user} isOwnProfile={accountRole === AppRole.AGENT} onClose={() => setShowAgentProfile(false)} />}
    </div>
  );
}
