# Spec 08: Continuous Integration (CI/CD) Tasks

## 3. The Pipeline Stages
- [ ] Configure `Validation` stage running `pnpm lint`, `pnpm format:check`, and `pnpm type-check`.
- [ ] Configure `Test` stage executing Jest and Playwright suites.
- [ ] Configure `Build` stage utilizing Turborepo caching to skip unchanged packages.
- [ ] Configure `Deploy` stage pushing to Vercel (Web) and EAS (Mobile).

## 4. Requirements for Agents
- [ ] Configure GitHub Actions to use Turborepo Remote Cache to maintain build times under 5 minutes.
- [ ] Source all sensitive keys (Sentry, Clerk, MLS) strictly from GitHub Secrets or Doppler.

## 5. Agent Constraints
- [ ] Block merges to `main` unless the CI pipeline returns success.
- [ ] Log build failures to the Mission Control dashboard (Spec 15).
