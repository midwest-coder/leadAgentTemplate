"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Users, CreditCard, Activity, ArrowLeft } from 'lucide-react';

const ADMIN_TABS = [
    { name: 'Clients', href: '/admin/clients', icon: Users },
    { name: 'Billing', href: '/admin/billing', icon: CreditCard },
    { name: 'Telemetry', href: '/admin/telemetry', icon: Activity },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-primary text-white flex flex-col">
            {/* Top Bar */}
            <header className="px-6 py-4 border-b border-white/5 bg-primary/50 backdrop-blur-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 hover:bg-white/5 rounded-full transition-colors">
                            <ArrowLeft className="w-5 h-5 text-slate-400" />
                        </Link>
                        <h1 className="text-xl font-black tracking-tight">God-Mode <span className="text-secondary tracking-widest text-[10px] uppercase ml-2 px-2 py-0.5 border border-secondary/30 rounded-full">v2.1</span></h1>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center font-black text-primary text-xs">A</div>
                        <span className="text-sm font-bold text-slate-300">Master Admin</span>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow pb-32">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6">
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] px-4 py-3 flex items-center gap-2 shadow-2xl">
                    {ADMIN_TABS.map((tab) => {
                        const isActive = pathname.startsWith(tab.href);
                        return (
                            <Link
                                key={tab.name}
                                href={tab.href}
                                className={`flex items-center gap-3 px-6 py-3 rounded-[2rem] transition-all duration-300 ${isActive
                                        ? 'bg-secondary text-primary font-black shadow-lg shadow-secondary/20'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                <span className="text-sm tracking-tight">{tab.name}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
