import { normalizeResoPayload } from '../normalizeReso';

describe('normalizeResoPayload', () => {
    it('should correctly normalize a valid RESO payload', () => {
        const mockReso = {
            ListingKey: "MLS-1001",
            UnparsedAddress: "123 Ocean View Dr, Malibu, CA",
            ListPrice: 4500000,
            StandardStatus: "Active",
            BedroomsTotal: 4,
            BathroomsTotalInteger: 3,
            BuildingAreaTotal: 3200,
            Media: [{ MediaURL: "https://example.com/1.jpg" }]
        };

        const result = normalizeResoPayload(mockReso, "org-abc");

        expect(result.mls_id).toBe("MLS-1001");
        expect(result.address).toBe("123 Ocean View Dr, Malibu, CA");
        expect(result.price).toBe(4500000);
        expect(result.status).toBe("Active");
        expect(result.bedrooms).toBe(4);
        expect(result.bathrooms).toBe(3);
        expect(result.sqft).toBe(3200);
        expect(result.images).toEqual(["https://example.com/1.jpg"]);
        expect(result.organization_id).toBe("org-abc");
    });

    it('should throw an error if ListingKey is missing', () => {
        const invalidReso = {
            UnparsedAddress: "123 Ocean View Dr",
            ListPrice: 4500000,
        };

        expect(() => normalizeResoPayload(invalidReso, "org-abc")).toThrow('Invalid RESO payload: Missing ListingKey');
    });

    it('should safely handle missing optional fields with defaults', () => {
        const minimalReso = {
            ListingKey: "MLS-999"
        };

        const result = normalizeResoPayload(minimalReso, "org-xyz");

        expect(result.mls_id).toBe("MLS-999");
        expect(result.address).toBe("Unknown Address");
        expect(result.price).toBe(0);
        expect(result.bedrooms).toBe(0);
        expect(result.images).toEqual([]);
        expect(result.organization_id).toBe("org-xyz");
    });
});
