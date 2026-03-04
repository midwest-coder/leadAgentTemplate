
import React, { useState, useMemo } from 'react';
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight, CheckCircle2, User, Plus, X, Settings, Trash2, CalendarDays, Check } from 'lucide-react';
import { Appointment, AppRole, Listing, AgentAvailability, SpecialDate, DaySchedule } from '../types';

interface ScheduleViewProps {
  role: AppRole;
  appointments: Appointment[];
  preSelectedListing?: Listing | null;
  user: any;
  agentAvailability?: AgentAvailability; // For clients to see agent hours
  onBookAppointment: (appt: Omit<Appointment, 'id' | 'agentId'>) => void;
  onClearListing?: () => void;
  onUpdateAvailability?: (availability: AgentAvailability) => void;
  listings?: Listing[];
  onOpenListing?: (l: Listing) => void;
}

const HOURS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
];

const DAYS_OF_WEEK = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const formatTime = (time24: string) => {
  if (!time24) return '';
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${period}`;
};

// --- Full Month Calendar Component ---
const FullMonthCalendar = ({ 
  appointments, 
  onClose, 
  user 
}: { 
  appointments: Appointment[], 
  onClose: () => void,
  user: any
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div className="fixed inset-0 z-[300] bg-white flex flex-col animate-in fade-in duration-300">
      <header className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
          <h3 className="text-xl font-black text-slate-900">Calendar</h3>
        </div>
        <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-1 border border-slate-100">
           <button onClick={handlePrevMonth} className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all"><ChevronLeft className="w-5 h-5 text-slate-500" /></button>
           <span className="text-sm font-black uppercase tracking-widest min-w-[100px] text-center">
             {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
           </span>
           <button onClick={handleNextMonth} className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all"><ChevronRight className="w-5 h-5 text-slate-500" /></button>
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="text-center text-xs font-black text-slate-300 uppercase tracking-widest py-2">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} />;
            
            const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
            const dayAppts = appointments.filter(a => a.date === dateStr);
            const isToday = new Date().toISOString().split('T')[0] === dateStr;
            const hasMyBooking = dayAppts.some(a => a.clientId === user?.uid);

            return (
              <div key={day} className={`aspect-square rounded-2xl border flex flex-col items-center justify-center relative ${isToday ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                <span className="text-sm font-bold">{day}</span>
                <div className="flex gap-1 mt-1">
                  {dayAppts.slice(0, 3).map((a, i) => (
                    <div key={i} className={`w-1.5 h-1.5 rounded-full ${a.clientId === user?.uid ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  ))}
                  {dayAppts.length > 3 && <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />}
                </div>
                {hasMyBooking && !isToday && (
                   <div className="absolute inset-0 border-2 border-emerald-500 rounded-2xl opacity-50" />
                )}
              </div>
            );
          })}
        </div>
        
        <div className="mt-8 p-6 bg-slate-50 rounded-3xl border border-slate-100 text-center">
           <p className="text-slate-400 text-xs font-medium">Scroll through months to plan ahead.</p>
        </div>
      </div>
    </div>
  );
};

// --- Read-Only Agent Hours View (For Clients) ---
const AgentHoursView = ({ 
  data, 
  onClose 
}: { 
  data?: AgentAvailability, 
  onClose: () => void 
}) => {
  const [activeTab, setActiveTab] = useState<'weekly' | 'special'>('weekly');
  const weekly = data?.weekly || {};
  const specialDates = data?.specialDates || [];

  return (
    <div className="fixed inset-0 z-[250] bg-white flex flex-col animate-in slide-in-from-bottom duration-300">
      <header className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
          <h3 className="text-xl font-black text-slate-900">Agent Availability</h3>
        </div>
      </header>

      <div className="p-4 flex gap-2 border-b border-slate-100 bg-slate-50">
        <button onClick={() => setActiveTab('weekly')} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'weekly' ? 'bg-white text-emerald-600 shadow-sm border border-slate-200' : 'text-slate-400'}`}>Standard Hours</button>
        <button onClick={() => setActiveTab('special')} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'special' ? 'bg-white text-emerald-600 shadow-sm border border-slate-200' : 'text-slate-400'}`}>Special Dates</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
        {activeTab === 'weekly' ? (
          DAYS_OF_WEEK.map(day => {
            const schedule = weekly[day];
            return (
              <div key={day} className="flex justify-between items-center p-4 bg-white border border-slate-100 rounded-2xl">
                <span className="font-black text-slate-900 uppercase tracking-widest text-xs">{day}</span>
                <span className={`text-xs font-bold ${schedule?.active ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {schedule?.active ? `${formatTime(schedule.start)} - ${formatTime(schedule.end)}` : 'Closed'}
                </span>
              </div>
            );
          })
        ) : (
          specialDates.length > 0 ? specialDates.map(rule => (
             <div key={rule.id} className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${rule.isOff ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                      {new Date(rule.date).getDate()}
                   </div>
                   <div>
                      <p className="text-sm font-black text-slate-900">{rule.label}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        {new Date(rule.date).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                        {!rule.isOff && rule.start && rule.end && ` • ${formatTime(rule.start)} - ${formatTime(rule.end)}`}
                      </p>
                   </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${rule.isOff ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-600'}`}>
                  {rule.isOff ? 'Off' : 'Adjusted'}
                </div>
             </div>
          )) : <div className="text-center py-8 text-slate-400 text-xs font-medium">No special dates listed</div>
        )}
      </div>
    </div>
  );
};

// --- Agent Editing Component ---
const AvailabilitySettings = ({ 
  initialData, 
  onSave, 
  onClose 
}: { 
  initialData?: AgentAvailability, 
  onSave: (data: AgentAvailability) => void, 
  onClose: () => void 
}) => {
  const [activeTab, setActiveTab] = useState<'weekly' | 'special'>('weekly');
  
  // Weekly Schedule State
  const [weekly, setWeekly] = useState(initialData?.weekly || {
    monday: { active: true, start: '09:00', end: '17:00' },
    tuesday: { active: true, start: '09:00', end: '17:00' },
    wednesday: { active: true, start: '09:00', end: '17:00' },
    thursday: { active: true, start: '09:00', end: '17:00' },
    friday: { active: true, start: '09:00', end: '17:00' },
    saturday: { active: false, start: '10:00', end: '15:00' },
    sunday: { active: false, start: '10:00', end: '15:00' },
  });

  // Special Dates State
  const [specialDates, setSpecialDates] = useState<SpecialDate[]>(initialData?.specialDates || []);
  const [newRuleDate, setNewRuleDate] = useState('');
  const [newRuleLabel, setNewRuleLabel] = useState('');
  const [newRuleIsOff, setNewRuleIsOff] = useState(true);
  const [newRuleStart, setNewRuleStart] = useState('09:00');
  const [newRuleEnd, setNewRuleEnd] = useState('17:00');
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectCalendar = async () => {
    setIsConnecting(true);
    try {
      const redirectUri = `${window.location.origin}/api/auth/callback`;
      // We need the user's uid. Assuming it's passed or we can get it from auth.
      // Wait, user is not passed to AvailabilitySettings. We need to pass it.
      // We can use auth.currentUser.uid
      const { auth } = await import('../firebase');
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error("Not logged in");

      const response = await fetch(`/api/auth/url?redirectUri=${encodeURIComponent(redirectUri)}&uid=${uid}`);
      if (!response.ok) throw new Error('Failed to get auth URL');
      const { url } = await response.json();

      const authWindow = window.open(url, 'oauth_popup', 'width=600,height=700');
      if (!authWindow) alert('Please allow popups to connect your calendar.');
    } catch (error) {
      console.error('OAuth error:', error);
      alert('Failed to connect calendar.');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleWeeklyChange = (day: string, field: string, value: any) => {
    setWeekly(prev => ({
      ...prev,
      [day]: { ...prev[day as keyof typeof prev], [field]: value }
    }));
  };

  const addSpecialRule = () => {
    if (!newRuleDate || !newRuleLabel) return;
    const newRule: SpecialDate = {
      id: Date.now().toString(),
      date: newRuleDate,
      label: newRuleLabel,
      isOff: newRuleIsOff,
      start: !newRuleIsOff ? newRuleStart : undefined,
      end: !newRuleIsOff ? newRuleEnd : undefined,
    };
    setSpecialDates(prev => [...prev, newRule]);
    setNewRuleDate('');
    setNewRuleLabel('');
    setNewRuleIsOff(true);
  };

  const removeSpecialRule = (id: string) => {
    setSpecialDates(prev => prev.filter(d => d.id !== id));
  };

  const handleSave = () => {
    onSave({ weekly, specialDates });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[250] bg-white flex flex-col animate-in slide-in-from-bottom duration-300">
      <header className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 -ml-2 text-slate-400 hover:text-slate-900 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
          <h3 className="text-xl font-black text-slate-900">Availability</h3>
        </div>
      </header>

      <div className="p-4 flex gap-2 border-b border-slate-100 bg-slate-50">
        <button onClick={() => setActiveTab('weekly')} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'weekly' ? 'bg-white text-emerald-600 shadow-sm border border-slate-200' : 'text-slate-400'}`}>Weekly Hours</button>
        <button onClick={() => setActiveTab('special')} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'special' ? 'bg-white text-emerald-600 shadow-sm border border-slate-200' : 'text-slate-400'}`}>Special Rules</button>
      </div>

      <div className="p-4 bg-white border-b border-slate-100">
        <button 
          onClick={handleConnectCalendar}
          disabled={isConnecting}
          className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-600 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-100 transition-colors"
        >
          <CalendarDays className="w-4 h-4" />
          {isConnecting ? "Connecting..." : "Connect Google Calendar"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar pb-32">
        {activeTab === 'weekly' ? (
          <div className="space-y-4">
            {DAYS_OF_WEEK.map(day => {
              const schedule = weekly[day as keyof typeof weekly];
              return (
                <div key={day} className={`p-4 rounded-2xl border transition-all ${schedule.active ? 'bg-white border-emerald-500/30 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-black text-slate-900 uppercase tracking-widest text-xs">{day}</span>
                    <button 
                      onClick={() => handleWeeklyChange(day, 'active', !schedule.active)}
                      className={`w-10 h-6 rounded-full transition-all relative ${schedule.active ? 'bg-emerald-500' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${schedule.active ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                  </div>
                  {schedule.active && (
                    <div className="flex items-center gap-3">
                      <div className="flex-1 relative">
                        <input type="time" value={schedule.start} onChange={(e) => handleWeeklyChange(day, 'start', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500" />
                      </div>
                      <span className="text-slate-300 font-bold">-</span>
                      <div className="flex-1 relative">
                        <input type="time" value={schedule.end} onChange={(e) => handleWeeklyChange(day, 'end', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-500" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
               <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                 <Plus className="w-4 h-4 text-emerald-500" /> Add New Rule
               </h4>
               <div className="space-y-3">
                 <div>
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Date</label>
                   <input type="date" value={newRuleDate} onChange={(e) => setNewRuleDate(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500" />
                 </div>
                 <div>
                   <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Label</label>
                   <input type="text" value={newRuleLabel} onChange={(e) => setNewRuleLabel(e.target.value)} placeholder="Holiday, Personal Day..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500" />
                 </div>
                 <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-xs font-bold text-slate-700">All Day Off?</span>
                    <button 
                      onClick={() => setNewRuleIsOff(!newRuleIsOff)}
                      className={`w-10 h-6 rounded-full transition-all relative ${newRuleIsOff ? 'bg-red-500' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${newRuleIsOff ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                 </div>
                 
                 {!newRuleIsOff && (
                    <div className="animate-in fade-in slide-in-from-top-2 duration-200 space-y-2 pt-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Available Hours</label>
                        <div className="flex gap-3">
                            <input type="time" value={newRuleStart} onChange={(e) => setNewRuleStart(e.target.value)} className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500" />
                            <input type="time" value={newRuleEnd} onChange={(e) => setNewRuleEnd(e.target.value)} className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500" />
                        </div>
                    </div>
                 )}

                 <button disabled={!newRuleDate || !newRuleLabel} onClick={addSpecialRule} className="w-full bg-slate-900 text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:brightness-110 disabled:opacity-50 disabled:shadow-none transition-all">Add Rule</button>
               </div>
            </div>

            <div className="space-y-3">
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Active Rules</h4>
               {specialDates.length > 0 ? specialDates.map(rule => (
                 <div key={rule.id} className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between shadow-sm group">
                    <div className="flex items-center gap-3">
                       <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${rule.isOff ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                          {new Date(rule.date).getDate()}
                       </div>
                       <div>
                          <p className="text-sm font-black text-slate-900">{rule.label}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                            {new Date(rule.date).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
                            {!rule.isOff && ` • ${formatTime(rule.start!)} - ${formatTime(rule.end!)}`}
                          </p>
                       </div>
                    </div>
                    <button onClick={() => removeSpecialRule(rule.id)} className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"><X className="w-5 h-5" /></button>
                 </div>
               )) : <div className="text-center py-8 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-200">No special dates added</div>}
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-slate-100 shrink-0 sticky bottom-0">
         <button onClick={handleSave} className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-100 hover:brightness-110 active:scale-[0.98] transition-all">Save Changes</button>
      </div>
    </div>
  );
};

export const ScheduleView = ({ role, appointments, preSelectedListing, user, agentAvailability, onBookAppointment, onClearListing, onUpdateAvailability, listings = [], onOpenListing }: ScheduleViewProps) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAgentHours, setShowAgentHours] = useState(false);
  const [showMonthCalendar, setShowMonthCalendar] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);

  // Generate next 14 days
  const dates = useMemo(() => {
    const list = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      list.push(d);
    }
    return list;
  }, []);

  const formatDateStr = (d: Date) => d.toISOString().split('T')[0];

  const dailyAppointments = useMemo(() => {
    const dateStr = formatDateStr(selectedDate);
    return appointments.filter(a => a.date === dateStr);
  }, [appointments, selectedDate]);

  const handleSlotClick = (time: string) => {
    const isTaken = dailyAppointments.some(a => a.time === time);
    if (role === AppRole.AGENT && isTaken) {
        // Agent can inspect booking details if needed, for now just open listing if attached
        const appt = dailyAppointments.find(a => a.time === time);
        if (appt && appt.listingId && onOpenListing) {
            const listing = listings.find(l => l.id === appt.listingId);
            if (listing) onOpenListing(listing);
        }
        return;
    }
    if (role === AppRole.CLIENT) {
        if (isTaken) {
            // Check if it's my booking
            const myAppt = dailyAppointments.find(a => a.time === time && a.clientId === user?.uid);
            if (myAppt && myAppt.listingId && onOpenListing) {
                // Find listing and open it
                const listing = listings.find(l => l.id === myAppt.listingId);
                if (listing) onOpenListing(listing);
            }
            return;
        }
        if (!isTaken) {
            setSelectedTimeSlot(time);
            setShowBookingModal(true);
        }
    }
  };

  const confirmBooking = () => {
    if (!selectedTimeSlot) return;
    onBookAppointment({
      clientId: user?.uid,
      clientName: user?.displayName || 'Client',
      listingId: preSelectedListing?.id,
      propertyAddress: preSelectedListing?.address || 'General Consultation',
      date: formatDateStr(selectedDate),
      time: selectedTimeSlot,
      type: preSelectedListing ? 'Viewing' : 'Consultation',
      status: 'Pending'
    });
    setShowBookingModal(false);
    setSelectedTimeSlot(null);
    if(onClearListing) onClearListing();
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      {/* Header */}
      <header className="px-6 pt-6 pb-4 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-10">
         <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Schedule</h2>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
              {role === AppRole.CLIENT ? "Book a Viewing" : "Your Calendar"}
            </p>
         </div>
         <div className="flex items-center gap-2">
           {role === AppRole.AGENT && onUpdateAvailability && (
             <button 
                onClick={() => setShowSettings(true)}
                className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm hover:text-emerald-600 hover:border-emerald-500/30 transition-all active:scale-95"
             >
                <Settings className="w-6 h-6" />
             </button>
           )}
           {role === AppRole.CLIENT && (
             <button 
                onClick={() => setShowAgentHours(true)}
                className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm hover:text-emerald-600 hover:border-emerald-500/30 transition-all active:scale-95"
             >
                <User className="w-6 h-6" />
             </button>
           )}
           <button 
             onClick={() => setShowMonthCalendar(true)}
             className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 border border-emerald-100 shadow-sm active:scale-95 transition-all"
           >
              <Calendar className="w-6 h-6" />
           </button>
         </div>
      </header>

      {/* Pre-selection Banner */}
      {preSelectedListing && (
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between shrink-0 shadow-lg relative z-20">
           <div className="flex items-center gap-3 overflow-hidden">
              <img src={preSelectedListing.images[0]} className="w-10 h-10 rounded-lg object-cover border border-white/20" />
              <div className="min-w-0">
                  <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Scheduling For</p>
                  <p className="text-sm font-bold truncate">{preSelectedListing.address}</p>
              </div>
           </div>
           <button onClick={onClearListing} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X className="w-5 h-5" /></button>
        </div>
      )}

      {/* Date Strip */}
      <div className="bg-white border-b border-slate-100 py-4 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.05)] z-10">
         <div className="flex overflow-x-auto no-scrollbar px-6 gap-3 snap-x">
            {dates.map((date) => {
               const isSelected = formatDateStr(date) === formatDateStr(selectedDate);
               const isToday = formatDateStr(date) === formatDateStr(new Date());
               
               return (
                 <button 
                   key={date.toISOString()}
                   onClick={() => setSelectedDate(date)}
                   className={`flex flex-col items-center justify-center min-w-[4.5rem] h-20 rounded-2xl border-2 transition-all snap-center ${
                     isSelected 
                     ? 'bg-gradient-to-br from-blue-600 to-emerald-500 border-transparent text-white shadow-lg shadow-emerald-200 scale-105' 
                     : 'bg-white border-slate-100 text-slate-400 hover:border-emerald-200'
                   }`}
                 >
                    <span className={`text-[10px] font-black uppercase tracking-widest ${isSelected ? 'opacity-90' : 'opacity-80'}`}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <span className={`text-xl font-black ${isSelected ? 'text-white' : 'text-slate-900'}`}>{date.getDate()}</span>
                    {isToday && <span className={`w-1 h-1 rounded-full mt-1 ${isSelected ? 'bg-white' : 'bg-emerald-500'}`} />}
                 </button>
               );
            })}
         </div>
      </div>

      {/* Time Slots */}
      <div className="flex-1 overflow-y-auto p-6 space-y-3 no-scrollbar pb-24">
         {HOURS.map(time => {
            const appt = dailyAppointments.find(a => a.time === time);
            const isTaken = !!appt;
            const isMyBooking = appt?.clientId === user?.uid;
            
            // Check if slot is in the past
            const now = new Date();
            const slotDateTime = new Date(selectedDate);
            const [h, m] = time.split(':').map(Number);
            slotDateTime.setHours(h, m, 0, 0);
            const isPast = slotDateTime < now;

            // Resolve Listing info if taken
            let listingImage = null;
            if (isTaken && appt.listingId) {
                const l = listings.find(i => i.id === appt.listingId);
                if (l) listingImage = l.images[0];
            }

            // Render Logic
            let content;
            let styles = "border border-slate-100 bg-white";

            if (isPast) {
                 styles = "bg-slate-50 border-slate-100 opacity-40 cursor-not-allowed";
                 content = <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Past</span>;
            } else if (role === AppRole.AGENT) {
                if (isTaken) {
                    styles = "bg-white border-emerald-200 shadow-md cursor-pointer hover:border-emerald-500 active:scale-[0.98] transition-all";
                    content = (
                        <div className="flex items-center gap-3 w-full">
                           <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden border border-slate-200 shrink-0">
                             {listingImage ? <img src={listingImage} className="w-full h-full object-cover" /> : <User className="w-5 h-5 text-slate-400" />}
                           </div>
                           <div className="flex-1 min-w-0">
                               <p className="font-black text-sm text-slate-900 truncate">{appt.clientName}</p>
                               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest truncate">{appt.propertyAddress}</p>
                           </div>
                           <div className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg uppercase tracking-wide">
                             {appt.type}
                           </div>
                        </div>
                    );
                } else {
                    content = <span className="text-slate-400 font-medium text-xs">Available</span>;
                }
            } else {
                // Client View
                if (isTaken) {
                    if (isMyBooking) {
                        styles = "bg-emerald-50 border-emerald-200 cursor-pointer active:scale-[0.98] hover:bg-emerald-100 transition-colors shadow-sm";
                        content = (
                           <div className="flex items-center w-full gap-3">
                              {listingImage ? (
                                <div className="w-12 h-12 rounded-xl overflow-hidden border border-emerald-200 shrink-0 bg-white">
                                    <img src={listingImage} className="w-full h-full object-cover" />
                                </div>
                              ) : (
                                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-emerald-600" />
                                </div>
                              )}
                              
                              <div className="flex-1 min-w-0">
                                  <p className="font-black text-sm text-slate-900 truncate">{appt.propertyAddress || 'Consultation'}</p>
                                  <div className="flex items-center gap-1.5 mt-0.5">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                      <span className="font-bold text-[10px] uppercase tracking-widest text-emerald-600">Your Booking</span>
                                  </div>
                              </div>
                           </div>
                        );
                    } else {
                        styles = "bg-slate-50 border-slate-100 opacity-60"; // Anonymized
                        content = <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Booked</span>;
                    }
                } else {
                    styles = "bg-white border-slate-200 hover:border-emerald-500 hover:shadow-md cursor-pointer group active:scale-[0.99]";
                    content = (
                        <div className="flex items-center justify-between w-full">
                           <span className="text-slate-500 font-bold text-sm group-hover:text-emerald-600 transition-colors">Available</span>
                           <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
                              <Plus className="w-4 h-4 text-slate-300 group-hover:text-white" />
                           </div>
                        </div>
                    );
                }
            }

            return (
               <div 
                 key={time}
                 onClick={() => !isPast && handleSlotClick(time)}
                 className={`rounded-2xl p-4 flex items-center gap-4 transition-all h-24 ${styles}`}
               >
                  <span className={`text-sm font-black w-20 shrink-0 whitespace-nowrap ${isTaken && role === AppRole.AGENT ? 'text-slate-900' : 'text-slate-900'}`}>{formatTime(time)}</span>
                  <div className={`h-12 w-px opacity-10 shrink-0 ${isTaken && role === AppRole.AGENT ? 'bg-slate-200' : 'bg-slate-200'}`} />
                  {content}
               </div>
            );
         })}
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-[250] bg-black/40 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-300">
           <div className="bg-white rounded-t-[2.5rem] p-8 space-y-6 animate-in slide-in-from-bottom duration-300 shadow-2xl">
              <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">Confirm Booking</h3>
                    <p className="text-slate-500 text-sm font-medium mt-1">
                      {selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} at {selectedTimeSlot ? formatTime(selectedTimeSlot) : ''}
                    </p>
                  </div>
                  <button onClick={() => setShowBookingModal(false)} className="p-2 bg-slate-50 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-emerald-600 shrink-0">
                      <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</p>
                      <p className="text-sm font-bold text-slate-900 truncate max-w-[250px]">
                        {preSelectedListing ? preSelectedListing.address : "General Consultation (Video/Office)"}
                      </p>
                  </div>
              </div>

              <button 
                onClick={confirmBooking}
                className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-100 active:scale-95 transition-all"
              >
                Confirm Appointment
              </button>
           </div>
        </div>
      )}

      {/* Settings Modal (Agent Only) */}
      {showSettings && user && role === AppRole.AGENT && onUpdateAvailability && (
        <AvailabilitySettings 
          initialData={user.availability} 
          onSave={onUpdateAvailability}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* Agent Info Modal (Client Only) */}
      {showAgentHours && role === AppRole.CLIENT && (
        <AgentHoursView 
          data={agentAvailability}
          onClose={() => setShowAgentHours(false)}
        />
      )}

      {/* Full Month Calendar */}
      {showMonthCalendar && (
        <FullMonthCalendar 
          appointments={appointments}
          onClose={() => setShowMonthCalendar(false)}
          user={user}
        />
      )}
    </div>
  );
};
