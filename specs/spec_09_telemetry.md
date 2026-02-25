# Spec 09: Telemetry & Observability

## 1. Objective
To implement deep observability into the application. This provides the "Watchdog" agents (Day Two) with the raw data needed to identify, triage, and fix errors autonomously.

## 2. Technical Stack
* **Error Tracking:** Sentry (Full-stack: Next.js, Expo, and Node.js).
* **Session Replay:** Log Rocket (For the Next.js Web Dashboard).
* **Performance Monitoring:** Sentry Tracing (to identify slow MLS data queries).
* **Alerting:** Sentry Webhooks (connected to the Spec 10 Loop).

## 3. Implementation Requirements
1.  **Sentry Initialization:** Integrated at the root of both `apps/web` and `apps/mobile`.
2.  **Breadcrumbs:** Configure Sentry to capture user actions, console logs, and network requests leading up to a crash.
3.  **Log Rocket Session Links:** Attach Log Rocket session URLs to Sentry error reports so the Loop Agent can "watch" the error happen.
4.  **Custom Tags:** Tag all errors with `organization_id` and `user_id` to quickly identify which brokerage is affected by a bug.

## 4. Notification Routing
* **Critical:** Errors affecting the Auth flow or MLS data sync.
* **Warning:** Performance regressions or minor UI glitches.
* **Loop Trigger:** Any error with a stack trace must be sent to the `@specs/spec_10_loop.md` agent for triage.

## 5. Agent Constraints
* **Privacy:** Agents must ensure all PII (Personally Identifiable Information) is scrubbed from logs before being sent to Sentry/Log Rocket.
* **Sampling:** Set sampling rates to 100% for errors and 10% for performance to manage Sentry costs.