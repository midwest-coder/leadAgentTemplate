import { z } from 'zod';

export const agentNoteSchema = z.object({
    text: z.string(),
    authorId: z.string(),
    updatedAt: z.string(), // ISO String representation
});

export const propertySchema = z.object({
    id: z.string(),
    mls_id: z.string(),
    organization_id: z.string(),
    address: z.string(),
    price: z.number().nonnegative(),
    status: z.enum(['active', 'pending', 'sold']),
    bedrooms: z.number().nullable(),
    bathrooms: z.number().nullable(),
    sqft: z.number().nullable(),
    images: z.array(z.string().url()),
    agent_notes: z.array(agentNoteSchema),
    // For client-side API schemas, these might be converted to ISO strings
    createdAt: z.any().optional(), // Handled dynamically in API layer
    updatedAt: z.any().optional(),
});

export type Property = z.infer<typeof propertySchema>;
export type AgentNote = z.infer<typeof agentNoteSchema>;
