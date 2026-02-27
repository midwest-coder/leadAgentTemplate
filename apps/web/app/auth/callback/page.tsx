"use client";

import React, { Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Loader2, CheckCircle2 } from 'lucide-react';

function CallbackContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const isTrial = searchParams.get('trial') === 'true';
    const subdomain = searchParams.get('subdomain');

    useEffect(() => {
        // Simulate a brief "Success" state before redirecting to the tenant dashboard
        const timer = setTimeout(() => {
            if (subdomain) {
                // In this multi-tenant architecture, we redirect to the root with the tenant param
                router.push(`/?tenant=${subdomain}`);
            } else {
                router.push('/marketing');
            }
        }, 2500);

        return () => clearTimeout(timer);
    }, [subdomain, router]);

    return (
        <div className="text-center animate-in fade-in zoom-in duration-500">
            <div className="flex justify-center mb-8">
                <div className="relative">
                    <div className="absolute inset-0 bg-secondary/20 blur-2xl rounded-full scale-150" />
                    <CheckCircle2 className="w-20 h-20 text-secondary relative z-10" />
                </div>
            </div>

            <h1 className="text-4xl font-black text-white mb-4 tracking-tight">
                {isTrial ? "Trial Activated!" : "Welcome Back!"}
            </h1>

            <p className="text-slate-400 text-lg font-medium mb-10 max-w-sm mx-auto">
                {subdomain
                    ? `Your workspace "${subdomain}" is ready. Launching your dashboard now...`
                    : "Finalizing your session. Redirecting..."
                }
            </p>

            <div className="flex justify-center">
                <Loader2 className="w-8 h-8 text-secondary/40 animate-spin" />
            </div>
        </div>
    );
}

export default function AuthCallbackPage() {
    return (
        <main className="min-h-screen bg-[#020617] flex items-center justify-center p-8 overflow-hidden relative">
            {/* Background Glows */}
            <div className="premium-glow-teal top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />

            <Suspense fallback={<Loader2 className="w-10 h-10 text-secondary animate-spin" />}>
                <CallbackContent />
            </Suspense>
        </main>
    );
}
