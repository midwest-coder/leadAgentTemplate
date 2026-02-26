import { z } from "zod";

export const SystemLogSchema = z.object({
    id: z.string(),
    tenant_id: z.string(),
    level: z.enum(["INFO", "WARN", "ERROR", "CRITICAL"]),
    source: z.string(), // e.g., "sync-agent", "web-client", "firebase-functions"
    message: z.string(),
    stack_trace: z.string().optional(),
    metadata: z.record(z.any()).optional(),
    timestamp: z.string() // ISO 8601
});

export const AgentHeartbeatSchema = z.object({
    agent_id: z.string(),
    status: z.enum(["ONLINE", "OFFLINE", "DEGRADED"]),
    last_action: z.string(),
    version: z.string(),
    load_index: z.number().min(0).max(100), // 0-100%
    timestamp: z.string()
});

export const InterventionProposalSchema = z.object({
    id: z.string(),
    tenant_id: z.string(),
    error_id: z.string(),
    agent_reasoning: z.string(),
    proposed_fix: z.string(),
    risk_assessment: z.enum(["LOW", "MEDIUM", "HIGH"]),
    status: z.enum(["PENDING", "APPROVED", "REJECTED", "EXECUTED"]),
    approved_by: z.string().optional(),
    executed_at: z.string().optional(),
    createdAt: z.string()
});

export type SystemLog = z.infer<typeof SystemLogSchema>;
export type AgentHeartbeat = z.infer<typeof AgentHeartbeatSchema>;
export type InterventionProposal = z.infer<typeof InterventionProposalSchema>;
