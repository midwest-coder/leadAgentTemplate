---
name: architecture-updates
description: Architectural decisions and structural rules for the ReAgentPro monorepo.
---
# Architectural Decisions

## Next.js Server & Client Component Delineation
- Ensure core pages (e.g., `/auth/page.tsx`, `/dashboard/page.tsx`) are strictly built as React Server Components to manage layout, data fetching, and Next.js metadata.
- Isolate interactive forms, contexts, and stateful logic into dedicated Client Components (e.g., `<AuthForm />`, `<DashboardClient />`) imported by the Server wrapper.

## Firebase & Multi-Tenancy Architecture
- **Zero Leaks Strategy:** Data access must be strictly isolated by the user's `organization_id`. This is securely injected via Firebase Custom Claims embedded within the Auth token by Cloud Functions (`onCreateUser`).
- **Server Actions:** Secure data fetching (such as `getProperties` in `apps/web/app/actions/property.ts`) utilizes the `firebase-admin` SDK. This bypasses client-side restrictions securely, manually enforcing the `org_id` context inside the server environment.
