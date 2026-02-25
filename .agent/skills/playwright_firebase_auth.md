---
name: Playwright Firebase Auth E2E Testing
description: Guidelines for writing E2E tests for Next.js applications using Playwright and Firebase Auth.
---

# Playwright E2E Testing with Firebase Auth

When writing End-to-End (E2E) tests for a Next.js application that uses Firebase Auth and strict Zod environment validation, follow these critical rules to avoid flaky or crashing tests:

## 1. Environment Variable Validation
If Zod is used for environment validation at runtime (e.g., parsing `NEXT_PUBLIC_FIREBASE_API_KEY`), the Next.js application will crash with a 500 Internal Server Error before rendering if these variables are missing.
- **Requirement:** Ensure a valid `.env.local` file is populated with real or mock Firebase configuration strings in the target environment before starting the Next.js process for E2E testing. 

## 2. Dev Server Port Conflicts
If your `playwright.config.ts` includes a `webServer` stanza that runs `pnpm dev`, it can conflict with a developer's manually started dev server. This causes Playwright to ping-pong between `localhost:3000` and `localhost:3001`, leading to timeouts.
- **Fix:** Do not use the `webServer` block in `playwright.config.ts` for local development if a server is typically kept active. Require the developer (or CI) to manually start the dev server (`pnpm dev`) explicitly, and point Playwright directly to `baseURL: 'http://localhost:3000'`.

## 3. Mocking Firebase Auth UI
To test the authentication UI flows without burning real credentials or hitting API rate limits, intercept the Firebase Identity Toolkit API in Playwright:

```typescript
import { test, expect } from '@playwright/test';

test('mock auth flow', async ({ page }) => {
  await page.route('**/identitytoolkit.googleapis.com/**', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        kind: 'identitytoolkit#VerifyPasswordResponse',
        localId: 'mock-uid-123',
        email: 'test@example.com',
        idToken: 'mock-id-token',
        registered: true,
      }),
    });
  });

  await page.goto('/auth');
  // ... fill out forms and assert redirections
});
```
