/**
 * Spec 03 Verification Script
 * 
 * Usage: 
 * pnpm tsx scripts/verify_sync.ts
 * 
 * Purpose:
 * Hits the local Next.js API route to simulate a CRON job ingestion
 * of the MLS RESO payload, verifying Firestore population and TanStack Query readiness.
 */

async function verifyMlsSync() {
    console.log("🚀 Starting MLS Sync Verification...");

    // Simulate the Auth Token required by the Webhook
    const cronSecret = process.env.CRON_SECRET || 'dev-cron-secret';
    // Simulate a Tenant Organization ID
    const orgId = 'org-verification-test-123';

    try {
        console.log(`📡 Hitting /api/sync/mls with org_id=${orgId}`);
        const response = await fetch(`http://localhost:3000/api/sync/mls?org_id=${orgId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${cronSecret}`,
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();

        if (response.ok) {
            console.log("✅ Sync Successful!");
            console.log("📊 Payload:", JSON.stringify(data, null, 2));
            console.log("\nNext Steps for Validation:");
            console.log("1. Open http://localhost:3000/dashboard");
            console.log(`2. Ensure you are logged in as a user belonging to org_id: ${orgId}`);
            console.log("3. Verify TanStack Query loads the properties and infinite scrolling paginates the results.");
        } else {
            console.error("❌ Sync Failed!");
            console.error("Error:", data);
        }

    } catch (error) {
        console.error("💥 Network Error:", error);
        console.log("Make sure the Next.js development server is running on port 3000");
    }
}

verifyMlsSync();
