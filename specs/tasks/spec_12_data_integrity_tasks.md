# Spec 12: Data Integrity & Backups Tasks

## 2. Operational Tasks
- [ ] Monitor Spec 03 MLS cron jobs; execute "Soft Restarts" for failed syncs or 0-results.
- [ ] Verify `organization_id` population and query for "orphaned" schema data.
- [ ] Execute monthly "Restore Drills" in staging to prove database backups are fully functional.
- [ ] Analyze slow queries referenced in Spec 09 Telemetry and propose Database index optimizations.

## 3. Self-Healing Logic
- [ ] Trigger an automated "Deduplication" script upon detecting duplicate Property IDs in the MLS payload.
- [ ] Flag corrupt data missing critical fields (Price, Address) to the PM Agent (Spec 14).

## 4. Agent Constraints
- [ ] Restrict automated deletions to "Soft Deletes" (archives); prohibit hard DROP/DELETE commands without human override.
- [ ] Schedule all database maintenance tasks during Off-Peak hours (e.g., 2:00 AM MST) to minimize app impact.
