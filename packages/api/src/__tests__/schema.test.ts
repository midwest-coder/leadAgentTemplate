import { PropertySchema } from '../schema';

describe('PropertySchema Validation', () => {
    it('should validate a correct partial property payload', () => {
        const payload = {
            id: 'doc-123',
            mls_id: 'MLS-999',
            address: '123 Test St',
            price: 500000,
            status: 'Active',
            bedrooms: 3,
            bathrooms: 2,
            sqft: 1500,
            organization_id: 'org-abc'
        };

        const result = PropertySchema.safeParse(payload);
        expect(result.success).toBe(true);
        if (result.success) {
            expect(result.data.agent_notes).toEqual([]); // verify default
        }
    });

    it('should reject a payload missing critical fields', () => {
        const invalidPayload = {
            id: 'doc-123',
            // missing mls_id
            address: '123 Test St',
            price: 500000,
            status: 'Active',
            bedrooms: 3,
            bathrooms: 2,
            sqft: 1500,
            organization_id: 'org-abc'
        };

        const result = PropertySchema.safeParse(invalidPayload);
        expect(result.success).toBe(false);
    });

    it('should correctly parse the agent_notes when provided', () => {
        const payload = {
            id: 'doc-123',
            mls_id: 'MLS-999',
            address: '123 Test St',
            price: 500000,
            status: 'Active',
            bedrooms: 3,
            bathrooms: 2,
            sqft: 1500,
            organization_id: 'org-abc',
            agent_notes: [
                {
                    text: "Key under mat",
                    authorId: "user-123",
                    updatedAt: "2023-01-01T00:00:00Z"
                }
            ]
        };

        const result = PropertySchema.safeParse(payload);
        expect(result.success).toBe(true);
        if (result.success) {
            expect(result.data.agent_notes?.[0]?.text).toBe("Key under mat");
        }
    });
});
