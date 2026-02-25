import { getProperties } from '../app/actions/property';
import { adminDb } from '@repo/database';

jest.mock('@repo/database', () => {
    const mockBatch = {
        set: jest.fn(),
        delete: jest.fn(),
        commit: jest.fn().mockResolvedValue(true)
    };
    return {
        adminDb: {
            batch: jest.fn(() => mockBatch),
            collection: jest.fn(() => ({
                doc: jest.fn(() => ({ ref: 'mock-ref' })),
                where: jest.fn().mockReturnThis(),
                orderBy: jest.fn().mockReturnThis(),
                startAfter: jest.fn().mockReturnThis(),
                limit: jest.fn().mockReturnThis(),
                get: jest.fn().mockResolvedValue({
                    empty: true,
                    docs: []
                })
            }))
        }
    };
});

describe('Property Pagination Server Action', () => {
    const orgId = 'pagination-org-123';

    beforeAll(async () => {
        // Seed 25 properties
        const batch = adminDb.batch();
        const listingsRef = adminDb.collection('listings');
        for (let i = 0; i < 25; i++) {
            const docRef = listingsRef.doc();
            batch.set(docRef, {
                mls_id: `MLS-PAGE-${i.toString().padStart(3, '0')}`,
                organization_id: orgId,
                address: `Test Addr ${i}`,
                price: 100000 + i,
                agent_notes: [],
                createdAt: new Date().toISOString()
            });
        }
        await batch.commit();
    });

    afterAll(async () => {
        const snapshot = await adminDb.collection('listings').where('organization_id', '==', orgId).get();
        const batch = adminDb.batch();
        snapshot.docs.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
    });

    it('should query without throwing node execution errors', async () => {
        // First page (10 properties)
        const page1 = await getProperties(orgId, 10);
        expect(page1.properties).toBeDefined();
    });

    // Second page (10 properties)
});
