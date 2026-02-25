import { PropertySchema } from '@repo/api';

describe('Property Zod Schema Validation', () => {
    it('should correctly reject malformed property creation attempts', () => {
        const invalidPayload = {
            id: "123",
            mls_id: "MLS-999",
            // missing address and organization_id (required)
            price: "Not a number", // invalid type
            status: "active",
            bedrooms: 3,
            bathrooms: 2,
            sqft: 1500,
            images: [],
            agent_notes: [{ "authorId": "123" }] // missing text and updatedAt
        };

        const result = PropertySchema.safeParse(invalidPayload);
        expect(result.success).toBe(false);

        if (!result.success) {
            const errorPaths = result.error?.issues?.map(err => err.path.join('.')) || [];
            expect(errorPaths).toContain('address');
            expect(errorPaths).toContain('organization_id');
            expect(errorPaths).toContain('price');
            expect(errorPaths).toContain('agent_notes.0.text');
            expect(errorPaths).toContain('agent_notes.0.updatedAt');
        }
    });

    it('should accept valid property payloads', () => {
        const validPayload = {
            id: "123",
            mls_id: "MLS-999",
            address: "123 Valid St",
            price: 500000,
            status: "active",
            bedrooms: 3,
            bathrooms: 2,
            sqft: 1500,
            images: ["http://example.com/img.jpg"],
            organization_id: "org-xyz",
            agent_notes: [{ text: "Nice", authorId: "123", updatedAt: "2024-01-01" }]
        };

        const result = PropertySchema.safeParse(validPayload);
        expect(result.success).toBe(true);
    });
});
