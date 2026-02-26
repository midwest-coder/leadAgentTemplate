"use client";

import React from 'react';
import Link from 'next/link';
import { Shield, Building2, Users, ArrowRight, Check, Star, Globe, Zap as ZapIcon, ShieldCheck, Play } from 'lucide-react';

const PRICING_PLANS = [
    {
        name: 'Solo Agent',
        price: '49',
        description: 'For individual agents',
        features: [
            'All Agents',
            'Agents Status',
            'Smart Enropros',
            'User Management',
            'Soto Features'
        ],
        cta: 'Get Started',
        icon: Users,
        popular: false
    },
    {
        name: 'Lead Agent',
        price: '129',
        description: 'For teams and top producers',
        features: [
            'Team Management',
            'Advanced Analytics',
            'Policy Campaign',
            'Advanced Analytics',
            'Customer Connection',
            'Posting Analytics',
            'Advanced Analytics'
        ],
        cta: 'Get Started',
        icon: Star,
        popular: true
    },
    {
        name: 'Brokerage',
        price: 'Custom',
        description: 'For large firms and franchises',
        features: [
            'Brokerage Features',
            'Plan function',
            'Sales Tracking',
            'User Analytics',
            'Relance Management',
            'Exact Management',
            'Advanced Employee'
        ],
        cta: 'Contact Sales',
        icon: Building2,
        popular: false
    }
];

export default function MarketingPage() {
    return (
        <div className="min-h-screen bg-[#020617] selection:bg-secondary/30 text-[#f1f5f9] font-sans">
            {/* Ambient Background Glows */}
            <div className="premium-glow-teal -top-[200px] -left-[100px] opacity-30" />
            <div className="premium-glow-blue top-[400px] -right-[100px] opacity-20" />

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 px-8 py-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center border border-secondary/20 group-hover:bg-secondary/20 transition-all">
                            <Shield className="w-6 h-6 text-secondary" />
                        </div>
                        <span className="text-white font-black text-2xl tracking-tighter">ReAgentPro</span>
                    </div>

                    <div className="hidden md:flex items-center gap-10 text-sm font-bold text-slate-400">
                        <a href="#" className="hover:text-white transition-colors">Features <span className="text-[10px] ml-1 opacity-50">▾</span></a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#" className="hover:text-white transition-colors">Resources</a>
                        <a href="#" className="hover:text-white transition-colors">Blog</a>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="/auth" className="text-white text-sm font-bold hover:text-secondary transition-colors">Log in</Link>
                        <Link href="#pricing" className="bg-secondary text-primary font-black text-sm px-8 py-3 rounded-full hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all">Start Free!</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-48 pb-32 px-8">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1 text-left">
                        <h1 className="text-6xl md:text-[5.5rem] font-black leading-[1.05] tracking-tight text-white mb-8">
                            <span className="text-secondary">ReAgentPro:</span> Elevate <br />
                            Your Real Estate Business
                        </h1>
                        <p className="text-slate-400 text-xl font-medium mb-12 max-w-xl leading-relaxed">
                            The modern platform for agents, teams, and brokerages. Build your empire with AI-powered transparency and MLS deep-indexing.
                        </p>
                        <div className="flex items-center gap-5">
                            <Link href="#pricing" className="bg-secondary text-primary font-black px-10 py-5 rounded-full shadow-xl shadow-secondary/20 hover:scale-105 transition-all">
                                Start Free Trial
                            </Link>
                            <button className="bg-white/5 border border-white/10 text-white font-black px-10 py-5 rounded-full hover:bg-white/10 transition-all flex items-center gap-2">
                                <Play className="w-4 h-4 fill-white" /> View Demo
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 relative hidden lg:block">
                        <div className="animate-float relative z-10">
                            {/* Representative Isometric Graphic Simulation */}
                            <div className="w-full aspect-square glass-card bg-white/5 border-white/5 flex items-center justify-center p-12">
                                <div className="relative w-full h-full border-2 border-secondary/20 rounded-3xl overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent" />
                                    <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border border-secondary/40 rounded-2xl rotate-45 flex items-center justify-center">
                                        <Building2 className="w-20 h-20 text-secondary opacity-50 rotate-[-45deg]" />
                                    </div>
                                    <div className="absolute top-10 right-10 w-24 h-24 bg-secondary/20 rounded-full blur-2xl" />
                                    <div className="absolute bottom-10 left-10 w-32 h-32 bg-accent-blue/20 rounded-full blur-3xl" />
                                </div>
                            </div>
                        </div>
                        {/* Shadow/Glow under graphic */}
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-10 bg-secondary/30 blur-3xl opacity-50 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 px-8 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                        {PRICING_PLANS.map((plan) => (
                            <div
                                key={plan.name}
                                className={`p-8 flex flex-col group ${plan.popular ? 'glass-card-emerald' : 'glass-card'}`}
                            >
                                <div className="mb-10">
                                    <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-black text-white">{plan.price === 'Custom' ? plan.price : `$${plan.price}`}</span>
                                        {plan.price !== 'Custom' && <span className="text-slate-500 font-bold">/mo</span>}
                                    </div>
                                    <p className="text-slate-500 text-sm mt-4 font-medium">{plan.description}</p>
                                </div>

                                <div className="space-y-4 mb-12 flex-grow">
                                    {plan.features.map((feature) => (
                                        <div key={feature} className="flex items-center gap-3">
                                            <div className="w-5 h-5 flex items-center justify-center">
                                                <Check className="w-4 h-4 text-secondary/70" strokeWidth={3} />
                                            </div>
                                            <span className="text-slate-400 text-sm font-medium">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href={`/auth?plan=${plan.name.toLowerCase().replace(' ', '-')}`}
                                    className={`w-full py-4 rounded-xl font-black text-center transition-all ${plan.popular
                                        ? 'bg-secondary text-primary shadow-lg shadow-secondary/20 hover:scale-[1.02]'
                                        : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Preview (Bottom Section) */}
            <section className="py-24 px-8 border-t border-white/5 bg-black/20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-black text-white mb-16 tracking-tight">Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="glass-card p-10 bg-white/[0.02] hover:bg-white/[0.05]">
                            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 text-secondary">
                                <ZapIcon className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black text-white mb-4">AI-Powered CRM</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-medium">AI-powered points for organizations and theme segmentation and connection.</p>
                        </div>
                        <div className="glass-card p-10 bg-white/[0.02] hover:bg-white/[0.05]">
                            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 text-secondary">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black text-white mb-4">Market Insights</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-medium">Market insights analyze properties, and analytics preferences based on market data.</p>
                        </div>
                        <div className="glass-card p-10 bg-white/[0.02] hover:bg-white/[0.05]">
                            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 text-secondary">
                                <Building2 className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black text-white mb-4">Transaction Hub</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-medium">Full workflow management from initial lead to final closing compliance docs.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Simple Footer */}
            <footer className="py-20 px-8 border-t border-white/5 text-center bg-black/40">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="text-left">
                        <span className="text-white font-black text-xl tracking-tighter block mb-2">ReAgentPro</span>
                        <div className="flex gap-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
                            <a href="#">Links</a>
                            <a href="#">Contact Us</a>
                            <a href="#">Privacy Policy</a>
                            <a href="#">Contact</a>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-colors cursor-pointer border border-white/10">🐦</div>
                        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-colors cursor-pointer border border-white/10">📘</div>
                        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-colors cursor-pointer border border-white/10">📸</div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
