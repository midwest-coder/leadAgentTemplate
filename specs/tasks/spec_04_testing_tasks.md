# Spec 04: Testing Protocols Tasks

## 1. Test Environment Scaffolding
- [x] Install `jest`, `@testing-library/react`, and `@testing-library/jest-dom` at the monorepo root (or within specific apps/packages). (✅ QA PASSED)
- [x] Install `msw` (Mock Service Worker) for API and Firestore mocking during tests. (✅ QA PASSED)
- [x] Create basic `jest.config.js` at the root to orchestrate tests across `@repo/api`, `@repo/ui`, and `apps/web`. (✅ QA PASSED)
- [x] Configure `setupTests.ts` to initialize `jest-dom` matchers and start the MSW server. (✅ QA PASSED)
- [x] Update `package.json` scripts across workspaces to include `test` and `test:coverage`. (✅ QA PASSED)

## 2. Unit Testing Shared Logic (`@repo/api`)
- [x] Write unit tests for the Zod schema validations (`propertySchema`, `agentNoteSchema`). (✅ QA PASSED)
- [x] Write unit tests for the MLS data normalization logic (simulating the ingestion translation step). (✅ QA PASSED)
- [x] Write unit tests verifying that `useTenantQuery` correctly appends the `where` clause for `org_id`. (✅ QA PASSED)
- [x] Ensure core business logic in `@repo/api` reaches the 70% minimum coverage threshold. (✅ QA PASSED)

## 3. Component & Snapshot Testing (`@repo/ui`)
- [x] Write a React Testing Library test for `PropertyCard.tsx`. (✅ QA PASSED)
- [x] Implement a snapshot test for `PropertyCard.tsx` to prevent accidental visual regressions. (✅ QA PASSED)
- [x] Test conditional rendering logic (e.g., placeholder images vs. real images, missing data fallbacks). (✅ QA PASSED)

## 4. Integration & E2E Testing (`apps/web`)
- [x] Install `@playwright/test` in `apps/web`. (✅ QA PASSED)
- [x] Configure `playwright.config.ts` targeting local development server. (✅ QA PASSED)
- [x] Write an integration test for the `TenantContext` to ensure custom claims are parsed and hydrated correctly. (✅ QA PASSED)
- [x] Write an E2E test for the Auth flow: User logs in -> Dashboard loads -> Msw mocked properties render. (✅ QA PASSED)
- [x] Test: `pnpm test` runs cleanly across the entire Turborepo workspace. (✅ QA PASSED)
- [x] Test: Playwright E2E UI suite passes without errors. (✅ QA PASSED)
- [x] Test: Coverage report confirms >70% line coverage for critical `packages/api` validation files. (✅ QA PASSED)
