import { NextResponse } from 'next/server';
import { adminDb } from '@repo/database';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        // Basic ping to ensure Admin SDK is initialized and Firestore is reachable
        await adminDb.collection('organizations').limit(1).get();

        return NextResponse.json(
            {
                status: 'UP',
                message: 'ReAgentPro Web and Firebase Services are online.',
                timestamp: new Date().toISOString()
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Health Check Failed: Database Unreachable", error);
        return NextResponse.json(
            {
                status: 'DOWN',
                message: 'Database connectivity failure.',
                timestamp: new Date().toISOString()
            },
            { status: 503 }
        );
    }
}
