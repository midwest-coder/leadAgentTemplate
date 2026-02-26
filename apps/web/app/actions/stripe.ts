"use server";

import Stripe from 'stripe';

const stripe = process.env.STRIPE_SECRET_KEY
    ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' })
    : null;

/**
 * Plan Pricing IDs (To be populated by User Proxy in .env)
 */
const PLAN_PRICE_IDS: Record<string, string> = {
    solo: process.env.STRIPE_PRICE_ID_SOLO as string,
    lead: process.env.STRIPE_PRICE_ID_LEAD as string,
    brokerage: process.env.STRIPE_PRICE_ID_BROKERAGE as string,
};

export async function createCheckoutSession(planId: string, email: string) {
    const priceId = PLAN_PRICE_IDS[planId];

    if (!priceId) {
        throw new Error(`Invalid plan ID: ${planId}`);
    }

    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?session_id={CHECKOUT_SESSION_ID}&plan=${planId}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/marketing`,
            customer_email: email,
            subscription_data: {
                metadata: {
                    planId: planId,
                },
            },
        });

        return { sessionId: session.id, url: session.url };
    } catch (error: any) {
        console.error('Stripe Checkout Error:', error);
        throw new Error('Failed to initialize subscription checkout.');
    }
}
