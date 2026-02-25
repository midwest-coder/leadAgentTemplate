# Spec 12: Data Integrity & Backups (The DBA Agent)

## 1. Objective
To serve as the automated Database Administrator (DBA). This agent ensures that the MLS data remains accurate, the multi-tenant database remains performant, and that disaster recovery is always one click away.

## 2. Operational Tasks
1.  **MLS Pipeline Monitoring:** Monitors the cron jobs from `@specs/spec_03_pipeline.md`. If a sync fails or returns 0 results for a brokerage, the agent attempts a "Soft Restart" of the ingestion service.
2.  **Schema Consistency:** Verifies that all `organization_id` fields are populated and that no "orphaned" data exists outside of a valid tenant.
3.  **Backup Verification:** Performs a "Restore Drill" once a month in a staging environment to prove that the automated backups (Firebase) are actually functional.
4.  **Index Optimization:** Analyzes slow queries identified in `@specs/spec_09_telemetry.md` and proposes new database indexes to the Engineer Agent.

## 3. Self-Healing Logic
* **Data Conflict:** If the agent detects duplicate MLS listings, it triggers a "Deduplication" script based on the unique Property ID.
* **Corrupt Data:** If a listing is missing a critical field (e.g., Price or Address), the agent flags it for the `@specs/spec_14_feedback_triage.md` agent to investigate.

## 4. Agent Constraints
* **No Manual Deletes:** The agent can "Soft Delete" (archive) data but cannot permanently `DROP` or `DELETE` production data without human approval in Mission Control.
* **Performance Impact:** Maintenance tasks must be scheduled during "Off-Peak" hours (e.g., 2:00 AM MST) to avoid slowing down the app for agents.