# Spec 05: Deployment Strategy Tasks

## 1. Firebase Rules & Functions Deployment Pipeline
- [x] Ensure `firebase-tools` CLI is installed as a development dependency in the monorepo root.
- [x] Verify `firebase.json` is correctly configured to explicitly deploy `firestore.rules` and the `apps/functions` directory.
- [x] Create a Turborepo pipeline task (`turbo.json`) named `deploy:firebase` that executes `firebase deploy --only firestore:rules,functions`.
- [x] Add a top-level `package.json` script `pnpm run deploy:db` mapped to the turbo task above.

## 2. Vercel Web Deployment Configuration (`apps/web`)
- [x] Ensure the `apps/web/package.json` has the correct Next.js build script (`"build": "next build"`). (✅ QA PASSED)
- [x] Update `turbo.json` to ensure the `build` pipeline for `apps/web` correctly depends on `@repo/api`, `@repo/ui`, and `@repo/database` transpilation. (✅ QA PASSED)
- [x] Create a `vercel.json` file in the monorepo root (or configure via Vercel Dashboard) specifying `apps/web` as the Root Directory. (✅ QA PASSED)
- [x] Create GitHub Actions `.github/workflows/deploy-web.yml` for Vercel Web Deployment. (✅ QA PASSED)
- [x] Define required Vercel Environment Variables documentation: (✅ QA PASSED)
  - [x] `NEXT_PUBLIC_FIREBASE_API_KEY` (✅ QA PASSED)
  - [x] `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` (✅ QA PASSED)
  - [x] `NEXT_PUBLIC_FIREBASE_PROJECT_ID` (✅ QA PASSED)
  - [x] `FIREBASE_CLIENT_EMAIL` (For Admin SDK Server Actions) (✅ QA PASSED)
  - [x] `FIREBASE_PRIVATE_KEY` (For Admin SDK Server Actions) (✅ QA PASSED)

## 3. Expo Mobile Pre-build & EAS Configuration (`apps/mobile`)
*Note: Full mobile development is scheduled later in Phase A, but deployment scaffolding begins here.*
- [x] Ensure `eas-cli` is considered for the environment.
- [x] Create a baseline `eas.json` in `apps/mobile` defining `development`, `preview`, and `production` profiles.
- [x] Configure `expo-updates` in `app.json` for Over-The-Air (OTA) deployment capability.

## 4. Post-Deployment Smoke Tests
- [x] Create a lightweight `/api/health/route.ts` API endpoint in `apps/web` that returns a 200 OK and basic database connectivity status.
- [x] Draft a post-deployment script (or GitHub Action YAML stub) that pings the Vercel production URL `/api/health` to verify runtime stability immediately following a `main` branch merge.

## 5. Verification Checkpoints
- [x] Test: `pnpm run deploy:db` successfully dry-runs (or deploys to a dev project) the Firestore Rules and Cloud Functions.
- [x] Test: `pnpm build` completes explicitly without missing workspace dependency errors.
- [x] Test: Local execution of `/api/health` successfully returns a 200 status.
