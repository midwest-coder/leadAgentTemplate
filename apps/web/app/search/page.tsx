"use client";

import React, { useState } from 'react';
import { useTenant } from '../../contexts/TenantContext';

export default function SearchPage() {
    const { tenant, loading: tenantLoading } = useTenant();
    const [apiKey, setApiKey] = useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);
    const [apiResponse, setApiResponse] = useState<any>(null);

    const handleConnect = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsConnecting(true);
        // Simulate network request testing Replier connection
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            // Unlock UI upon mock success
            setIsConnected(true);
            setApiResponse({
                success: true,
                message: "Successfully connected to Replier",
                properties: [
                    { id: 'mock-1', address: "123 MLS Way, Denver CO" },
                    { id: 'mock-2', address: "456 Executive Dr, Boulder CO" }
                ]
            });
        } catch (error) {
            console.error(error);
        } finally {
            setIsConnecting(false);
        }
    };

    if (tenantLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <p className="text-slate-500 font-medium animate-pulse">Loading Mission Control...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-24">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <h1 className="text-2xl font-bold text-slate-900">Mission Control</h1>
                        <nav className="hidden sm:flex items-center gap-4">
                            <a href="/dashboard" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors pb-1">Dashboard</a>
                            <a href="/search" className="text-sm font-semibold text-slate-900 border-b-2 border-emerald-500 pb-1 text-emerald-600">Search</a>
                        </nav>
                    </div>
                    {tenant && (
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-slate-500 hidden sm:inline-block">Organization: <span className="font-semibold text-slate-800">{tenant.org_id || tenant.id || "Unknown"}</span></span>
                            <div className="h-8 w-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                                {(tenant.role || "U").charAt(0).toUpperCase()}
                            </div>
                        </div>
                    )}
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {!isConnected ? (
                    <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Connect Your Broker's MLS API</h2>
                        <p className="text-slate-500 text-sm mb-6">Enter your Replier API key to unlock live property search across the MLS network.</p>

                        <form onSubmit={handleConnect}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Replier API Key</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="wMpS3bgD05...RajEO"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow"
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isConnecting || !apiKey}
                                className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
                            >
                                {isConnecting ? 'Connecting...' : 'Connect MLS'}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="animate-in fade-in duration-500">
                        <div className="mb-6 flex justify-between items-end">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-800">Advanced Property Search</h2>
                                <p className="text-emerald-600 text-sm mt-1 font-medium flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                    Connected to Replier API
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {apiResponse?.properties?.map((prop: any) => (
                                <div key={prop.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-emerald-500 transition-colors cursor-pointer group">
                                    <h3 className="font-bold text-slate-900 mb-1">{prop.address}</h3>
                                    <div className="flex justify-between items-center mt-4">
                                        <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-medium">Active Listing</span>
                                        <span className="text-slate-400 group-hover:text-emerald-500 text-xs font-semibold">View Details &rarr;</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
