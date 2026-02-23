
import React, { useState, useEffect, useRef } from 'react';
import { Send, User, MessageCircle, ChevronRight, Inbox as InboxIcon, Paperclip, Image as ImageIcon, Video, Heart, Loader2, Download, Briefcase, Calendar, Clock, Check, X } from 'lucide-react';
import { db, storage } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, doc, updateDoc, setDoc, Timestamp, getDocs, where } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { AppRole, Listing } from '../types';

const getPlaceholder = (seed: string) => `https://api.dicebear.com/7.x/identicon/svg?seed=${seed}&backgroundColor=f1f5f9`;

const formatTime = (time24: string) => {
  if (!time24) return '';
  const [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m.toString().padStart(2, '0')} ${period}`;
};

export const ChatWindow: React.FC<{ currentUser: any, otherUser: any, listings: Listing[] }> = ({ currentUser, otherUser, listings }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Agent Tools State
  const [showAgentTools, setShowAgentTools] = useState(false);
  const [schedulingStep, setSchedulingStep] = useState<'listing' | 'datetime' | null>(null);
  const [selectedListingForChat, setSelectedListingForChat] = useState<Listing | null>(null);
  const [selectedDateForChat, setSelectedDateForChat] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTimeForChat, setSelectedTimeForChat] = useState('10:00');

  // Fallback for chat initialization if otherUser is null (brand fallback)
  const otherUserId = otherUser?.uid || otherUser?.id;
  const chatId = currentUser && otherUserId ? [currentUser.uid, otherUserId].sort().join('_') : null;
  const displayName = otherUser?.displayName || "Shantih Fouts";
  
  // Determine role label
  const roleLabel = otherUser?.role === AppRole.AGENT ? "Real Estate Agent" : (otherUser?.role === AppRole.CLIENT ? "Client" : "Agent");
  const isAgent = currentUser?.role === AppRole.AGENT;

  // Auto-scroll on message updates
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [messages.length]);

  // Mark chat as read when opening or receiving messages
  useEffect(() => {
    if (!chatId || !currentUser) return;
    const markRead = async () => {
      try {
        await setDoc(doc(db, "chats", chatId), {
          participants: [currentUser.uid, otherUserId],
          [`lastRead_${currentUser.uid}`]: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.debug("Mark read failed", err);
      }
    };
    markRead();
  }, [messages.length, chatId, currentUser, otherUserId]);

  useEffect(() => {
    if (!chatId) return;
    
    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("timestamp", "asc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
    }, (err) => {
      if (err.code !== 'permission-denied') console.error("Chat messages listen error", err);
    });

    setDoc(doc(db, "chats", chatId), { 
      participants: [currentUser.uid, otherUserId],
      lastUpdate: serverTimestamp() 
    }, { merge: true }).catch(err => {
      if (err.code !== 'permission-denied') console.error("Set chat meta error", err);
    });

    return () => unsub();
  }, [chatId]);

  const handleHeart = async (msgId: string, currentHearted: boolean) => {
    if (!chatId) return;
    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, hearted: !currentHearted } : m));
    try {
      const msgRef = doc(db, "chats", chatId, "messages", msgId);
      await updateDoc(msgRef, { hearted: !currentHearted });
    } catch (err) {
      setMessages(prev => prev.map(m => m.id === msgId ? { ...m, hearted: currentHearted } : m));
    }
  };

  const updateChatMeta = async (senderId: string, previewText: string = 'Media message') => {
    if (!chatId) return;
    await setDoc(doc(db, "chats", chatId), {
      participants: [currentUser.uid, otherUserId],
      lastMessageTimestamp: serverTimestamp(),
      lastMessageSenderId: senderId,
      lastMessageText: previewText,
      lastUpdate: serverTimestamp()
    }, { merge: true });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !chatId || !currentUser) return;

    setIsUploading(true);
    setShowAgentTools(false);
    try {
      await setDoc(doc(db, "chats", chatId), { 
        participants: [currentUser.uid, otherUserId] 
      }, { merge: true });

      const fileName = `${Date.now()}_${file.name}`;
      const fileRef = ref(storage, `chat_media/${chatId}/${fileName}`);
      const snapshot = await uploadBytes(fileRef, file);
      const url = await getDownloadURL(snapshot.ref);

      const type = file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'file';

      await addDoc(collection(db, "chats", chatId, "messages"), {
        senderId: currentUser.uid,
        senderName: currentUser.displayName || "User",
        timestamp: serverTimestamp(),
        type: type,
        fileUrl: url,
        fileName: file.name,
        hearted: false
      });
      await updateChatMeta(currentUser.uid, `Sent a ${type}`);
    } catch (err) {
      console.error("Upload failed", err);
      alert("Failed to upload media.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !chatId || !currentUser) return;

    const text = newMessage.trim();
    setNewMessage(''); 

    const msgData = {
      text: text,
      senderId: currentUser.uid,
      senderName: currentUser.displayName || "User",
      timestamp: serverTimestamp(),
      type: 'text',
      hearted: false
    };

    try {
      await setDoc(doc(db, "chats", chatId), { 
        participants: [currentUser.uid, otherUserId],
        lastUpdate: serverTimestamp() 
      }, { merge: true });
      await addDoc(collection(db, "chats", chatId, "messages"), msgData);
      await updateChatMeta(currentUser.uid, text);
    } catch (err) {
      console.error("Send message failed", err);
    }
  };

  // --- Scheduling Logic ---

  const handleScheduleRequest = async () => {
    if (!chatId || !currentUser || !selectedListingForChat) return;

    const appointmentData = {
       listingId: selectedListingForChat.id,
       address: selectedListingForChat.address,
       image: selectedListingForChat.images[0],
       date: selectedDateForChat,
       time: selectedTimeForChat
    };

    try {
      await addDoc(collection(db, "chats", chatId, "messages"), {
        senderId: currentUser.uid,
        senderName: currentUser.displayName || "User",
        timestamp: serverTimestamp(),
        type: 'appointment-request',
        appointmentData,
        appointmentStatus: 'pending',
        hearted: false
      });
      await updateChatMeta(currentUser.uid, "Sent a viewing request");
      setSchedulingStep(null);
      setShowAgentTools(false);
    } catch (err) {
      console.error("Failed to send request", err);
    }
  };

  const handleBookingAction = async (msgId: string, action: 'confirmed' | 'rejected', data: any) => {
    if (!chatId || !currentUser) return;
    try {
      if (action === 'confirmed') {
        const isCurrentUserAgent = currentUser.role === AppRole.AGENT;
        const agentId = isCurrentUserAgent ? currentUser.uid : otherUserId;
        
        // Conflict Check
        const q = query(
          collection(db, "appointments"),
          where("agentId", "==", agentId),
          where("date", "==", data.date),
          where("time", "==", data.time),
          where("status", "==", "Confirmed")
        );
        
        const existingDocs = await getDocs(q);
        if (!existingDocs.empty) {
          alert("This time slot is already booked. Please reject this request and ask for a different time.");
          return;
        }

        const clientId = isCurrentUserAgent ? otherUserId : currentUser.uid;
        const clientName = isCurrentUserAgent ? (otherUser?.displayName || otherUser?.name || 'Client') : currentUser.displayName;

        await addDoc(collection(db, "appointments"), {
           agentId: agentId, 
           clientId: clientId,
           clientName: clientName,
           listingId: data.listingId,
           propertyAddress: data.address,
           date: data.date,
           time: data.time,
           type: 'Viewing',
           status: 'Confirmed',
           createdAt: serverTimestamp()
        });
      }

      // Update message status
      const msgRef = doc(db, "chats", chatId, "messages", msgId);
      await updateDoc(msgRef, { appointmentStatus: action });

    } catch (err) {
       console.error("Action failed", err);
       alert("Failed to update booking status");
    }
  };

  if (!chatId) return (
    <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-50 bg-white rounded-[2.5rem] border border-slate-100">
      <Loader2 className="w-8 h-8 animate-spin" />
      <p className="text-[10px] font-black uppercase tracking-widest">Connecting to {displayName}...</p>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-300 relative">
      <header className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-slate-200">
            <img src={otherUser?.photoURL || getPlaceholder(otherUserId || 'shantih')} className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900">{displayName}</h4>
            <p className="text-[10px] font-bold text-emerald-600 uppercase">{roleLabel}</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar bg-slate-50/30">
        {messages.map((msg) => {
          const isMe = msg.senderId === currentUser.uid;
          const isPending = msg.timestamp === null;

          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
              <div 
                onDoubleClick={() => handleHeart(msg.id, msg.hearted)}
                className={`relative group max-w-[85%] rounded-[1.8rem] transition-all cursor-pointer select-none active:scale-[0.98] ${
                  isMe ? 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white rounded-tr-none shadow-lg shadow-emerald-500/20' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                } ${msg.type === 'text' ? 'p-4' : 'p-2'} ${isPending ? 'opacity-70 animate-pulse' : ''}`}
              >
                {msg.type === 'text' && <p className="text-sm font-medium leading-relaxed">{msg.text}</p>}
                
                {msg.type === 'image' && (
                  <div className="relative rounded-2xl overflow-hidden bg-slate-100 min-h-[100px] min-w-[150px]">
                    <img src={msg.fileUrl} alt="Chat" className="w-full max-h-80 object-cover" />
                    <a href={msg.fileUrl} download={msg.fileName} className="absolute bottom-2 right-2 p-2 bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                )}

                {msg.type === 'video' && (
                  <div className="relative rounded-2xl overflow-hidden bg-slate-100">
                    <video src={msg.fileUrl} controls className="w-full max-h-80" />
                  </div>
                )}

                {msg.type === 'appointment-request' && (
                  <div className="p-3 w-64">
                    <div className={`text-[10px] font-black uppercase tracking-widest mb-2 opacity-80 ${isMe ? 'text-white' : 'text-slate-400'}`}>Request for Viewing</div>
                    <div className="bg-white/10 rounded-xl overflow-hidden mb-3 border border-white/20">
                      <img src={msg.appointmentData.image} className="w-full h-24 object-cover" />
                      <div className={`p-3 ${!isMe && 'bg-slate-50'}`}>
                        <p className={`font-bold text-xs truncate ${isMe ? 'text-white' : 'text-slate-900'}`}>{msg.appointmentData.address}</p>
                        <div className="flex items-center gap-2 mt-2">
                           <div className="flex items-center gap-1">
                             <Calendar className={`w-3 h-3 ${isMe ? 'text-white/70' : 'text-slate-400'}`} />
                             <span className={`text-[10px] font-bold ${isMe ? 'text-white' : 'text-slate-600'}`}>{new Date(msg.appointmentData.date).toLocaleDateString()}</span>
                           </div>
                           <div className="flex items-center gap-1">
                             <Clock className={`w-3 h-3 ${isMe ? 'text-white/70' : 'text-slate-400'}`} />
                             <span className={`text-[10px] font-bold ${isMe ? 'text-white' : 'text-slate-600'}`}>{formatTime(msg.appointmentData.time)}</span>
                           </div>
                        </div>
                      </div>
                    </div>
                    
                    {msg.appointmentStatus === 'pending' ? (
                       !isMe ? (
                         <div className="flex gap-2">
                            <button onClick={() => handleBookingAction(msg.id, 'rejected', msg.appointmentData)} className="flex-1 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-50">Reject</button>
                            <button onClick={() => handleBookingAction(msg.id, 'confirmed', msg.appointmentData)} className="flex-1 py-2 bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-md hover:brightness-110">Confirm</button>
                         </div>
                       ) : (
                         <div className="text-center text-[10px] font-bold opacity-70 italic">Waiting for confirmation...</div>
                       )
                    ) : (
                       <div className={`flex items-center justify-center gap-2 p-2 rounded-lg font-bold text-xs ${msg.appointmentStatus === 'confirmed' ? (isMe ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-600') : (isMe ? 'bg-white/20 text-white' : 'bg-red-50 text-red-500')}`}>
                          {msg.appointmentStatus === 'confirmed' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                          {msg.appointmentStatus === 'confirmed' ? 'Confirmed' : 'Rejected'}
                       </div>
                    )}
                  </div>
                )}

                {msg.hearted && (
                  <div className="absolute -bottom-2 -right-1 bg-white rounded-full p-1 shadow-md border border-slate-100 animate-in zoom-in duration-300">
                    <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
                  </div>
                )}
              </div>
              <span className={`text-[9px] font-bold mt-1 uppercase tracking-tighter ${isPending ? 'text-emerald-500' : 'text-slate-300'}`}>
                {msg.timestamp ? (
                   new Date(msg.timestamp.toDate()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                ) : (
                   'Sending...'
                )}
              </span>
            </div>
          );
        })}
        <div ref={scrollRef} />
      </div>

      <div className="border-t border-slate-100 bg-white relative">
        {/* Agent Tools Toolbar */}
        {showAgentTools && (
          <div className="absolute bottom-full left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-100 p-3 flex gap-3 animate-in slide-in-from-bottom-2 shadow-lg">
             <button onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center gap-1 p-2 hover:bg-slate-50 rounded-xl transition-colors w-16">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center"><Paperclip className="w-5 h-5" /></div>
                <span className="text-[9px] font-bold text-slate-500 uppercase">File</span>
             </button>
             <button onClick={() => { setSchedulingStep('listing'); setShowAgentTools(false); }} className="flex flex-col items-center gap-1 p-2 hover:bg-slate-50 rounded-xl transition-colors w-16">
                <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center"><Calendar className="w-5 h-5" /></div>
                <span className="text-[9px] font-bold text-slate-500 uppercase">Book</span>
             </button>
          </div>
        )}

        {/* Scheduling Modal Overlay */}
        {schedulingStep && (
           <div className="absolute bottom-0 left-0 right-0 bg-white z-20 border-t border-slate-100 shadow-2xl rounded-t-[2rem] p-6 animate-in slide-in-from-bottom duration-300 h-[400px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="font-black text-lg text-slate-900">{schedulingStep === 'listing' ? 'Select Property' : 'Select Time'}</h3>
                 <button onClick={() => setSchedulingStep(null)} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-slate-900"><X className="w-5 h-5" /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
                 {schedulingStep === 'listing' ? (
                   <>
                     {/* Combine Saved and Inquired from otherUser metadata */}
                     {(otherUser?.savedListings || []).concat(otherUser?.inquiredListings || []).length > 0 ? (
                       Array.from(new Set([...(otherUser?.savedListings || []), ...(otherUser?.inquiredListings || [])])).map((id: any) => {
                         const listing = listings.find(l => l.id === id);
                         if (!listing) return null;
                         return (
                           <div key={id} onClick={() => { setSelectedListingForChat(listing); setSchedulingStep('datetime'); }} className="flex gap-3 p-3 border border-slate-100 rounded-2xl cursor-pointer hover:border-emerald-500 transition-all">
                              <img src={listing.images[0]} className="w-16 h-16 rounded-xl object-cover" />
                              <div className="flex-1">
                                 <p className="font-bold text-slate-900 text-sm">{listing.address}</p>
                                 <p className="text-xs text-slate-400 mt-1">${listing.price.toLocaleString()}</p>
                              </div>
                           </div>
                         );
                       })
                     ) : (
                       <p className="text-center text-slate-400 text-xs py-10">Client has no saved properties.</p>
                     )}
                   </>
                 ) : (
                   <div className="space-y-4">
                      {selectedListingForChat && (
                        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl mb-4">
                           <img src={selectedListingForChat.images[0]} className="w-10 h-10 rounded-lg object-cover" />
                           <p className="text-xs font-bold truncate">{selectedListingForChat.address}</p>
                        </div>
                      )}
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Date</label>
                        <input 
                          type="date" 
                          min={new Date().toISOString().split('T')[0]}
                          value={selectedDateForChat} 
                          onChange={(e) => setSelectedDateForChat(e.target.value)} 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500" 
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Time</label>
                        <input type="time" value={selectedTimeForChat} onChange={(e) => setSelectedTimeForChat(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500" />
                      </div>
                      <button onClick={handleScheduleRequest} className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest mt-4">Send Request</button>
                   </div>
                 )}
              </div>
           </div>
        )}

        <div className="px-4 py-2 space-y-2">
          {isUploading && (
            <div className="flex items-center gap-2 text-emerald-600 py-1">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-[10px] font-black uppercase tracking-widest">Uploading Media...</span>
            </div>
          )}
          <form onSubmit={sendMessage} className="flex gap-2 items-center">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              className="hidden" 
              accept="image/*,video/*"
            />
            
            {isAgent ? (
               <button 
                 type="button" 
                 onClick={() => setShowAgentTools(!showAgentTools)}
                 className={`p-3 rounded-2xl transition-all ${showAgentTools ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}
               >
                 <User className="w-5 h-5" />
               </button>
            ) : (
               <button 
                 type="button" 
                 onClick={() => fileInputRef.current?.click()}
                 className="p-3 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-2xl transition-all"
               >
                 <Paperclip className="w-5 h-5" />
               </button>
            )}
            
            <input 
              type="text" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..." 
              className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
            
            <button 
              type="submit" 
              disabled={!newMessage.trim()}
              className="p-3.5 bg-slate-900 text-white rounded-2xl shadow-xl hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export const MessageInbox = ({ 
  clients, 
  onSelectClient, 
  chatMetadata, 
  currentUser, 
  localChatReads 
}: { 
  clients: any[], 
  onSelectClient: (id: string) => void, 
  chatMetadata: any, 
  currentUser: any,
  localChatReads: Record<string, number>
}) => {

  return (
    <div className="flex flex-col h-full bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-300">
      <header className="p-6 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
        <div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">Messages</h2>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Recent Conversations</p>
        </div>
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-200 shadow-sm text-slate-400">
           <MessageCircle className="w-5 h-5" />
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2 no-scrollbar">
        {clients.length > 0 ? (
          clients.map(client => {
            const meta = chatMetadata[client.id];
            const lastMsg = meta?.lastMessageText || 'No messages yet';
            const timestamp = meta?.lastMessageTimestamp;
            
            // Unread Logic
            const lastReadField = `lastRead_${currentUser.uid}`;
            const serverLastReadTime = meta?.[lastReadField] && typeof meta[lastReadField].toMillis === 'function'
                 ? meta[lastReadField].toMillis() 
                 : (currentUser.lastViewedMessages && typeof currentUser.lastViewedMessages.toMillis === 'function' ? currentUser.lastViewedMessages.toMillis() : 0);

            const effectiveReadTime = Math.max(serverLastReadTime, localChatReads[client.id] || 0);
            const isUnread = timestamp > effectiveReadTime && meta?.lastMessageSenderId !== currentUser.uid;

            return (
              <div 
                key={client.id}
                onClick={() => onSelectClient(client.id)} 
                className={`p-4 rounded-3xl border transition-all cursor-pointer flex items-center gap-4 group active:scale-[0.98] ${
                   isUnread ? 'bg-white border-emerald-100 shadow-lg shadow-emerald-50' : 'bg-white border-slate-100 hover:border-emerald-200'
                }`}
              >
                 <div className="relative">
                   <div className="w-14 h-14 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100">
                      <img src={client.photoURL || getPlaceholder(client.id)} className="w-full h-full object-cover" />
                   </div>
                   {isUnread && <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />}
                 </div>
                 
                 <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                       <h3 className={`text-sm font-black truncate ${isUnread ? 'text-slate-900' : 'text-slate-700'}`}>{client.displayName || client.name}</h3>
                       {timestamp && <span className={`text-[10px] font-bold ${isUnread ? 'text-emerald-600' : 'text-slate-300'}`}>
                          {new Date(timestamp).toLocaleDateString() === new Date().toLocaleDateString() 
                             ? new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                             : new Date(timestamp).toLocaleDateString()}
                       </span>}
                    </div>
                    <p className={`text-xs truncate font-medium ${isUnread ? 'text-slate-900' : 'text-slate-400'}`}>
                       {meta?.lastMessageSenderId === currentUser.uid && <span className="text-slate-300 mr-1">You:</span>}
                       {lastMsg}
                    </p>
                 </div>
                 <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isUnread ? 'text-emerald-500' : 'text-slate-300'}`} />
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-50">
             <InboxIcon className="w-12 h-12 text-slate-300" />
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No active conversations</p>
          </div>
        )}
      </div>
    </div>
  );
};
