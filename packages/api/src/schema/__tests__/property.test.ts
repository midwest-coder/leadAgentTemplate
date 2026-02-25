import { propertySchema, agentNoteSchema } from '../property';

describe('Zod Validation Schemas', () => {
    describe('agentNoteSchema', () => {
        it('should validate a correct agent note', () => {
            const validNote = {
                text: 'This is a great property for the smith family.',
                authorId: 'agent_123',
                updatedAt: new Date().toISOString()
            };
            expect(() => agentNoteSchema.parse(validNote)).not.toThrow();
        });

        it('should reject missing text fields', () => {
            const invalidNote = { authorId: 'agent_123', updatedAt: new Date().toISOString() };
            expect(() => agentNoteSchema.parse(invalidNote)).toThrow();
        });
    });

    describe('propertySchema', () => {
        it('should validate a full property match', () => {
            const validProperty = {
                id: 'doc_1',
                mls_id: 'MLS_999',
                organization_id: 'org_abc',
                address: '123 Fake St, Springfield',
                price: 450000,
                status: 'active',
                bedrooms: 3,
                bathrooms: 2,
                sqft: 1500,
                images: ['https://example.com/image1.jpg'],
                agent_notes: []
            };

            const result = propertySchema.safeParse(validProperty);
            expect(result.success).toBe(true);
        });

        it('should reject negative prices', () => {
            const invalidProperty = {
                id: 'doc_1',
                mls_id: 'MLS_999',
                organization_id: 'org_abc',
                address: '123 Fake St, Springfield',
                price: -100, // Invalid
                status: 'active',
                bedrooms: 3,
                bathrooms: 2,
                sqft: 1500,
                images: [],
                agent_notes: []
            };

            const result = propertySchema.safeParse(invalidProperty);
            expect(result.success).toBe(false);
        });

        it('should accept nulls for beds/baths/sqft as per schema', () => {
            const validPropertyWithNulls = {
                id: 'doc_1',
                mls_id: 'MLS_999',
                organization_id: 'org_abc',
                address: 'Land Lot 55',
                price: 150000,
                status: 'pending',
                bedrooms: null,
                bathrooms: null,
                sqft: null,
                images: [],
                agent_notes: []
            };

            const result = propertySchema.safeParse(validPropertyWithNulls);
            expect(result.success).toBe(true);
        });
    });
});
