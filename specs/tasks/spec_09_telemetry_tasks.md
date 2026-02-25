# Spec 09: Telemetry & Observability Tasks

## 3. Implementation Requirements
- [ ] Initialize Sentry at the root of `apps/web` and `apps/mobile`.
- [ ] Configure Sentry Breadcrumbs to capture user actions, console logs, and network requests.
- [ ] Attach Log Rocket session URLs to Sentry error reports.
- [ ] Tag all errors with `organization_id` and `user_id` to identify impacted brokerages.

## 4. Notification Routing
- [ ] Route Critical errors (Auth flow, MLS sync) appropriately.
- [ ] Route Warning errors (Performance, UI glitches) appropriately.
- [ ] Route all stack trace errors to the Loop Agent (Spec 10) for triage.

## 5. Agent Constraints
- [ ] Scrub all PII (Personally Identifiable Information) before metrics are sent to Sentry/Log Rocket.
- [ ] Configure Sentry sampling rates: 100% for errors, 10% for performance tracking.
