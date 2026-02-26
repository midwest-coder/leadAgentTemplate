"use client";

import React from 'react';
import Link from 'next/link';
import { Shield, Building2, Users, ArrowRight, Check, Star, Globe, Zap as ZapIcon, ShieldCheck } from 'lucide-react';

const PRICING_PLANS = [
    {
        name: 'Solo Agent',
        price: '49',
        description: 'Perfect for individual high-performers.',
        features: [
            'Personal Custom Website',
            'RESO Web API Integration',
            'Basic Lead Management',
            'Standard Support',
            '5 Active Listings'
        ],
        cta: 'Start Solo',
        icon: Users,
        popular: false
    },
    {
        name: 'Lead Agent',
        price: '199',
        description: 'Scale your team with elite tools.',
        features: [
            'Team Website & Profiles',
            'AI Lead Scoring',
            'Advanced CMS Access',
            'Priority 24/7 Support',
            'Unlimited Listings'
        ],
        cta: 'Go Pro',
        icon: Star,
        popular: true
    },
    {
        name: 'Brokerage',
        price: '499',
        description: 'Full infrastructure for modern firms.',
        features: [
            'Multi-Office Subdomains',
            'Compliance Command Center',
            'Direct API Access',
            'Dedicated Account Manager',
            'Brand Customization'
        ],
        cta: 'Connect Office',
        icon: Building2,
        popular: false
    }
];

export default function MarketingPage() {
    return (
        <div className="min-h-screen bg-primary selection:bg-secondary/30">
            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 px-6 py-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-3">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                            <span className="text-primary font-black text-xl">R</span>
                        </div>
                        <span className="text-white font-black text-xl tracking-tight">ReAgentPro</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                        <a href="#features" className="hover:text-secondary transition-colors">Features</a>
                        <a href="#pricing" className="hover:text-secondary transition-colors">Pricing</a>
                        <a href="#mission" className="hover:text-secondary transition-colors">Mission</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/auth" className="text-white text-sm font-bold hover:text-secondary transition-colors">Sign In</Link>
                        <Link href="#pricing" className="bg-secondary text-primary font-black text-sm px-6 py-2 rounded-xl hover:scale-105 transition-all">Get Started</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 px-6 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-secondary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 animate-float">
                        <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                        <span className="text-secondary text-xs font-black uppercase tracking-widest">v2.0 Performance Update</span>
                    </div>
                    <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
                        The World&apos;s First <br />
                        <span className="premium-gradient-text italic">Agent-First</span> Platform.
                    </h1>
                    <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl font-medium mb-12">
                        Automate your brokerage, connect your MLS data, and scale your real estate empire with the ultimate "God-Mode" dashboard.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="#pricing" className="glass-button-primary w-full sm:w-auto flex items-center justify-center gap-2">
                            Launch Your Site <ArrowRight className="w-5 h-5" />
                        </Link>
                        <button className="glass-button-secondary w-full sm:w-auto">
                            View Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Scale Your Success.</h2>
                        <p className="text-slate-400 font-medium">Transparent pricing for the modern real estate professional.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {PRICING_PLANS.map((plan) => (
                            <div
                                key={plan.name}
                                className={`glass-card p-10 flex flex-col relative group hover:border-secondary/50 ${plan.popular ? 'border-secondary/30 ring-1 ring-secondary/20' : ''}`}
                            >
                                {plan.popular && (
                                    <div className="absolute top-0 right-10 -translate-y-1/2 bg-secondary text-primary font-black text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-secondary/20">
                                        Most Popular
                                    </div>
                                )}

                                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 text-secondary group-hover:scale-110 transition-transform">
                                    <plan.icon className="w-8 h-8" />
                                </div>

                                <h3 className="text-2xl font-black text-white mb-2">{plan.name}</h3>
                                <p className="text-slate-400 text-sm font-medium mb-8 leading-relaxed">{plan.description}</p>

                                <div className="flex items-baseline gap-1 mb-10">
                                    <span className="text-4xl font-black text-white tracking-tight">${plan.price}</span>
                                    <span className="text-slate-500 font-bold text-sm tracking-widest uppercase">/ month</span>
                                </div>

                                <div className="space-y-4 mb-12 flex-grow">
                                    {plan.features.map((feature) => (
                                        <div key={feature} className="flex items-center gap-3">
                                            <div className="w-5 h-5 bg-secondary/20 rounded-full flex items-center justify-center">
                                                <Check className="w-3 h-3 text-secondary" strokeWidth={4} />
                                            </div>
                                            <span className="text-slate-300 text-sm font-semibold">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href={`/auth?plan=${plan.name.toLowerCase()}`}
                                    className={`w-full py-4 rounded-2xl font-black text-center transition-all ${plan.popular
                                        ? 'bg-secondary text-primary shadow-xl shadow-secondary/20 hover:shadow-secondary/30'
                                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Grid */}
            <section id="features" className="py-24 px-6 bg-slate-900/30">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400">
                                <Globe className="w-6 h-6" />
                            </div>
                            <h4 className="text-white font-black text-lg">Custom Sites</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Instantly provisioned subdomains and custom domains for every agent.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400">
                                <ZapIcon className="w-6 h-6" />
                            </div>
                            <h4 className="text-white font-black text-lg">RESO Live Data</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Direct connection to MLS via RESO Web API for real-time listing updates.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h4 className="text-white font-black text-lg">Compliance</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Automated audit trails and regulatory tracking built into the core.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400">
                                <Shield className="w-6 h-6" />
                            </div>
                            <h4 className="text-white font-black text-lg">God-Mode Admin</h4>
                            <p className="text-slate-400 text-sm leading-relaxed">Centralized telemetry and billing for broker-level oversight.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 border-t border-white/5 text-center">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-6 h-6 bg-secondary/20 rounded flex items-center justify-center">
                        <span className="text-secondary font-black text-xs">R</span>
                    </div>
                    <span className="text-white font-black text-sm tracking-tight opacity-50 uppercase tracking-widest">ReAgentPro 2024</span>
                </div>
                <div className="flex justify-center gap-8 text-xs font-bold text-slate-500">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Broker Compliance</a>
                </div>
            </footer>
        </div>
    );
}
