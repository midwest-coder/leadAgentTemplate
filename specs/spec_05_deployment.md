# Spec 05: Deployment Strategy

## 1. Objective
To define the automated path from code commit to a live production environment. This spec coordinates the simultaneous deployment of the web dashboard and the mobile app.

## 2. Technical Stack
* **Web Hosting:** Vercel (Optimized for Next.js).
* **Mobile Distribution:** Expo Application Services (EAS).
* **Database Migration:** Firebase Firestore rule deployment and index creation via Firebase CLI.
* **Environment Management:** Infisical or Doppler (to keep secrets synced across all agents).

## 3. Deployment Flow
1.  **Staging:** Every Pull Request triggers a Vercel Preview Deployment and an EAS Update (development branch).
2.  **Production (Web):** Merging to `main` triggers a production build on Vercel.
3.  **Production (Mobile):** Merging to `main` triggers an EAS Build for iOS/Android stores or internal "Over-the-Air" (OTA) updates.

## 4. Post-Deployment Checks
* **Smoke Testing:** Agents must verify that the `/api/health` endpoint returns 200 after deployment.
* **Cache Invalidation:** Ensure Redis/Upstash caches are purged if the database schema changes.

## 5. Agent Constraints
* **No Manual Deploys:** All deployments must be triggered via CI/CD.
* **Rollback Plan:** Every deployment must have an automated rollback path if Spec 09 (Telemetry) detects a spike in 500-level errors immediately after launch.