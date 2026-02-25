# Spec 03: Build Pipeline & Data Flow Tasks

## 1. Database Scaffolding (`/packages/database`)
- [x] Ensure Firebase Admin SDK is configured in `@repo/database` for server-side ingestion. (✅ QA PASSED)
- [x] Define the `Property` schema logic (`packages/database/src/schema.ts`): (✅ QA PASSED)
  - [x] Core fields: `id` (Document ID), `mls_id`, `address`, `price`, `status`, `bedrooms`, `bathrooms`, `sqft`, `images` (Array). (✅ QA PASSED)
  - [x] Multi-tenant isolation: Add `organization_id` field. (✅ QA PASSED)
  - [x] SaaS Metadata: Add JSON object `agent_notes` to prevent raw MLS syncs from overwriting local edits. (✅ QA PASSED)
- [x] Define Zod schemas in `@repo/api` mirroring the Firestore `Property` schema for end-to-end type safety. (✅ QA PASSED)

## 2. Server-Side Data Fetching (`@repo/api` & `apps/web`)
- [x] Install TanStack Query (`@tanstack/react-query`) in `@repo/api` and `apps/web`. (✅ QA PASSED)
- [x] Create a shared `QueryClientProvider` implementation in `@repo/api` for use across Web and Mobile. (✅ QA PASSED)
- [x] Build a Next.js Server Action (`apps/web/app/actions/property.ts`) to fetch properties from Firestore using the Firebase Admin SDK. (✅ QA PASSED)
- [x] Implement cursor-based pagination logic in the Server Action (limit, offset/cursor). (✅ QA PASSED)

## 3. The "Sync Agent" (Ingestion Pipeline)
- [x] Create a secure API route (`apps/web/app/api/sync/mls/route.ts`) or dedicated Cloud Function. (✅ QA PASSED)
- [x] Implement HTTP Bearer Token authentication to ensure only authorized CRON jobs can trigger the sync. (✅ QA PASSED)
- [x] Write the ingestion logic: (✅ QA PASSED)
  - [x] Fetch mock RESO Web API payload (or real endpoint if provided). (✅ QA PASSED)
  - [x] Normalize payload keys to match the internal Firestore `Property` schema. (✅ QA PASSED)
  - [x] Upsert data into Firestore: update existing MLS IDs, insert new ones. Ensure `agent_notes` are preserved during upserts contextually. (✅ QA PASSED)

## 4. Frontend Integration (`apps/web`)
- [x] Build a generic, NativeWind-compatible `PropertyCard` component in `@repo/ui`. Use `next/image` logic conditionally. (✅ QA PASSED)
- [x] Create the "Agent Dashboard" view (`apps/web/app/dashboard/page.tsx`). (✅ QA PASSED)
- [x] Implement TanStack Query `useInfiniteQuery` to consume the paginated Server Action and render `PropertyCard`s in a virtualized or load-more list. (✅ QA PASSED)
- [x] Verify that UI queries explicitly filter by `org_id` (via `useTenantQuery` equivalent for Firestore) ensuring agents only see their brokerage's ingested listings. (✅ QA PASSED)

## 5. Verification Checkpoints
- [x] Test: Manual trigger of `/api/sync/mls` successfully populates the Firestore database. (✅ QA PASSED)
- [x] Test: TanStack Query correctly paginates results on the Agent Dashboard without memory leaks. (✅ QA PASSED)
- [x] Test: Zod schema correctly rejects malformed property creation attempts. (✅ QA PASSED)
