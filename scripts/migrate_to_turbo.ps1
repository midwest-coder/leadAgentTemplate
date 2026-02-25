# scripts/migrate_to_turbo.ps1
Write-Host "Migrating Next.js root to Turborepo workspace..." -ForegroundColor Cyan

# Ensure base directories exist
New-Item -ItemType Directory -Force -Path "apps/web" | Out-Null
New-Item -ItemType Directory -Force -Path "apps/mobile" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/ui" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/config" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/api" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/database" | Out-Null

Write-Host "Directories created." -ForegroundColor Green

# Move Next.js application files to apps/web
$FilesToMove = @(
    ".next",
    "app",
    "components",
    "services",
    "constants.tsx",
    "firebase.ts",
    "next-env.d.ts",
    "next.config.mjs",
    "package.json",
    "postcss.config.js",
    "tailwind.config.js",
    "tsconfig.json",
    "types.ts"
)

foreach ($File in $FilesToMove) {
    if (Test-Path $File) {
        Move-Item -Path $File -Destination "apps/web" -Force
        Write-Host "Moved $File to apps/web" -ForegroundColor Gray
    }
}

# Create root package.json
$rootPackageJson = '{
  "name": "reagent-pro-monorepo",
  "private": true,
  "scripts": {
    "build": "turbo build",
    "dev": "turbo dev",
    "lint": "turbo lint",
    "format": "prettier --write \"**/*.{ts,tsx,md,json,yaml}\""
  },
  "devDependencies": {
    "turbo": "^1.12.0",
    "prettier": "^3.2.0"
  },
  "packageManager": "pnpm@8.15.0"
}'
Set-Content -Path "package.json" -Value $rootPackageJson

# Create pnpm-workspace.yaml
$pnpmWorkspace = 'packages:
  - "apps/*"
  - "packages/*"'
Set-Content -Path "pnpm-workspace.yaml" -Value $pnpmWorkspace

# Create turbo.json
$turboJson = '{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "lint": {
      "dependsOn": ["^lint"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}'
Set-Content -Path "turbo.json" -Value $turboJson

# Create shared configs
$eslintPreset = 'module.exports = {
  extends: ["next", "prettier"],
  settings: {
    next: {
      rootDir: ["apps/*/", "packages/*/"],
    },
  },
  rules: {
    "@next/next/no-html-link-for-pages": "off",
    "no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "no-console": ["error", { allow: ["warn", "error", "info"] }]
  },
  parserOptions: {
    babelOptions: {
      presets: [require.resolve("next/babel")],
    },
  },
};'
Set-Content -Path "packages/config/eslint-preset.js" -Value $eslintPreset

$tsconfigBase = '{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "target": "es2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "incremental": true,
    "esModuleInterop": true,
    "module": "esnext",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "baseUrl": ".",
    "paths": {
      "@repo/ui/*": ["../../packages/ui/src/*"],
      "@repo/api/*": ["../../packages/api/src/*"],
      "@repo/database/*": ["../../packages/database/src/*"]
    }
  }
}'
Set-Content -Path "packages/config/tsconfig.json" -Value $tsconfigBase

# Fix Next.js app package.json name to avoid workspace collision if necessary
$appWebPackage = Get-Content -Path "apps/web/package.json" | ConvertFrom-Json
$appWebPackage.name = "@repo/web"
$appWebPackage | ConvertTo-Json -Depth 10 | Set-Content -Path "apps/web/package.json"

Write-Host "Turborepo restructuring complete." -ForegroundColor Green
