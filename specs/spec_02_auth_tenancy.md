# Spec 02: Auth & Multi-Tenancy (Firebase Edition)

## 1. Objective
Establish a secure, real-time multi-tenant architecture using Firebase. The system must isolate data so that real estate agents only see leads and listings belonging to their specific Brokerage (Organization).

## 2. Technical Stack
* **Authentication:** Firebase Auth (Email/Password, Google Sign-in).
* **Database:** Cloud Firestore (NoSQL).
* **Security:** Firebase Security Rules (The "Brick Wall" of the project).
* **Logic:** Firebase Cloud Functions (for secure, server-side tenant assignments).

## 3. Data Hierarchy (Firestore Structure)
* **`organizations` (Collection):**
    * `org_id`: Unique ID.
    * `name`: Brokerage Name.
    * `subscription_tier`: (Starter/Pro/Enterprise).
* **`users` (Collection):**
    * `uid`: Matches Firebase Auth UID.
    * `org_id`: Pointer to the organization.
    * `role`: (admin, agent, assistant).
* **`leads` / `listings` (Collections):**
    * Must contain `org_id` for mandatory filtering.

## 4. Implementation Requirements
1.  **Custom Claims:** When a user signs up or joins an org, a Cloud Function must set a `customClaim` for `org_id` on their Firebase Auth token.
2.  **Security Rules:** Firestore rules must be written to deny any read/write request where `request.auth.token.org_id != resource.data.org_id`.
3.  **Tenant Invite System:** Implementation of a secure "invite code" logic where new agents are automatically associated with the correct `org_id` upon registration.

## 5. Agent Constraints
* **Zero Leaks:** Agents are forbidden from writing any Firestore query that does not explicitly filter by `org_id` (even though Security Rules will catch it).
* **Client-Side Safety:** Sensitive brokerage data (like billing history) must be kept in a separate sub-collection with even stricter read permissions.