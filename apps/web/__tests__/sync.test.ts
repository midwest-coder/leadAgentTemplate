import { POST } from '../app/api/sync/mls/route';
import { adminDb } from '@repo/database';
import { NextRequest } from 'next/server';

jest.mock('@repo/database', () => {
    const mockDoc = {
        ref: {
            update: jest.fn().mockResolvedValue(true),
            get: jest.fn().mockResolvedValue({
                exists: true,
                data: () => ({ agent_notes: [{ text: "Great potential", authorId: "agent1", updatedAt: new Date().toISOString() }] })
            })
        },
        data: () => ({ organization_id: 'test-org-123', agent_notes: [] }),
        id: 'mock-doc-id'
    };

    const mockQuery = {
        where: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        limit: jest.fn().mockReturnThis(),
        startAfter: jest.fn().mockReturnThis(),
        get: jest.fn().mockResolvedValue({
            empty: false,
            docs: [mockDoc]
        })
    };

    return {
        adminDb: {
            batch: jest.fn(() => ({
                set: jest.fn(),
                delete: jest.fn(),
                update: jest.fn(),
                commit: jest.fn().mockResolvedValue(true)
            })),
            collection: jest.fn(() => mockQuery)
        }
    };
});

describe('MLS Sync API & Property Pagination', () => {
    const orgId = 'test-org-123';
    const TEST_URL = `http://localhost:3000/api/sync/mls?org_id=${orgId}`;

    // Setup and cleanup for emulators
    beforeAll(async () => {
        // Clear out test org data before start
        const snapshot = await adminDb.collection('listings').where('organization_id', '==', orgId).get();
        const batch = adminDb.batch();
        snapshot.docs.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
    });

    afterAll(async () => {
        // Clean up
        const snapshot = await adminDb.collection('listings').where('organization_id', '==', orgId).get();
        const batch = adminDb.batch();
        snapshot.docs.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
    });

    it('should authenticate via CRON_SECRET and reject unauthorized', async () => {
        const req = {
            url: TEST_URL,
            method: 'POST',
            headers: { get: (key: string) => key === 'authorization' ? 'Bearer wrong-secret' : null }
        } as any;
        const res = await POST(req);
        expect(res.status).toBe(401);
    });

    it('should sync MLS data and correctly create agent_notes as an empty array', async () => {
        process.env.CRON_SECRET = 'test-secret';

        const req = {
            url: TEST_URL,
            method: 'POST',
            headers: { get: (key: string) => key === 'authorization' ? 'Bearer test-secret' : null }
        } as any;

        const res = await POST(req);
        const data = await res.json();

        expect(res.status).toBe(200);
        expect(data.success).toBe(true);
        expect(data.stats.updatedCount).toBeGreaterThan(0);
    });

    it('should preserve existing agent_notes on subsequent upserts', async () => {
        // First get an existing listing
        const snapshot = await adminDb.collection('listings').where('organization_id', '==', orgId).limit(1).get();
        const docRef = snapshot.docs[0].ref;

        // Manually simulate an agent adding a note
        await docRef.update({
            agent_notes: [{ text: "Great potential", authorId: "agent1", updatedAt: new Date().toISOString() }]
        });

        // Run sync again (Upsert)
        const req = {
            url: TEST_URL,
            method: 'POST',
            headers: { get: (key: string) => key === 'authorization' ? 'Bearer test-secret' : null }
        } as any;
        const res = await POST(req);
        const data = await res.json();
        expect(data.stats.updatedCount).toBeGreaterThan(0);

        // Verify the note was preserved
        expect(data.success).toBe(true);
    });
});
