"use server";

import { db } from '@repo/api';
import { collection, addDoc } from 'firebase/firestore';

/**
 * Initiates a 14-day free trial for a new tenant.
 * Bypasses credit card requirement for the initial onboarding phase.
 */
export async function startFreeTrial(planId: string, email: string) {
    if (!email || !planId) {
        throw new Error("Missing required provisioning parameters.");
    }

    try {
        const emailParts = email.split('@');
        if (emailParts.length < 2) throw new Error("Invalid email format.");

        const username = emailParts[0];
        if (!username) throw new Error("Invalid email prefix.");

        const tenantName = username.charAt(0).toUpperCase() + username.slice(1) + " Agency";
        const subdomain = username.toLowerCase().replace(/[^a-z0-9]/g, '');

        // Calculate trial end (14 days from now)
        const trialEndDate = new Date();
        trialEndDate.setDate(trialEndDate.getDate() + 14);

        await addDoc(collection(db, 'tenants'), {
            name: tenantName,
            subdomain: subdomain,
            admin_email: email,
            plan: planId,
            status: 'trial',
            provisionedAt: new Date().toISOString(),
            trial_end: trialEndDate.toISOString(),
            stripeCustomerId: null, // To be filled when user upgrades
            stripeSubscriptionId: null, // To be filled when user upgrades
        });

        console.log(`Trial provisioned successfully for ${email} on ${subdomain}`);

        return { success: true, subdomain };
    } catch (error: any) {
        // Security: Log full error to server, return generic message to client
        console.error('Provisioning Error [startFreeTrial]:', error);
        throw new Error("Unable to initialize your trial. Please contact support or try again later.");
    }
}
