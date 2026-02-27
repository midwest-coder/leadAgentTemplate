"use client";
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Shield, ArrowRight, Loader2 } from 'lucide-react';
import { createCheckoutSession } from '../actions/stripe';

function OnboardingContent() {
    const searchParams = useSearchParams();
    const plan = searchParams.get('plan') || 'solo';
    const [email, setEmail] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const { url } = await createCheckoutSession(plan, email);
            if (url) {
                window.location.href = url;
            } else {
                throw new Error("Failed to create checkout session");
            }
        } catch (err: any) {
            console.error(err);
            setError(err.message || "Something went wrong. Please try again.");
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md relative z-10">
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center border border-secondary/20">
                        <Shield className="w-8 h-8 text-secondary" />
                    </div>
                    <span className="text-white font-black text-3xl tracking-tighter">ReAgentPro</span>
                </div>
                <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Activate Your {plan.charAt(0).toUpperCase() + plan.slice(1)} Plan</h1>
                <p className="text-slate-400 font-medium">Enter your email to start your premium subscription.</p>
            </div>

            <div className="glass-card p-10 bg-[#0f172a]/40 border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-bold text-slate-400 mb-2 px-1">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-secondary/50 focus:ring-1 focus:ring-secondary/50 transition-all font-medium"
                        />
                    </div>

                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm font-bold animate-in fade-in slide-in-from-top-1">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full glass-button-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100"
                    >
                        {isLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                Continue to Secure Payment <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>
            </div>

            <p className="mt-8 text-center text-slate-500 text-xs font-bold uppercase tracking-widest">
                Secure Stripe Checkout &bull; SSL Encrypted
            </p>
        </div>
    );
}

export default function OnboardingPage() {
    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-8 font-sans">
            {/* Ambient Background Glows */}
            <div className="premium-glow-teal top-1/4 -left-1/4 opacity-20" />
            <div className="premium-glow-blue bottom-1/4 -right-1/4 opacity-20" />

            <Suspense fallback={
                <div className="w-full max-w-md relative z-10 text-center">
                    <Loader2 className="w-10 h-10 text-secondary animate-spin mx-auto mb-4" />
                    <p className="text-slate-400 font-medium">Preparing secure checkout...</p>
                </div>
            }>
                <OnboardingContent />
            </Suspense>
        </div>
    );
}
