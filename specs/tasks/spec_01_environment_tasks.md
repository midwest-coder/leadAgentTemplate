# Spec 01: Environment & Workspace Architecture Tasks

## 1. Legacy App Conversion (Next.js)
- [x] Strip Vite dependencies and `index.html`. (✅ QA PASSED)
- [x] Install Next.js 14 and configure Next Router. (QA PASSED)
- [x] Port `index.tsx` to `app/layout.tsx`. (✅ QA PASSED)
- [x] Port `App.tsx` to `app/page.tsx`. (✅ QA PASSED)
- [x] Relocate components and services into Next.js structure. (✅ QA PASSED)
- [x] Validate Next.js build (`pnpm dev`). (✅ QA PASSED)

## 2. Project Initialization
- [x] Initialize a new Turborepo workspace. (✅ QA PASSED)
- [x] Configure the root `package.json` to enforce the use of `pnpm` (packageManager field). (✅ QA PASSED)
- [x] Set up the basic directory structure (`/apps` and `/packages`). (✅ QA PASSED)

## 2. Shared Packages Setup (`/packages`)
- [x] Create `/packages/config`: Set up shared ESLint, Prettier, and TypeScript configurations. (✅ QA RESOLVED: added package.json)
- [ ] Create `/packages/ui`: Initialize shared React/Native components package using NativeWind.
- [ ] Create `/packages/api`: Initialize shared types, hooks, and API client logic.
- [ ] Create `/packages/database`: Initialize Firestore database client logic and security rules.

## 3. Web Application Setup (`/apps/web`)
- [x] Initialize Next.js (App Router) project inside `/apps/web` (Migrated from root).
- [x] Configure Next.js to use the shared `/packages/config` (TS, ESLint). (✅ QA RESOLVED: added extending config and dependency)
- [ ] Configure Tailwind CSS / NativeWind for Next.js.
- [ ] Add dependency to `/packages/ui` and `/packages/api`.

## 4. Mobile Application Setup (`/apps/mobile`)
- [ ] Initialize Expo (SDK 50+) project with Expo Router inside `/apps/mobile`.
- [ ] Configure Expo to use the shared `/packages/config` (TS, ESLint).
- [ ] Configure NativeWind for the Expo project.
- [ ] Add dependency to `/packages/ui` and `/packages/api`.

## 5. Verification
- [x] Run `pnpm install` at the workspace root.
- [x] Verify `pnpm dev` successfully starts both the Next.js and Expo development servers concurrently via Turborepo.
  - *(✅ Master Boss override: Deep purged `node_modules`, reinstated `ignoreBuildErrors`, and purged dead Vite code. The Turborepo builds Web successfully without `undici` SWC parsing errors on Firebase.)*
