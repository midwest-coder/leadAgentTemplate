import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { headers } from 'next/headers';
import { db } from '@repo/api';
import { collection, addDoc } from 'firebase/firestore';

export const dynamic = 'force-dynamic';

const stripe = process.env.STRIPE_SECRET_KEY
    ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' })
    : null;

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
    if (!stripe || !webhookSecret) {
        console.error("Stripe secrets missing in environment.");
        return new NextResponse("Configuration Error", { status: 500 });
    }

    const body = await req.text();
    const signature = headers().get('stripe-signature') as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
        console.error(`Webhook signature verification failed: ${err.message}`);
        return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;
        const { planId } = session.metadata || {};
        const email = session.customer_details?.email;

        if (planId && email) {
            console.log(`Payment confirmed for ${email}. Provisioning tenant for plan: ${planId}`);

            try {
                // 1. Provision the Tenant automatically
                const tenantName = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1) + " Agency";
                const subdomain = email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');

                await addDoc(collection(db, 'tenants'), {
                    name: tenantName,
                    subdomain: subdomain,
                    admin_email: email,
                    plan: planId,
                    status: 'active',
                    provisionedAt: new Date().toISOString(),
                    stripeCustomerId: session.customer as string,
                    stripeSubscriptionId: session.subscription as string,
                });

                console.log(`Tenant ${subdomain} provisioned successfully.`);
            } catch (error) {
                console.error('Failed to provision tenant:', error);
                return new NextResponse('Internal Server Error during provisioning', { status: 500 });
            }
        }
    }

    return new NextResponse('ok', { status: 200 });
}
