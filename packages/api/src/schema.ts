import { z } from "zod";

export const PropertySchema = z.object({
    id: z.string(),
    mls_id: z.string(),
    address: z.string(),
    price: z.number(),
    status: z.string(),
    bedrooms: z.number(),
    bathrooms: z.number(),
    sqft: z.number(),
    images: z.array(z.string()).optional(),
    organization_id: z.string(),
    agent_notes: z.array(z.object({
        text: z.string(),
        authorId: z.string(),
        updatedAt: z.string()
    })).optional().default([]),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional()
});

export type Property = z.infer<typeof PropertySchema>;
