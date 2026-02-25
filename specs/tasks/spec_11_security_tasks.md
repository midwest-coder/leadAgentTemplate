# Spec 11: Security & Auditing Tasks

## 3. Operational Tasks
- [ ] Configure Dependabot or Snyk for weekly scanning of all `pnpm` dependencies.
- [ ] Automate critical CVE patching to generate Pull Requests.
- [ ] Schedule monthly "Shadow Queries" testing RLS policies (from Spec 02) across tenant boundaries.

## 4. Reporting
- [ ] Feed all security threats and automated patches into the Mission Control dashboard (Spec 15).
- [ ] Implement an immediate "Kill Switch" notification procedure for critical breaches.

## 5. Agent Constraints
- [ ] Enforce "Least Privilege" for the Security Agent (Read-Only to production data, Write to dependency configurations).
- [ ] Block "Shadow Changes" by strictly adhering to the Spec 08 CI/CD pipeline for all patches.
