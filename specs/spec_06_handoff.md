# Spec 06: Roles & Handoff Protocols

## 1. Objective
To define the transition of the project from the "Builder Squad" (Day One) to the "Watchdog Squad" (Day Two). This spec ensures that no project is left in a "half-built" state and that the maintenance agents have all the context required to take over.

## 2. Agent Personas (Day One)
* **The Architect:** Designs the folder structure and database schemas.
* **The Engineer:** Writes the functional code and UI components.
* **The QA:** Executes the tests defined in `@specs/spec_04_testing.md`.

## 3. The "Completion" Trigger
A project is ready for Handoff only when the following conditions are met:
1.  **Deployment Success:** The production build is live on Vercel and EAS as per `@specs/spec_05_deployment.md`.
2.  **Documentation:** All API endpoints and shared components are documented in the code.
3.  **Telemetry Check:** Sentry/Log Rocket (Spec 09) is confirmed active and receiving data.

## 4. Handoff Deliverables
The Builder Squad must generate a `HANDOFF.md` for the Watchdogs containing:
* The current status of the MLS data sync.
* Known technical debt or "deferred" minor bugs.
* The specific Sentry alert thresholds for the "Loop Agent."

## 5. Agent Constraints
* **Permission Revocation:** Once Day Two begins, "Builder" agents are restricted from making large architectural changes without a new "Phase A" request.
* **State Persistence:** Agents must save the final project state to the database so the Day Two agents can reference it.