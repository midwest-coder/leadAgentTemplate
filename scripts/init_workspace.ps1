# scripts/init_workspace.ps1
Write-Host "Initializing Turborepo Workspace..." -ForegroundColor Cyan

# Ensure base directories exist
New-Item -ItemType Directory -Force -Path "apps" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/ui" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/config" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/api" | Out-Null
New-Item -ItemType Directory -Force -Path "packages/database" | Out-Null

Write-Host "directories created." -ForegroundColor Green

# The Full-Stack Engineer should handle `npx create-next-app` inside /apps/web 
# and `npx create-expo-app` inside /apps/mobile during the actual migration steps.

Write-Host "Turborepo architectural layout scaffolding complete. Ready for Engineer implementation." -ForegroundColor Cyan
