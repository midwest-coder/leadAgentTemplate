"use client";

import React, { useEffect, useState } from 'react';
import { db } from '@repo/api';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { Activity, ShieldAlert, Cpu, Terminal, CheckCircle, XCircle, ChevronRight, Zap } from 'lucide-react';

interface LogEntry {
    id: string;
    level: 'INFO' | 'WARN' | 'ERROR' | 'CRITICAL';
    message: string;
    source: string;
    timestamp: string;
}

interface Intervention {
    id: string;
    agent_reasoning: string;
    proposed_fix: string;
    risk_assessment: 'LOW' | 'MEDIUM' | 'HIGH';
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export default function TelemetryPage() {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [interventions, setInterventions] = useState<Intervention[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Real-time Logs Feed
        const logQuery = query(collection(db, 'system_logs'), orderBy('timestamp', 'desc'), limit(15));
        const unsubscribeLogs = onSnapshot(logQuery, (snap) => {
            setLogs(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as LogEntry)));
            setLoading(false);
        });

        // 2. Real-time Intervention Queue
        const intQuery = query(collection(db, 'interventions'), orderBy('createdAt', 'desc'));
        const unsubscribeInt = onSnapshot(intQuery, (snap) => {
            setInterventions(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Intervention)));
        });

        return () => {
            unsubscribeLogs();
            unsubscribeInt();
        };
    }, []);

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tight mb-2">Platform Pulse</h2>
                    <p className="text-slate-400 font-medium">Real-time telemetry and AI intervention queue.</p>
                </div>
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl">
                    <Cpu className="w-5 h-5 text-secondary" />
                    <span className="text-sm font-black text-white uppercase tracking-widest">Core Engine: <span className="text-emerald-400">Stable</span></span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Live Logs */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <div className="glass-card flex flex-col h-[600px] overflow-hidden">
                        <div className="p-6 border-b border-white/5 flex items-center gap-3 bg-white/5">
                            <Terminal className="w-5 h-5 text-blue-400" />
                            <h3 className="text-sm font-black text-white uppercase tracking-widest">Global Error Stream</h3>
                        </div>
                        <div className="flex-grow overflow-y-auto p-4 space-y-3 font-mono text-[11px] no-scrollbar">
                            {logs.map((log) => (
                                <div key={log.id} className="p-4 rounded-xl bg-black/20 border border-white/5 group hover:border-white/20 transition-all">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`px-2 py-0.5 rounded text-[9px] font-black ${log.level === 'CRITICAL' ? 'bg-red-500 text-white' :
                                                log.level === 'ERROR' ? 'bg-red-500/10 text-red-500' :
                                                    log.level === 'WARN' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'
                                            }`}>
                                            {log.level}
                                        </span>
                                        <span className="text-slate-600 tabular-nums">{new Date(log.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                    <p className="text-slate-300 leading-relaxed mb-1"><span className="text-slate-500 mr-2">[{log.source}]</span>{log.message}</p>
                                </div>
                            ))}
                            {logs.length === 0 && !loading && (
                                <div className="h-full flex items-center justify-center text-slate-600 font-sans italic">
                                    No active error streams detected. All systems green.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column: AI Intervention Queue */}
                <div className="flex flex-col gap-6">
                    <div className="glass-card overflow-hidden">
                        <div className="p-6 border-b border-white/5 flex items-center gap-3 bg-gradient-to-r from-secondary/10 to-transparent">
                            <Zap className="w-5 h-5 text-secondary" />
                            <h3 className="text-sm font-black text-white uppercase tracking-widest">AI AI interventions</h3>
                        </div>
                        <div className="p-6 space-y-6">
                            {interventions.filter(i => i.status === 'PENDING').map((int) => (
                                <div key={int.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-secondary/30 transition-all">
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className={`w-2 h-2 rounded-full ${int.risk_assessment === 'HIGH' ? 'bg-red-500' : int.risk_assessment === 'MEDIUM' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{int.risk_assessment} RISK FIX</span>
                                    </div>
                                    <h4 className="text-sm font-bold text-white mb-2 leading-tight">{int.proposed_fix}</h4>
                                    <p className="text-xs text-slate-400 leading-relaxed mb-6">{int.agent_reasoning}</p>

                                    <div className="flex gap-2">
                                        <button className="flex-1 bg-secondary text-primary font-black py-2 rounded-xl text-xs flex items-center justify-center gap-1 hover:scale-105 active:scale-95 transition-all">
                                            <CheckCircle className="w-3 h-3" /> Approve
                                        </button>
                                        <button className="flex-1 bg-white/5 border border-white/10 text-slate-400 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 hover:bg-red-500/10 hover:text-red-500 transition-all">
                                            <XCircle className="w-3 h-3" /> Ignore
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {interventions.filter(i => i.status === 'PENDING').length === 0 && (
                                <div className="text-center py-12">
                                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-500">
                                        <ShieldAlert className="w-6 h-6" />
                                    </div>
                                    <p className="text-xs font-bold text-slate-500 tracking-tight">Queue Empty. AI is self-sustaining.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
