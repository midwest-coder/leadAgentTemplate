# Spec 02: Auth & Multi-Tenancy Tasks (Firebase Edition)

## 1. Shared Package Scaffolding (`/packages/api` & `/packages/database`)
- [x] Initialize Firebase Client SDK in `/packages/api/src/firebase.config.ts`. (✅ QA PASSED)
- [x] Verify `NEXT_PUBLIC_FIREBASE_*` environment variables are required in schema/validation. (✅ QA PASSED)
- [x] Initialize Firebase Admin SDK in `/packages/database/src/admin.config.ts`. (✅ QA PASSED)
- [x] Set up Firebase Emulator suite configuration for local testing (Auth, Firestore, Functions). (✅ QA PASSED)

## 2. Firestore Security Rules (`/packages/database/firestore.rules`)
- [x] Define baseline global `match /{document=**}` rule blocking all access by default. (✅ QA PASSED)
- [x] Write rules for the `organizations` collection:
  - [x] Allow read if `request.auth.token.org_id == resource.id`. (✅ QA PASSED)
  - [x] Allow write only to admins. (✅ QA PASSED)
- [x] Write rules for the `users` collection:
  - [x] Allow read/write for matching `uid` or if requester is `admin` in same `org_id`. (✅ QA PASSED)
- [x] Write rules for `leads` and `listings` collections:
  - [x] Require `org_id` on document creation. (✅ QA PASSED)
  - [x] Allow read/write ONLY if `request.auth.token.org_id == resource.data.org_id`. (✅ QA PASSED)
- [x] Write rules isolating sensitive subset collections (e.g., `organizations/{org_id}/billing_history`). (✅ QA PASSED)

## 3. Cloud Functions (Server-Side Logic)
- [x] Scaffold Firebase Cloud Functions environment (`/apps/functions` or integrated endpoint). (✅ QA PASSED)
- [x] Create `onCreateUser` trigger:
  - [x] Listen for new Firebase Auth user creation. (✅ QA PASSED)
  - [x] Parse email domain or "invite code" to determine `org_id`. (✅ QA PASSED)
  - [x] Assign `customClaim` containing `{ org_id, role }` to the Auth token. (✅ QA PASSED)
  - [x] Sync the `users` Firestore document with the generated `uid`, `org_id`, and `role`. (✅ QA PASSED)
- [x] Create HTTP callable function for "Invite Agent" generating secure invite codes mapped to target `org_id`. (✅ QA PASSED)

## 4. Frontend Integration (`/apps/web`)
- [x] Relocate legacy `firebase.ts` functionality to use the new `/packages/api` modules. (✅ QA PASSED)
- [x] Hook `TenantContext` (currently in `apps/web/contexts/TenantContext.tsx`) out to the new Auth/Tenant abstractions:
  - [x] On `onAuthStateChanged`, fetch the `idTokenResult` to read `customClaims`. (✅ QA PASSED)
  - [x] Hydrate `TenantContext` with the resolved `org_id` and role permissions. (✅ QA PASSED)
- [x] Create unified Auth UI forms (Email/Password & Google Sign-In) under `/apps/web/app/auth/page.tsx` using `lucide-react` styling. (✅ QA PASSED)
- [x] Build utility hook `useTenantQuery()` wrapping Firestore getters to automatically append `where("org_id", "==", currentOrgId)` to every query (enforcing "Zero Leaks"). (✅ QA PASSED)

## 5. Verification Checkpoints
- [x] Test: User registration triggers Cloud Function, correctly provisioning Firestore `users` doc and custom claim. (✅ QA PASSED)
- [x] Test: Agent from `Org_A` cannot read `leads` belonging to `Org_B` (Emulator Rules Test). (✅ QA PASSED)
- [x] Test: `TenantContext` successfully exposes active `org_id` throughout the web app ecosystem. (✅ QA PASSED)
