"use client";
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Shield, ArrowRight, Loader2, User, Lock, Mail } from 'lucide-react';
import { startFreeTrial } from '../actions/provisioning';
import { auth } from '@repo/api';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

function OnboardingContent() {
    const searchParams = useSearchParams();
    const plan = searchParams.get('plan') || 'solo';
    const [fullName, setFullName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            // 1. Create Firebase Auth User
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 2. Update Profile with Name
            await updateProfile(user, { displayName: fullName });

            // 3. Initiate Tenant Provisioning
            const result = await startFreeTrial(plan, email, user.uid);

            if (result.success) {
                window.location.href = `/auth/callback?trial=true&subdomain=${result.subdomain}`;
            } else {
                throw new Error("Provisioning failed");
            }
        } catch (err: any) {
            console.error(err);
            let userFriendlyError = "We couldn't start your trial. Please check your details and try again.";

            if (err.code === 'auth/email-already-in-use') {
                userFriendlyError = "This email is already registered. Please try logging in or use a different email.";
            } else if (err.code === 'auth/weak-password') {
                userFriendlyError = "Password should be at least 6 characters.";
            } else if (err.message && err.message.includes("domain")) {
                userFriendlyError = err.message;
            }

            setError(userFriendlyError);
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-500">
            <div className="text-center mb-10">
                <div className="inline-flex items-center gap-3 mb-8">
                    <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        <Shield className="w-8 h-8 text-emerald-400" />
                    </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">Start Your 14-Day Free Trial</h1>
                <p className="text-slate-400 font-medium tracking-tight opacity-80 uppercase text-[10px] tracking-[0.3em]">No credit card required &bull; ready in seconds</p>
            </div>

            <div className="glass-card p-10 bg-[#0f172a]/40 border-white/5 shadow-[0_0_80px_rgba(0,0,0,0.6)]">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="fullname" className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-1">Full Name</label>
                        <div className="relative group">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors">
                                <User className="w-5 h-5" />
                            </div>
                            <input
                                id="fullname"
                                type="text"
                                required
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="John Doe"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-6 py-5 text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all font-bold text-lg"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-1">Email Address</label>
                        <div className="relative group">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors">
                                <Mail className="w-5 h-5" />
                            </div>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-6 py-5 text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all font-bold text-lg"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-1">Create Password</label>
                        <div className="relative group">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors">
                                <Lock className="w-5 h-5" />
                            </div>
                            <input
                                id="password"
                                type="password"
                                required
                                minLength={6}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-16 pr-6 py-5 text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all font-bold text-lg"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-bold animate-shake">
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
                                Launch My Dashboard <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>
                </form>
            </div>

            <p className="mt-8 text-center text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
                Instant Provisioning &bull; Cloud Secured
            </p>
        </div>
    );
}

export default function OnboardingPage() {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-8 font-sans overflow-hidden relative">
            {/* Ambient Background Glows */}
            <div className="premium-glow-emerald top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 blur-[300px]" />
            <div className="premium-glow-blue top-[10%] right-[10%] opacity-10" />
            <div className="premium-grid absolute inset-0 opacity-30" />

            <Suspense fallback={
                <div className="w-full max-w-md relative z-10 text-center">
                    <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-white/10 animate-pulse">
                        <Loader2 className="w-10 h-10 text-emerald-500/40 animate-spin" />
                    </div>
                    <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-[10px]">Initializing Trial Engine...</p>
                </div>
            }>
                <OnboardingContent />
            </Suspense>
        </div>
    );
}
