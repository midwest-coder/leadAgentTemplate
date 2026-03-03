"use client";

import React from 'react';
import Link from 'next/link';
import { Shield, Building2, Users, Star, Play, Check, Zap as ZapIcon, ShieldCheck, Twitter, Facebook, Instagram } from 'lucide-react';

import Image from 'next/image';

const PRICING_PLANS = [
    {
        name: 'Solo',
        monthlyPrice: 49,
        annualPrice: 39,
        slug: 'solo',
        description: 'For individual agents',
        features: [
            'All Agents',
            'Agents Status',
            'Smart Enrollments',
            'User Management',
            'Solo Features'
        ],
        cta: 'Start Free Trial',
        icon: Users,
        popular: false
    },
    {
        name: 'Lead Agent',
        monthlyPrice: 129,
        annualPrice: 99,
        slug: 'lead',
        description: 'For teams and top producers',
        features: [
            'Team Management',
            'Advanced Analytics',
            'Policy Campaign',
            'Marketing Automation',
            'Customer Connection',
            'Posting Analytics',
            'Priority Support'
        ],
        cta: 'Start Free Trial',
        icon: Star,
        popular: true
    },
    {
        name: 'Brokerage',
        monthlyPrice: 'Custom',
        annualPrice: 'Custom',
        slug: 'brokerage',
        description: 'For large firms and franchises',
        features: [
            'Brokerage Features',
            'Plan function',
            'Sales Tracking',
            'User Analytics',
            'Reliance Management',
            'Expert Management',
            'Advanced Employee'
        ],
        cta: 'Contact Sales',
        icon: Building2,
        popular: false
    }
];

