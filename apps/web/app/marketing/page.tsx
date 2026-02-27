"use client";

import React from 'react';
import Link from 'next/link';
import { Shield, Building2, Users, Star, Play, Check, Zap as ZapIcon, ShieldCheck } from 'lucide-react';

import Image from 'next/image';

const PRICING_PLANS = [
    {
        name: 'Solo',
        price: '49',
        slug: 'solo',
        description: 'For individual agents',
        features: [
            'All Agents',
            'Agents Status',
            'Smart Enropros',
            'User Management',
            'Soto Features'
        ],
        cta: 'Start Free Trial',
        icon: Users,
        popular: false
    },
    {
        name: 'Lead Agent',
        price: '129',
        slug: 'lead',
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
        cta: 'Start Free Trial',
        icon: Star,
        popular: true
    },
    {
        name: 'Brokerage',
        price: 'Custom',
        slug: 'brokerage',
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
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-[#020617] selection:bg-secondary/30 text-[#f1f5f9] font-sans">
            {/* Ambient Background Glows */}
            <div className="premium-glow-teal -top-[300px] -left-[100px] opacity-40" />
            <div className="premium-glow-blue top-[300px] -right-[100px] opacity-30" />

            {/* Navigation */}
            <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'nav-frosted py-4' : 'bg-transparent py-8'}`}>
                <div className="max-w-7xl mx-auto flex justify-between items-center px-8 text-sm">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center border border-secondary/20 group-hover:bg-secondary/20 transition-all">
                            <Shield className="w-6 h-6 text-secondary" />
                        </div>
                        <span className="text-white font-black text-2xl tracking-tighter">ReAgentPro</span>
                    </div>

                    <div className="hidden md:flex items-center gap-10 font-bold text-slate-400">
                        <a href="#" className="hover:text-white transition-colors">Features <span className="text-[10px] ml-1 opacity-50 font-bold">▾</span></a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#" className="hover:text-white transition-colors">Resources</a>
                        <a href="#" className="hover:text-white transition-colors">Blog</a>
                    </div>

                    <div className="flex items-center gap-8">
                        <Link href="/auth" className="text-white font-bold hover:text-secondary transition-colors">Log in</Link>
                        <Link href="/onboarding?plan=lead" className="bg-secondary text-primary font-black px-8 py-3.5 rounded-full shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:scale-105 transition-all uppercase tracking-tight">Start Free Trial</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-64 pb-40 px-8 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24 relative z-10">
                    <div className="flex-[1.2] text-left">
                        <h1 className="text-6xl md:text-[6.5rem] font-black leading-[0.95] tracking-tighter text-white mb-10">
                            <span className="text-secondary">ReAgentPro:</span> Elevate <br />
                            Your Real Estate Business
                        </h1>
                        <p className="text-slate-400 text-xl md:text-2xl font-medium mb-16 max-w-2xl leading-relaxed">
                            The modern platform for agents, teams, and brokerages. Build your empire with AI-powered transparency and MLS deep-indexing.
                        </p>
                        <div className="flex flex-wrap items-center gap-6">
                            <Link href="/onboarding?plan=solo" className="glass-button-primary">
                                Start Free Trial
                            </Link>
                            <button className="glass-button-secondary flex items-center gap-3 font-bold">
                                <Play className="w-5 h-5 fill-white" /> View Demo
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 relative">
                        <div className="relative z-10 animate-float">
                            <div className="rounded-[3rem] overflow-hidden group">
                                <Image
                                    src="/hero-graphic.png"
                                    alt="Hero Isometric Graphic"
                                    width={1400}
                                    height={1400}
                                    className="w-full h-auto drop-shadow-[0_0_50px_rgba(16,185,129,0.2)]"
                                    priority
                                />
                            </div>
                        </div>
                        {/* Shadow/Glow under graphic */}
                        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[120%] h-20 bg-secondary/30 blur-[100px] opacity-60 rounded-full" />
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
                                    href={plan.slug === 'brokerage' ? '#' : `/onboarding?plan=${plan.slug}`}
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
