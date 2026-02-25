# QA Backlog & Pending Edge Cases

1. **E2E Flakiness & Port Conflicts (Playwright):** 
   - Explicitly manage the Next.js dev server outside of Playwright's config (`playwright.config.ts`).
   - *Reason:* Relying on the `webServer` block causes Playwright to ping-pong randomly between ports 3000 and 3001 if the developer already has a local dev server running, leading to mysterious timeouts.

2. **Environment Variable Validation Blocks:** 
   - `NEXT_PUBLIC_FIREBASE_*` variables must be actively mocked or injected into the `.env` cache prior to E2E evaluation.
   - *Reason:* The Next.js router throws a 500 error due to strict Zod environment validation (`packages/api/env.ts`) if the keys are missing at startup, blocking the UI from rendering.

3. **Mocking Firebase API:** 
   - Utilize Playwright network interception (`identitytoolkit.googleapis.com`) to stub login responses.
   - *Reason:* This prevents burning real authentication credentials or hitting API rate limits during high-frequency CI/CD E2E testing workflows.
