"use server";

import { db } from '@repo/api';
import { collection, addDoc } from 'firebase/firestore';

/**
 * Initiates a 14-day free trial for a new tenant.
 * Bypasses credit card requirement for the initial onboarding phase.
 */
export async function startFreeTrial(planId: string, email: string, adminUid: string) {
    if (!email || !planId || !adminUid) {
        throw new Error("Missing required provisioning parameters.");
    }

    try {
        const emailParts = email.split('@');
        if (emailParts.length < 2) throw new Error("Invalid email format.");

        const username = emailParts[0];
        if (!username) throw new Error("Invalid email prefix.");

        const subdomain = username.toLowerCase().replace(/[^a-z0-9]/g, '');

        // Check for subdomain uniqueness
        const { getDocs, query, where } = await import('firebase/firestore');
        const q = query(collection(db, 'tenants'), where('subdomain', '==', subdomain));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            throw new Error(`The domain "${subdomain}" is already taken. Please try a different email or contact support.`);
        }

        const tenantName = username.charAt(0).toUpperCase() + username.slice(1) + " Agency";

        // Calculate trial end (14 days from now)
        const trialEndDate = new Date();
        trialEndDate.setDate(trialEndDate.getDate() + 14);

        await addDoc(collection(db, 'tenants'), {
            name: tenantName,
            subdomain: subdomain,
            admin_email: email,
            admin_uid: adminUid,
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
        // Security: Log full error to server, return specific message to client
        console.error('Provisioning Error [startFreeTrial]:', error);
        const errorMessage = error.message.includes("already taken")
            ? error.message
            : "Unable to initialize your trial. Please contact support or try again later.";
        throw new Error(errorMessage);
    }
}
