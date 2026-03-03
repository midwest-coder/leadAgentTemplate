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
        <div className="min-h-screen bg-[#020617] selection:bg-secondary/30 text-[#f1f5f9] font-sans transition-colors duration-1000">
            {/* Ambient Background Layer */}
            <div className="fixed inset-0 z-0">
                <div className="premium-glow-teal -top-[400px] -left-[200px] opacity-[0.15] animate-pulse" />
                <div className="premium-glow-blue top-[100px] -right-[100px] opacity-[0.1]" />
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
            <section className="relative pt-40 pb-24 px-10 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32 relative z-10">
                    <div className="flex-[1.4] text-left animate-in fade-in slide-in-from-left duration-1000">
                        <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-secondary mb-8">
                            <ZapIcon className="w-3.5 h-3.5 fill-current" />
                            Next-Gen Real Estate Ops
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter text-white mb-10">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-emerald-200">ReAgentPro:</span> <br />
                            Elevate Your <br />
                            Business.
                        </h1>
                        <p className="text-slate-400 text-xl md:text-2xl font-medium mb-16 max-w-2xl leading-relaxed">
                            The elite infrastructure for modern agents, teams, and brokerages. <br className="hidden md:block" />
                            Built with AI-powered transparency and deep-indexing as standard.
                        </p>
                        <div className="flex flex-wrap items-center gap-8">
                            <Link href="/onboarding?plan=solo" className="glass-button-primary">
                                Start Free Trial
                            </Link>
                            <button className="glass-button-secondary flex items-center gap-3">
                                <Play className="w-5 h-5 fill-white" /> View Demo
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 relative animate-in fade-in zoom-in duration-1000 delay-300">
                        <div className="relative z-10 animate-float translate-x-12">
                            <div className="scale-110">
                                <Image
                                    src="/hero-graphic.png"
                                    alt="Hero Isometric Graphic"
                                    width={1600}
                                    height={1600}
                                    className="w-full h-auto drop-shadow-[0_0_100px_rgba(16,185,129,0.3)] filter contrast-125"
                                    priority
                                />
                            </div>
                        </div>
                        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[140%] h-40 bg-secondary/20 blur-[150px] opacity-40 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-32 px-10 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom duration-700">
                        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary mb-4">Pricing Ecosystem</h2>
                        <p className="text-4xl font-black text-white tracking-tight mb-12">Scale your empire at any size.</p>

                        {/* Pricing Toggle */}
                        <div className="flex items-center justify-center gap-6 mb-12">
                            <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
                            <button
                                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                                className="relative w-16 h-8 bg-white/5 rounded-full border border-white/10 p-1 group transition-all duration-500 hover:border-secondary/50"
                            >
                                <div className={`absolute top-1 bottom-1 w-6 bg-secondary rounded-full transition-all duration-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] ${billingCycle === 'annual' ? 'left-9' : 'left-1'}`} />
                            </button>
                            <div className="flex items-center gap-3">
                                <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${billingCycle === 'annual' ? 'text-white' : 'text-slate-500'}`}>Annual</span>
                                <span className="bg-secondary/20 text-secondary text-[8px] font-black uppercase tracking-[0.2em] px-2 py-1 rounded-md border border-secondary/30">Save up to 25%</span>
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
                                        <div className="flex justify-between items-start mb-6">
                                            <div className={`p-4 rounded-2xl ${plan.popular ? 'bg-secondary text-primary' : 'bg-white/5 text-slate-400'}`}>
                                                <plan.icon className="w-8 h-8" />
                                            </div>
                                            {plan.popular && (
                                                <span className="bg-secondary/20 text-secondary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-secondary/30">Most Popular</span>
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
            <section id="features" className="py-24 px-8 border-t border-white/5 bg-black/20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-black text-white mb-16 tracking-tight">Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="glass-card p-10 bg-white/[0.02] hover:bg-white/[0.05]">
                            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6 text-secondary">
                                <ZapIcon className="w-6 h-6" />
                            </div>
                            <h4 className="text-xl font-black text-white mb-4">AI-Powered CRM</h4>
                            <p className="text-slate-500 text-sm leading-relaxed font-medium">Hyper-intelligent lead scoring and automated pipeline management tailored for elite agents.</p>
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
                            <a href="#features" className="hover:text-white transition-colors">Features</a>
                            <a href="/support" className="hover:text-white transition-colors">Support</a>
                            <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="/contact" className="hover:text-white transition-colors">Contact</a>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-secondary transition-colors cursor-pointer border border-white/10" title="Twitter">
                            <Twitter className="w-5 h-5" />
                        </div>
                        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-secondary transition-colors cursor-pointer border border-white/10" title="Facebook">
                            <Facebook className="w-5 h-5" />
                        </div>
                        <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-500 hover:text-secondary transition-colors cursor-pointer border border-white/10" title="Instagram">
                            <Instagram className="w-5 h-5" />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
