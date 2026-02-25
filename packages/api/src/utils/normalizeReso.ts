import { Property } from "../schema";

export function normalizeResoPayload(item: any, orgId: string): Partial<Property> {
    if (!item.ListingKey) {
        throw new Error("Invalid RESO payload: Missing ListingKey");
    }

    return {
        mls_id: item.ListingKey,
        address: item.UnparsedAddress || "Unknown Address",
        price: item.ListPrice || 0,
        status: item.StandardStatus || "Unknown",
        bedrooms: item.BedroomsTotal || 0,
        bathrooms: item.BathroomsTotalInteger || 0,
        sqft: item.BuildingAreaTotal || 0,
        images: item.Media && Array.isArray(item.Media) ? item.Media.map((m: any) => m.MediaURL) : [],
        organization_id: orgId,
    };
}
