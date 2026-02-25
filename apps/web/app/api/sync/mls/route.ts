import { NextResponse } from 'next/server';
import { adminDb } from '@repo/database';
import { normalizeResoPayload } from '@repo/api';

export const dynamic = 'force-dynamic';

// Mock RESO Web API Payload
const MOCK_RESO_PAYLOAD = [
    {
        ListingKey: "MLS-1001",
        UnparsedAddress: "123 Ocean View Dr, Malibu, CA 90265",
        ListPrice: 4500000,
        StandardStatus: "Active",
        BedroomsTotal: 4,
        BathroomsTotalInteger: 3,
        BuildingAreaTotal: 3200,
        Media: [{ MediaURL: "https://example.com/images/mls1001_1.jpg" }]
    },
    {
        ListingKey: "MLS-1002",
        UnparsedAddress: "777 Highland Ave, Los Angeles, CA 90028",
        ListPrice: 850000,
        StandardStatus: "Pending",
        BedroomsTotal: 2,
        BathroomsTotalInteger: 2,
        BuildingAreaTotal: 1100,
        Media: [{ MediaURL: "https://example.com/images/mls1002_1.jpg" }]
    }
];

export async function POST(request: Request) {
    try {
        const authHeader = request.headers.get('authorization');

        // Ensure only authorized CRON jobs can trigger the sync
        // In production, sync with a secure environment variable
        if (authHeader !== `Bearer ${process.env.CRON_SECRET || 'dev-cron-secret'}`) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const orgId = searchParams.get('org_id');

        if (!orgId) {
            return NextResponse.json({ error: 'Missing org_id query parameter' }, { status: 400 });
        }

        let updatedCount = 0;
        let insertedCount = 0;

        const batch = adminDb.batch();
        const listingsRef = adminDb.collection("listings");

        for (const item of MOCK_RESO_PAYLOAD) {
            // Find existing listing by mls_id and org_id
            const querySnapshot = await listingsRef
                .where("mls_id", "==", item.ListingKey)
                .where("organization_id", "==", orgId)
                .limit(1)
                .get();

            const normalizedData = {
                ...normalizeResoPayload(item, orgId),
                updatedAt: new Date().toISOString()
            };

            if (!querySnapshot.empty) {
                // Update existing record, preserving local agent_notes
                const docRef = querySnapshot.docs[0].ref;
                batch.set(docRef, normalizedData, { merge: true });
                updatedCount++;
            } else {
                // Insert new record
                const newDocRef = listingsRef.doc();
                batch.set(newDocRef, {
                    ...normalizedData,
                    agent_notes: [], // Initialize empty notes for new ingestions
                    createdAt: new Date().toISOString()
                });
                insertedCount++;
            }
        }

        // Commit all changes
        await batch.commit();

        return NextResponse.json({
            success: true,
            message: `Ingestion successful.`,
            stats: { updatedCount, insertedCount }
        });
    } catch (error: any) {
        console.error("MLS Sync Error:", error);
        return NextResponse.json({ error: 'Internal Server Error', details: error.message }, { status: 500 });
    }
}
