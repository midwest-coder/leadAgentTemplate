# Spec 10: The Continuous Loop (Self-Healing) Tasks

## 2. The Loop Workflow
- [ ] Trigger Sentry webhook on new production errors.
- [ ] Loop Agent analyzes stack trace and Log Rocket session to classify error fixability.
- [ ] Loop Agent pulls relevant code context.
- [ ] Engineer Agent generates fix and unit test.
- [ ] Push fix to branch and execute CI (Spec 08).
- [ ] Merge and deploy to production if CI passes.

## 3. Decision Logic
- [ ] Auto-fix Safe-to-Fix logic errors with high confidence tests.
- [ ] Escalate architectural flaws, billing, or security alerts to Human Intervention queue.

## 4. Documentation
- [ ] Log every autonomous fix in Mission Control (Spec 15) linking diffs and Sentry issues.

## 5. Agent Constraints
- [ ] Enforce a maximum limit of 3 autonomous deploy attempts per 24 hours.
- [ ] Require a regression unit test targeted at the crash bug before any fix deployment.
