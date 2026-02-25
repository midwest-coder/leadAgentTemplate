# Spec 03: Build Pipeline & Data Flow

## 1. Objective
Establish the data lifecycle for the platform, focusing on the ingestion of MLS (Multiple Listing Service) data and its distribution to the Next.js and Expo clients. The goal is a "Single Source of Truth" architecture where data remains consistent across all devices.

## 2. Technical Stack
* **Primary Database:** Cloud Firestore (NoSQL, managed natively via Firebase SDKs).
* **Caching Layer:** Redis (Upstash) for frequent MLS queries to reduce database load.
* **MLS Integration:** RESO Web API (Real Estate Standards Organization) using Node.js fetching logic.
* **Server State:** TanStack Query (React Query) for both Web and Mobile.

## 3. Data Flow Architecture
1.  **Ingestion:** A background "Sync Agent" fetches data from the RESO Web API.
2.  **Normalization:** Raw MLS data is mapped to our internal `Property` schema (cleaning up field names, normalizing addresses).
3.  **Storage:** Data is stored in Firestore with an `organization_id` to maintain multi-tenancy.
4.  **Distribution:** * **Web:** Server-side rendering (SSR) for SEO-friendly listing pages; Client-side fetching for the Agent Dashboard.
    * **Mobile:** Optimized JSON payloads with image-caching strategies to preserve mobile data.

## 4. MLS Sync Logic
* **Polling vs. Webhooks:** Implementation of a cron job (via Vercel or GitHub Actions) that runs every 15–60 minutes to pull "active" and "recently changed" listings.
* **Conflict Resolution:** If data is edited within our SaaS (e.g., adding private agent notes to a listing), ensure the raw MLS sync does not overwrite the local SaaS metadata.

## 5. Agent Constraints
* **Type Uniformity:** Every data model must have a Zod schema defined in `@repo/api` for end-to-end validation from the API to the UI.
* **Pagination:** All listing endpoints must implement cursor-based pagination to handle thousands of properties without crashing the mobile app.
* **Image Optimization:** Agents must use Next/Image for web and Expo-Image for mobile to ensure high performance.