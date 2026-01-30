
import React, { useState, useEffect, useRef } from 'react';
import { Send, User, MessageCircle, ChevronRight, Inbox as InboxIcon, Paperclip, Image as ImageIcon, Video, Heart, Loader2, Download } from 'lucide-react';
import { db, storage } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, doc, updateDoc, setDoc, Timestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { AppRole } from '../types';

const getPlaceholder = (seed: string) => `https://api.dicebear.com/7.x/identicon/svg?seed=${seed}&backgroundColor=f1f5f9`;

export const ChatWindow: React.FC<{ currentUser: any, otherUser: any }> = ({ currentUser, otherUser }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fallback for chat initialization if otherUser is null (brand fallback)
  const otherUserId = otherUser?.uid || otherUser?.id;
  const chatId = currentUser && otherUserId ? [currentUser.uid, otherUserId].sort().join('_') : null;
  const displayName = otherUser?.displayName || "Shantih Fouts";
  
  // Determine role label
  const roleLabel = otherUser?.role === AppRole.AGENT ? "Real Estate Agent" : (otherUser?.role === AppRole.CLIENT ? "Client" : "Agent");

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
        // Must include participants here so if this runs before the chat exists, 
        // the 'create' rule passes (it requires participants in the payload).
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

    // Initial setup to ensure chat exists (redundant but safe)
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
    // Optimistic update for heart
    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, hearted: !currentHearted } : m));
    
    try {
      const msgRef = doc(db, "chats", chatId, "messages", msgId);
      await updateDoc(msgRef, { hearted: !currentHearted });
    } catch (err) {
      // Revert on failure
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
    try {
      // 1. Ensure chat exists first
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
    setNewMessage(''); // Clear input immediately

    // Optimistic UI Update
    const tempId = `temp_${Date.now()}`;
    const optimisticMsg = {
      id: tempId,
      text: text,
      senderId: currentUser.uid,
      senderName: currentUser.displayName || "User",
      timestamp: null, // Indicates "Sending..."
      type: 'text',
      hearted: false
    };

    // Add optimistic message immediately
    setMessages(prev => [...prev, optimisticMsg]);
    // Scroll to bottom immediately
    setTimeout(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), 10);

    const msgData = {
      text: text,
      senderId: currentUser.uid,
      senderName: currentUser.displayName || "User",
      timestamp: serverTimestamp(),
      type: 'text',
      hearted: false
    };

    try {
      // 1. CRITICAL: Ensure the parent chat document exists before adding a subcollection item.
      await setDoc(doc(db, "chats", chatId), { 
        participants: [currentUser.uid, otherUserId],
        lastUpdate: serverTimestamp() 
      }, { merge: true });

      // 2. Add the message (this will trigger onSnapshot which replaces our temp message)
      await addDoc(collection(db, "chats", chatId, "messages"), msgData);

      // 3. Update meta with new message info
      await updateChatMeta(currentUser.uid, text);
    } catch (err) {
      console.error("Send message failed", err);
      alert("Failed to send message. Please try again.");
      // Remove the optimistic message on error
      setMessages(prev => prev.filter(m => m.id !== tempId));
    }
  };

  // If no chatId, we're likely waiting for the agent to be found in the DB
  if (!chatId) return (
    <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-50 bg-white rounded-[2.5rem] border border-slate-100">
      <Loader2 className="w-8 h-8 animate-spin" />
      <p className="text-[10px] font-black uppercase tracking-widest">Connecting to {displayName}...</p>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-300">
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

      <div className="px-4 py-2 border-t border-slate-100 bg-white space-y-2 shrink-0">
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
          <button 
            type="button" 
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-2xl transition-all"
          >
            <Paperclip className="w-5 h-5" />
          </button>
          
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
  );
};

export const MessageInbox = ({ clients, onSelectClient, chatMetadata = {}, currentUser, localChatReads = {} }: { clients: any[], onSelectClient: (id: string) => void, chatMetadata?: Record<string, any>, currentUser?: any, localChatReads?: Record<string, number> }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Inbox</h2>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto no-scrollbar pb-24">
        {clients.length > 0 ? clients.map(client => {
          const meta = chatMetadata[client.id];
          const lastMsgTime = meta?.lastMessageTimestamp || 0;
          
          // IMPROVED Unread Logic for Inbox List:
          // Check per-chat lastRead timestamp
          const serverLastReadTime = meta && meta[`lastRead_${currentUser?.uid}`] instanceof Timestamp 
            ? meta[`lastRead_${currentUser?.uid}`].toMillis() 
            : (currentUser?.lastViewedMessages instanceof Timestamp ? currentUser.lastViewedMessages.toMillis() : 0);
          
          // Combine server truth with local optimistic truth
          const effectiveReadTime = Math.max(serverLastReadTime, localChatReads[client.id] || 0);

          // It is unread if:
          // 1. There is a message (lastMsgTime > 0)
          // 2. The message is newer than the effective read time
          // 3. I am NOT the sender of the last message
          const isUnread = lastMsgTime > 0 && lastMsgTime > effectiveReadTime && meta?.lastMessageSenderId !== currentUser?.uid;

          // Display the actual message text or a default
          const previewText = meta?.lastMessageText || (isUnread ? 'New message waiting' : 'Tap to view conversation');

          return (
            <button 
              key={client.id}
              onClick={() => onSelectClient(client.id)}
              className="w-full bg-white border border-slate-200 rounded-[2rem] p-5 shadow-sm hover:border-emerald-500/30 transition-all flex items-center gap-4 group text-left relative overflow-hidden"
            >
              {isUnread && (
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-emerald-500" />
              )}
              <div className="w-14 h-14 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100 relative shrink-0">
                <img src={client.photoURL || getPlaceholder(client.id)} className="w-full h-full object-cover" />
                {isUnread && (
                  <div className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse shadow-sm" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className={`text-lg text-slate-900 truncate pr-2 ${isUnread ? 'font-black' : 'font-bold'}`}>
                    {client.displayName || client.name}
                  </h3>
                  {lastMsgTime > 0 && (
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter shrink-0">
                       {new Date(lastMsgTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  )}
                </div>
                <p className={`text-xs truncate ${isUnread ? 'font-bold text-slate-900' : 'font-medium text-slate-400'}`}>
                  {previewText}
                </p>
              </div>
              <ChevronRight className={`w-5 h-5 transition-all shrink-0 ${isUnread ? 'text-emerald-500 translate-x-1' : 'text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1'}`} />
            </button>
          );
        }) : (
          <div className="py-20 text-center space-y-4 bg-white rounded-[2.5rem] border border-slate-100">
             <MessageCircle className="w-16 h-16 mx-auto text-slate-200" />
             <p className="text-sm font-black text-slate-400 uppercase tracking-widest">No active chats</p>
          </div>
        )}
      </div>
    </div>
  );
};
