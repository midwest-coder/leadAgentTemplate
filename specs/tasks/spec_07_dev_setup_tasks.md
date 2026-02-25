# Spec 07: Development Environment Setup Tasks

## 3. Configuration Standards
- [ ] Enforce `strict: true` and no implicit `any` in TypeScript config.
- [ ] Enforce naming conventions: PascalCase for components, camelCase for functions/vars.
- [ ] Enforce Tailwind/NativeWind utility classes for styling.
- [ ] Enforce absolute import paths with aliases (e.g., `@repo/ui/...`) instead of relative paths.

## 4. Code Quality Checks
- [ ] Enforce Pre-commit Linting to reject unused variables and console logs.
- [ ] Enforce auto-formatting on save using Prettier config.
- [ ] Restrict package management to `pnpm` only.

## 5. Agent Constraints
- [ ] Prohibit usage of `// eslint-disable-next-line` unless explicitly approved.
- [ ] Ensure formatting uniformity across shared `/packages` and main `/apps`.
