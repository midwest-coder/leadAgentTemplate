import * as functions from "firebase-functions";
import { adminDb, adminAuth } from "@repo/database";

export const onCreateUser = functions.auth.user().onCreate(async (user) => {
    const { uid, email, displayName } = user;

    // Default to a sandbox org or parse from email domain (simplified for scaffolding)
    const emailDomain = email?.split('@')[1];
    let orgId = "sandbox-org";
    let role = "CLIENT"; // default role

    // Simple mock logic: If email belongs to our company, make them an admin of ReAgentPro org
    if (emailDomain === "reagentpro.com") {
        orgId = "reagentpro-internal";
        role = "ADMIN";
    } else if (emailDomain) {
        // Treat the domain as the tenant identifier for scaffolding
        orgId = emailDomain.replace(/\./g, '-');
        role = "AGENT";
    }

    // 1. Set Custom Claims on the Auth Token
    await adminAuth.setCustomUserClaims(uid, { org_id: orgId, role });

    // 2. Sync the user to the Firestore users collection
    await adminDb.collection("users").doc(uid).set({
        uid,
        email,
        displayName: displayName || "New User",
        org_id: orgId,
        role,
        createdAt: new Date().toISOString()
    });

    console.log(`Successfully provisioned user ${uid} for org ${orgId} with role ${role}.`);
});

export const inviteAgent = functions.https.onCall(async (data, context) => {
    // Ensure the caller is authenticated
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "Must be logged in.");
    }

    // Extract org_id from their token
    const callerOrgId = context.auth.token.org_id;
    const callerRole = context.auth.token.role;

    // Ensure they have permission to invite (Admins only)
    if (callerRole !== "ADMIN") {
        throw new functions.https.HttpsError("permission-denied", "Only admins can invite.");
    }

    const { targetEmail } = data;
    if (!targetEmail) {
        throw new functions.https.HttpsError("invalid-argument", "Target email is required.");
    }

    // Generate a secure invite code in the database
    const inviteRef = adminDb.collection("organizations").doc(callerOrgId).collection("invites").doc();
    await inviteRef.set({
        email: targetEmail,
        code: inviteRef.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
        status: "PENDING"
    });

    return { success: true, inviteCode: inviteRef.id };
});
