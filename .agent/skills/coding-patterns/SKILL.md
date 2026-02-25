---
name: coding-patterns
description: Established coding patterns, lessons learned, and framework integration rules.
---
# Coding Patterns & Lessons Learned

## Next.js + Firebase Authentication
- Use `lucide-react` for standard, lightweight UI iconography across web forms.
- The Next.js `TenantContext` must be hydrated client-side via `onAuthStateChanged`. Ensure you extract `idTokenResult` to correctly parse and propagate Custom Claims (`org_id`, `role`) throughout the React component tree.

## Data Fetching & State
- Utilize `@tanstack/react-query` (`useInfiniteQuery`) for paginated client state and caching. It plays perfectly with Next.js Server Actions.
- **Critical Validation Constraint:** Ensure proper environment variable parsing (e.g., `NEXT_PUBLIC_FIREBASE_API_KEY`) via Zod before allowing Firebase initialization. Failure to mock or supply these environment variables prior to Next.js startup will cause absolute routing crashes (`500 Internal Server Error`).
