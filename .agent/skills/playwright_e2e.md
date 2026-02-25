---
name: Playwright E2E Testing with Next.js App Router
description: Instructions for running Playwright tests against an active Next.js development server to prevent environment blockades and port conflicts.
---

# 🎭 Playwright E2E Testing Guidelines

When instructed to run or verify End-to-End (E2E) tests using Playwright in this monorepo (`apps/web`), follow these specific rules to avoid timeouts, port conflicts, and 500 Internal Server errors derived from missing environment variables.

## Context

The `apps/web` project utilizes Next.js App Router with Zod schema validation for environment variables (specifically Firebase credentials). Running `webServer` commands directly inside `playwright.config.ts` often fails because:
1. It struggles to load `.env.local` natively via the Playwright node execution context.
2. If `pnpm dev` is already running on port 3000, Playwright's integrated `webServer` block attempts to start a conflicting server on port 3001, resulting in route resolution timeouts.

## Execution Rules

### 1. Configure Playwright Without `webServer`

Do not use the `webServer` configuration block inside `playwright.config.ts` to boot the application. Let the testing framework assume the server is external.

```typescript
// ✅ CORRECT config snippet
export default defineConfig({
  use: {
    baseURL: 'http://localhost:3000', // Hardcode the expected dev port
  },
  // ❌ INCORRECT - Remove this entirely
  // webServer: {
  //   command: 'pnpm dev',
  //   port: 3000,
  // }
});
```

### 2. Ensure Environment Variables are Present

Before testing pages that require Firebase or database connections, verify that `apps/web/.env.local` contains the required `NEXT_PUBLIC_FIREBASE_*` variables. If they are absent, Next.js Server Actions or API routes will throw `ZodError` 500s.

### 3. Execution Sequence

When asked by the Boss or User to execute tests, perform these steps sequentially:

1.  **Terminal 1 (Dev Server):** Start the application natively so it consumes `.env.local`.
    ```bash
    cd apps/web
    pnpm dev
    ```
    *Wait for the server to report "Ready on http://localhost:3000".*

2.  **Terminal 2 (Playwright):** Execute the tests using `npx` (do not use `pnpm test:e2e` if it wraps conflicting scripts).
    ```bash
    cd apps/web
    npx playwright test
    ```

3.  **Review:** Only declare the task complete if `npx playwright test` returns a passing suite grade. If a timeout occurs, verify that port 3000 is accessible.
