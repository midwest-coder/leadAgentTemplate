"use client";

import React, { useEffect, useState } from 'react';
import { db } from '@repo/api';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Building2, User, ExternalLink, Search, ChevronRight, MapPin } from 'lucide-react';

interface Tenant {
    id: string;
    name: string;
    subdomain: string;
    plan: string;
    status: string;
    provisionedAt: string;
}

export default function ClientsPage() {
    const [tenants, setTenants] = useState<Tenant[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchTenants = async () => {
            try {
                const q = query(collection(db, 'tenants'), orderBy('provisionedAt', 'desc'));
                const snap = await getDocs(q);
                setTenants(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Tenant)));
            } catch (err) {
                console.error("Error fetching tenants:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchTenants();
    }, []);

    const filteredTenants = tenants.filter(t =>
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.subdomain.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h2 className="text-3xl font-black text-white tracking-tight mb-2">Agency Network</h2>
                    <p className="text-slate-400 font-medium">Manage and audit across {tenants.length} provisioned agency sites.</p>
                </div>
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search brokers or subdomains..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:border-secondary transition-all"
                    />
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="glass-card p-8 animate-pulse bg-slate-900/50 h-64" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTenants.map((tenant) => (
                        <div key={tenant.id} className="glass-card p-1 group hover:border-secondary/30 transition-all overflow-hidden">
                            <div className="p-8">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary">
                                        <Building2 className="w-6 h-6" />
                                    </div>
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${tenant.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                                        }`}>
                                        {tenant.plan}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-1">{tenant.name}</h3>
                                <div className="flex items-center gap-2 text-slate-500 text-sm mb-6">
                                    <MapPin className="w-3 h-3" />
                                    <span className="font-medium tracking-tight">{tenant.subdomain}.reagentpro.ai</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-white/5 p-4 rounded-2xl">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Agents</p>
                                        <p className="text-lg font-black text-white">--</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-2xl">
                                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Listings</p>
                                        <p className="text-lg font-black text-white">--</p>
                                    </div>
                                </div>

                                <a
                                    href={`http://${tenant.subdomain}.localhost:3000`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-bold text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all"
                                >
                                    Visit Site <ExternalLink className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {filteredTenants.length === 0 && !loading && (
                <div className="text-center py-24">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-600">
                        <Search className="w-10 h-10" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">No Agencies Found</h4>
                    <p className="text-slate-500">Try adjusting your search or launch a new tenant from marketing.</p>
                </div>
            )}
        </div>
    );
}
