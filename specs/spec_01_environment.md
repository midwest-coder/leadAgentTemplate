# Spec 01: Environment & Workspace Architecture

## 1. Objective
Establish a high-performance, scalable monorepo environment using **Turborepo** to house both the web (Next.js) and mobile (Expo) applications. This ensures shared logic, shared UI components, and a unified development experience for all agents.

## 2. Technical Stack
* **Monorepo Manager:** Turborepo
* **Package Manager:** pnpm (recommended for speed and disk space efficiency in monorepos)
* **Web Framework:** Next.js (App Router)
* **Mobile Framework:** Expo (SDK 50+) with Router
* **Language:** TypeScript (Strict Mode)
* **Styling:** NativeWind (Tailwind CSS for both Web and Native)

## 3. Workspace Structure
The project should be initialized with the following directory layout:
```text
/apps
  ├── web/          # Next.js Real Estate Dashboard
  └── mobile/       # Expo Mobile App for Agents
/packages
  ├── ui/           # Shared React/Native components (using NativeWind)
  ├── config/       # Shared ESLint, Prettier, and TS configs
  ├── api/          # Shared types, hooks, and API client logic
  └── database/     # Firebase Admin/Client initialization and Security Rules