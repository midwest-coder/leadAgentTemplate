"use client";

import React, { useEffect, useState } from 'react';
import { db } from '@repo/api';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { CreditCard, AlertTriangle, CheckCircle2, DollarSign, Calendar, Mail, Loader2 } from 'lucide-react';

interface BillingRecord {
    id: string;
    name: string;
    plan: string;
    status: 'active' | 'past_due' | 'canceled';
    amount: number;
    nextBillingDate: string;
}

export default function BillingPage() {
    const [records, setRecords] = useState<BillingRecord[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBilling = async () => {
            try {
                const q = query(collection(db, 'tenants'), orderBy('provisionedAt', 'desc'));
                const snap = await getDocs(q);
                setRecords(snap.docs.map(doc => {
                    const data = doc.data();
                    // Mocking some billing data since Stripe sync isn't fully live in local firestore
                    return {
                        id: doc.id,
                        name: data.name,
                        plan: data.plan || 'Solo Agent',
                        status: data.status === 'active' ? 'active' : 'past_due',
                        amount: data.plan === 'brokerage' ? 499 : data.plan === 'lead' ? 199 : 49,
                        nextBillingDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                    };
                }));
            } catch (err) {
                console.error("Error fetching billing:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBilling();
    }, []);

    const totalMRR = records.reduce((acc, curr) => acc + curr.amount, 0);
    const pastDueCount = records.filter(r => r.status === 'past_due').length;

    return (
        <div className="p-8">
            <div className="mb-12">
                <h2 className="text-3xl font-black text-white tracking-tight mb-2">Revenue Command</h2>
                <p className="text-slate-400 font-medium">Subscription tracking and delinquency management.</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="glass-card p-8 bg-gradient-to-br from-emerald-500/10 to-transparent">
                    <div className="flex justify-between items-start mb-4">
                        <DollarSign className="w-8 h-8 text-emerald-400" />
                        <span className="text-[10px] font-black uppercase text-emerald-500 tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">Live MRR</span>
                    </div>
                    <p className="text-4xl font-black text-white tracking-tighter">${totalMRR.toLocaleString()}</p>
                    <p className="text-xs font-bold text-slate-500 mt-2 tracking-tight">Projected Monthly Revenue</p>
                </div>

                <div className="glass-card p-8 bg-gradient-to-br from-blue-500/10 to-transparent">
                    <div className="flex justify-between items-start mb-4">
                        <Calendar className="w-8 h-8 text-blue-400" />
                        <span className="text-[10px] font-black uppercase text-blue-500 tracking-widest bg-blue-500/10 px-3 py-1 rounded-full">Cycles</span>
                    </div>
                    <p className="text-4xl font-black text-white tracking-tighter">{records.length}</p>
                    <p className="text-xs font-bold text-slate-500 mt-2 tracking-tight">Active Billing Subscriptions</p>
                </div>

                <div className="glass-card p-8 bg-gradient-to-br from-red-500/10 to-transparent border-red-500/20">
                    <div className="flex justify-between items-start mb-4">
                        <AlertTriangle className={`w-8 h-8 ${pastDueCount > 0 ? 'text-red-400 animate-pulse' : 'text-slate-600'}`} />
                        <span className="text-[10px] font-black uppercase text-red-500 tracking-widest bg-red-500/10 px-3 py-1 rounded-full">Alerts</span>
                    </div>
                    <p className="text-4xl font-black text-white tracking-tighter">{pastDueCount}</p>
                    <p className="text-xs font-bold text-slate-500 mt-2 tracking-tight">Accounts with Past Due Invoices</p>
                </div>
            </div>

            {/* Billing Table */}
            <div className="glass-card overflow-hidden">
                <div className="p-8 border-b border-white/5 bg-white/5 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white tracking-tight">Subscription Lifecycle</h3>
                    <button className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-white transition-colors">Export CSV</button>
                </div>
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-12 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-secondary" /></div>
                    ) : (
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-black/20">
                                    <th className="px-8 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Client Agency</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Plan</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Monthly</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Next Bill</th>
                                    <th className="px-8 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {records.map((record) => (
                                    <tr key={record.id} className="hover:bg-white/5 group transition-all">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${record.status === 'active' ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-red-500 animate-pulse'}`} />
                                                <span className="font-bold text-white tracking-tight">{record.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-xs font-bold text-slate-400 tracking-tight">{record.plan}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="font-black text-white tracking-tighter">${record.amount}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-xs font-bold text-slate-400 tracking-tight underline decoration-slate-800 underline-offset-4">{record.nextBillingDate}</span>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <button
                                                className={`p-3 rounded-xl transition-all ${record.status === 'past_due'
                                                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/20 hover:scale-110'
                                                        : 'bg-white/5 text-slate-500 hover:bg-white/10 hover:text-white'
                                                    }`}
                                                title={record.status === 'past_due' ? "Send Urgency Email" : "Send Invoice Copy"}
                                            >
                                                <Mail className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
