# Spec 08: Continuous Integration (CI/CD)

## 1. Objective
To automate the verification and delivery of every code change. This pipeline acts as the final gatekeeper, ensuring that only "perfect" code reaches the production environments for both the Web (Next.js) and Mobile (Expo) apps.

## 2. Technical Stack
* **CI Provider:** GitHub Actions.
* **Build Tool:** Turborepo Remote Caching (to speed up builds by skipping unchanged packages).
* **Mobile CI:** EAS Build (Expo Application Services).
* **Deployment:** Vercel (Web) and EAS Update (Mobile).

## 3. The Pipeline Stages
1.  **Validation:** Runs `pnpm lint`, `pnpm format:check`, and `pnpm type-check` across the entire monorepo.
2.  **Test:** Executes the Jest and Playwright suites defined in `@specs/spec_04_testing.md`.
3.  **Build:** Compiles the apps. Turborepo ensures that if only the `mobile` app changed, the `web` app build is skipped and pulled from cache.
4.  **Deploy:** * **Web:** Deploys to Vercel (Preview for branches, Production for `main`).
    * **Mobile:** Pushes an EAS Update or triggers a new internal build for testing.

## 4. Requirements for Agents
* **Caching:** Agents must configure the GitHub Action to use the Turborepo Remote Cache to keep build times under 5 minutes.
* **Environment Secrets:** All sensitive keys (Sentry, Clerk, MLS) must be pulled from GitHub Secrets or Doppler.

## 5. Agent Constraints
* **Blocked Merges:** No code can be merged into the `main` branch unless the entire CI pipeline returns a "success" status.
* **Notification:** Build failures must be logged and sent to the Mission Control dashboard defined in `@specs/spec_15_mission_control.md`.