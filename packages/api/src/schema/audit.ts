import { z } from "zod";

/**
 * Audit Log Schema for tracking AI operations and "God-Mode" transparency.
 */
export const AuditLogSchema = z.object({
    id: z.string(),
    agent_id: z.string().optional(),
    tenant_id: z.string().optional(),
    action: z.string(),
    details: z.string(),
    impact_level: z.enum(["NONE", "LOW", "MEDIUM", "HIGH"]),
    metadata: z.record(z.any()).optional(),
    timestamp: z.string()
});

export type AuditLog = z.infer<typeof AuditLogSchema>;
