# Spec 04: Testing Protocols

## 1. Objective
To ensure the stability of the monorepo through automated testing. No code is considered "complete" by the Day One agents until it passes the test suite. This prevents regression as the project scales.

## 2. Technical Stack
* **Unit/Integration Testing:** Jest (Next.js standard testing).
* **End-to-End (E2E) Web:** Playwright.
* **Mobile Testing:** Expo Orbit or Detox (for native interaction testing).
* **Component Testing:** React Testing Library.

## 3. Testing Levels
* **Unit Tests:** Focus on shared logic in `@repo/api` (e.g., MLS data normalization, pricing calculations).
* **Integration Tests:** Focus on the Auth flow and Database queries (ensuring Multi-Tenancy works).
* **E2E Tests:** Critical user paths (e.g., "Agent logs in and views their first listing").

## 4. Requirements for Agents
1.  **Code Coverage:** Minimum 70% coverage on core business logic.
2.  **Snapshot Testing:** Required for shared UI components in `@repo/ui` to prevent accidental visual regressions.
3.  **Mocking:** Use MSW (Mock Service Worker) to simulate MLS API responses during testing so we don't hit rate limits or live data.

## 5. Agent Constraints
* **Fail Fast:** The build must fail immediately if any test in the pipeline fails.
* **Test Isolation:** Tests must not depend on the state of previous tests.