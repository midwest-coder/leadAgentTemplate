# Spec 07: Development Environment Setup

## 1. Objective
To standardize the development environment across all packages in the Turborepo. This ensures that whether a human or an agent writes code, it follows the exact same style, linting, and formatting rules.

## 2. Technical Stack
* **Linter:** ESLint (with Next.js and Expo plugins).
* **Formatter:** Prettier.
* **Git Hooks:** Lefthook or Husky (to run linting before every commit).
* **Editor Config:** `.editorconfig` to sync indentation and line endings.

## 3. Configuration Standards
* **TypeScript:** Must use `strict: true`. No implicit `any`.
* **Naming Conventions:** * Components: PascalCase (e.g., `ListingCard.tsx`).
    * Functions/Variables: camelCase (e.g., `getListingData`).
    * Styles: Use Tailwind/NativeWind utility classes.
* **Imports:** Use absolute paths with aliases (e.g., `@repo/ui/...`) instead of relative paths (`../../ui/...`).

## 4. Code Quality Checks
1.  **Pre-commit Linting:** The system will automatically reject code that has unused variables or console logs.
2.  **Formatting:** All code must be auto-formatted on save using the project's Prettier config.
3.  **Package Management:** Only `pnpm` is allowed to be used for adding or updating dependencies.

## 5. Agent Constraints
* **No Bypass:** Agents are forbidden from using `// eslint-disable-next-line` unless explicitly approved in the prompt.
* **Uniformity:** Shared packages in `/packages` must follow the same rules as the main `/apps`.