export default function MarketingPage() {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [billingCycle, setBillingCycle] = React.useState<'monthly' | 'annual'>('annual');

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-black selection:bg-emerald-500/30 text-[#f1f5f9] font-sans pb-20">
            {/* Ambient Background Layer */}
            <div className="fixed inset-0 z-0 overflow-hidden">
                <div className="premium-glow-emerald -top-[400px] -left-[200px] opacity-[0.2]" />
                <div className="premium-glow-blue top-[100px] -right-[100px] opacity-[0.15]" />
                <div className="premium-grid absolute inset-0 opacity-40" />
            </div>

            {/* Navigation */}
            <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'nav-frosted py-4' : 'bg-transparent py-4'}`}>
                <div className="max-w-7xl mx-auto flex justify-between items-center px-10">
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center border border-secondary/20 group-hover:bg-secondary/20 group-hover:border-secondary/40 transition-all duration-500 group-hover:rotate-12">
                            <Shield className="w-7 h-7 text-secondary" />
                        </div>
                        <span className="text-white font-black text-3xl tracking-tighter">ReAgentPro</span>
                    </div>

                    <div className="hidden lg:flex items-center gap-12 font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">
                        <a href="#features" className="hover:text-white transition-colors">Features <span className="ml-1 opacity-40">▾</span></a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed" title="Coming Soon">Resources</a>
                        <a href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed" title="Coming Soon">Blog</a>
                    </div>

                    <div className="flex items-center gap-10">
                        <Link href="/auth" className="text-white font-black text-[10px] uppercase tracking-[0.2em] hover:text-secondary transition-colors">Log in</Link>
                        <Link href="/onboarding?plan=lead" className="glass-button-primary scale-90 hover:scale-100">Start Free Trial</Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-48 pb-32 px-10 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col items-center text-center lg:items-start lg:text-left gap-20 relative z-10">
                    <div className="flex-1 animate-in fade-in slide-in-from-bottom duration-1000">
                        <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-10">
                            <ZapIcon className="w-4 h-4 fill-current" />
                            Premium Market Infrastructure
                        </div>
                        <h1 className="text-6xl md:text-[5.5rem] font-black leading-[0.85] tracking-tighter text-white mb-12">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">ReAgentPro</span> <br />
                            Elevate Your <br />
                            Business.
                        </h1>
                        <p className="text-slate-400 text-xl md:text-2xl font-medium mb-16 max-w-2xl mx-auto lg:mx-0 leading-relaxed opacity-90">
                            The elite architecture for modern agents and brokerages. <br className="hidden md:block" />
                            AI-powered transparency and deep-indexing as standard.
                        </p>
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-10">
                            <Link href="/onboarding?plan=solo" className="glass-button-primary">
                                START FREE TRIAL
                            </Link>
                            <button className="glass-button-secondary flex items-center gap-4">
                                <Play className="w-5 h-5 fill-white" /> VIEW DEMO
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 w-full max-w-3xl relative animate-in fade-in zoom-in duration-1000 delay-300">
                        <div className="relative z-10">
                            <div className="scale-110 lg:translate-x-12 translate-y-8">
                                <Image
                                    src="/hero-graphic.png"
                                    alt="Hero Isometric Graphic"
                                    width={1600}
                                    height={1600}
                                    className="w-full h-auto drop-shadow-[0_0_120px_rgba(37,99,235,0.2)] contrast-[1.15]"
                                    priority
                                />
                            </div>
                        </div>
                        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[150%] h-60 bg-blue-600/10 blur-[150px] opacity-40 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-40 px-10 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24 animate-in fade-in slide-in-from-bottom duration-700">
                        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-emerald-400 mb-6 opacity-80">Pricing Ecosystem</h2>
                        <p className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-16">Scale your empire.</p>

                        {/* Pricing Toggle */}
                        <div className="flex items-center justify-center gap-8 mb-20">
                            <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-600'}`}>Monthly</span>
                            <button
                                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                                className="relative w-20 h-10 bg-white/5 rounded-full border border-white/10 p-2 group transition-all duration-500 hover:border-emerald-500/50"
                            >
                                <div className={`absolute top-2 bottom-2 w-6 bg-gradient-to-br from-blue-500 to-emerald-400 rounded-full transition-all duration-500 shadow-[0_0_20px_rgba(16,185,129,0.4)] ${billingCycle === 'annual' ? 'left-11' : 'left-2'}`} />
                            </button>
                            <div className="flex items-center gap-4">
                                <span className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${billingCycle === 'annual' ? 'text-white' : 'text-slate-600'}`}>Annual</span>
                                <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-black uppercase tracking-[0.3em] px-3 py-1.5 rounded-xl border border-emerald-500/30">Save 25%</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
                        {PRICING_PLANS.map((plan, index) => {
                            const isCustom = plan.monthlyPrice === 'Custom';
                            const currentPrice = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
                            const savings = !isCustom ? (plan.monthlyPrice as number) - (plan.annualPrice as number) : 0;

                            return (
                                <div
                                    key={plan.name}
                                    className={`p-10 flex flex-col group animate-in fade-in slide-in-from-bottom duration-1000 delay-${index * 200} ${plan.popular ? 'glass-card-emerald' : 'glass-card'}`}
                                >
                                    <div className="mb-12">
                                        <div className="flex justify-between items-start mb-10">
                                            <div className={`p-5 rounded-[1.5rem] ${plan.popular ? 'bg-gradient-to-br from-blue-600 to-emerald-500 text-white' : 'bg-white/5 text-slate-400 border border-white/10'}`}>
                                                <plan.icon className="w-8 h-8" />
                                            </div>
                                            {plan.popular && (
                                                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-emerald-500/30">PREMIUM CHOICE</span>
                                            )}
                                        </div>
                                        <h3 className="text-2xl font-black text-white mb-2">{plan.name}</h3>
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-5xl font-black text-white tracking-tighter">{isCustom ? currentPrice : `$${currentPrice}`}</span>
                                                {!isCustom && <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">/ month</span>}
                                            </div>
                                            {billingCycle === 'annual' && !isCustom && (
                                                <div className="flex flex-col gap-1 mt-2">
                                                    <span className="text-emerald-400/80 text-[10px] font-black uppercase tracking-widest">
                                                        Billed at ${(plan.annualPrice as number) * 12}/year
                                                    </span>
                                                    <span className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                                                        You save ${savings * 12} per year
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-slate-400 text-sm mt-4 font-bold">{plan.description}</p>
                                    </div>

                                    <div className="space-y-5 mb-14 flex-grow">
                                        {plan.features.map((feature) => (
                                            <div key={feature} className="flex items-center gap-4">
                                                <div className="w-6 h-6 flex items-center justify-center bg-white/5 rounded-full border border-white/10 group-hover:border-secondary/30 transition-colors">
                                                    <Check className={`w-3 h-3 ${plan.popular ? 'text-secondary font-black' : 'text-slate-500'}`} strokeWidth={4} />
                                                </div>
                                                <span className="text-slate-400 text-sm font-bold tracking-tight group-hover:text-slate-200 transition-colors">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        href={plan.slug === 'brokerage' ? '#' : `/onboarding?plan=${plan.slug}&billing=${billingCycle}`}
                                        className={`w-full py-5 rounded-2xl font-black text-center transition-all duration-500 ${plan.popular
                                            ? 'bg-secondary text-primary shadow-[0_20px_40px_-10px_rgba(16,185,129,0.3)] hover:scale-[1.05] hover:shadow-secondary/50'
                                            : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20'
                                            }`}
                                    >
                                        {plan.cta}
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Features Preview (Bottom Section) */}
            <section id="features" className="py-32 px-10 border-t border-white/5 bg-black/40 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                        <div>
                            <h2 className="text-xs font-black uppercase tracking-[0.5em] text-blue-400 mb-6 opacity-80">Capabilities</h2>
                            <p className="text-4xl md:text-5xl font-black text-white tracking-tighter">Everything you need.</p>
                        </div>
                        <p className="text-slate-500 font-medium max-w-sm mb-2">Powering the next generation of real estate dominance through advanced data science.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="glass-card p-12 bg-white/[0.01] hover:bg-white/[0.04] group border-white/5 hover:border-blue-500/30">
                            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 text-blue-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border border-blue-500/20">
                                <ZapIcon className="w-7 h-7" />
                            </div>
                            <h4 className="text-2xl font-black text-white mb-5 tracking-tight">AI-Powered CRM</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-semibold opacity-80">Hyper-intelligent lead scoring and automated pipeline management tailored for elite teams.</p>
                        </div>
                        <div className="glass-card p-12 bg-white/[0.01] hover:bg-white/[0.04] group border-white/5 hover:border-emerald-500/30">
                            <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 text-emerald-400 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 border border-emerald-500/20">
                                <ShieldCheck className="w-7 h-7" />
                            </div>
                            <h4 className="text-2xl font-black text-white mb-5 tracking-tight">Market Insights</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-semibold opacity-80">Real-time property analysis and predictive analytics based on deep MLS indexing.</p>
                        </div>
                        <div className="glass-card p-12 bg-white/[0.01] hover:bg-white/[0.04] group border-white/5 hover:border-blue-500/30">
                            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 text-blue-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border border-blue-500/20">
                                <Building2 className="w-7 h-7" />
                            </div>
                            <h4 className="text-2xl font-black text-white mb-5 tracking-tight">Transaction Hub</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-semibold opacity-80">Unified workflow management from initial contact to final closing compliance and escrow.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Simple Footer */}
            <footer className="py-32 px-10 border-t border-white/5 text-center bg-black/60 relative z-10">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
                    <div className="text-left flex flex-col items-center md:items-start">
                        <span className="text-white font-black text-3xl tracking-tighter block mb-6">ReAgentPro</span>
                        <div className="flex flex-wrap justify-center md:justify-start gap-10 text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
                            <a href="#features" className="hover:text-emerald-400 transition-colors">Capabilities</a>
                            <a href="/support" className="hover:text-emerald-400 transition-colors">Support</a>
                            <a href="/privacy" className="hover:text-emerald-400 transition-colors">Security</a>
                            <a href="/contact" className="hover:text-emerald-400 transition-colors">Contact</a>
                        </div>
                    </div>
                    <div className="flex gap-8">
                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 hover:text-blue-400 transition-all duration-500 cursor-pointer border border-white/10 hover:border-blue-500/50 hover:scale-110 shadow-2xl" title="Twitter">
                            <Twitter className="w-6 h-6" />
                        </div>
                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 hover:text-emerald-400 transition-all duration-500 cursor-pointer border border-white/10 hover:border-emerald-500/50 hover:scale-110 shadow-2xl" title="Facebook">
                            <Facebook className="w-6 h-6" />
                        </div>
                        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 hover:text-blue-400 transition-all duration-500 cursor-pointer border border-white/10 hover:border-blue-500/50 hover:scale-110 shadow-2xl" title="Instagram">
                            <Instagram className="w-6 h-6" />
                        </div>
                    </div>
                </div>
                <div className="mt-20 text-[9px] font-black text-slate-600 uppercase tracking-[0.5em]">
                    © 2026 ReAgentPro Global Infrastructure. All Rights Reserved.
                </div>
            </footer>
        </div>
    );
}
