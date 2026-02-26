import { test, expect } from '@playwright/test';

test.describe('MLS Connection Flow', () => {

    test.beforeEach(async ({ page }) => {
        // Mock Firebase Auth login/signup response
        await page.route('**/identitytoolkit.googleapis.com/**', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    kind: "identitytoolkit#SignupNewUserResponse",
                    localId: "mock-new-agent-uid",
                    email: "newagent@acme.com",
                    displayName: "New Agent",
                    idToken: "mock-id-token",
                    registered: true,
                    refreshToken: "mock-refresh-token",
                    expiresIn: "3600"
                })
            });
        });

        // Mock the user document containing the agent role to bypass Pending Verification blockage
        await page.route('**/firestore.googleapis.com/**/users/mock-new-agent-uid*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    name: "projects/reagentpro/databases/(default)/documents/users/mock-new-agent-uid",
                    fields: {
                        role: { stringValue: "agent" },
                        org_id: { stringValue: "acme" },
                        email: { stringValue: "newagent@acme.com" }
                    },
                    createTime: new Date().toISOString(),
                    updateTime: new Date().toISOString()
                })
            });
        });

        // Mock tenant fetching
        await page.route('**/firestore.googleapis.com/**/organizations/acme*', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    name: "projects/reagentpro/databases/(default)/documents/organizations/acme",
                    fields: {
                        name: { stringValue: "Acme Real Estate" },
                        subdomain: { stringValue: "acme" }
                    },
                    createTime: new Date().toISOString(),
                    updateTime: new Date().toISOString()
                })
            });
        });

        // Mock TanStack Server Actions data fetch so Dashboard Client doesn't crash
        await page.route('**/*_rsc=*', async (route) => {
            route.continue();
        });
    });

    test('Agent signs up, bypasses pending blocking, connects MLS API successfully', async ({ page }) => {
        // 1. Navigate directly to mock tenant subdomain.
        // For Playwright local testing, navigating to /auth initiates the flow. 
        await page.goto('/auth');

        // 2. Create a fresh agent account via /auth signup flow
        await page.getByRole('button', { name: "Don't have an account? Sign up" }).click();
        await expect(page.getByRole('heading', { name: "Create an account" })).toBeVisible();

        await page.getByPlaceholder('agent@brokerage.com').fill('newagent@acme.com');
        await page.getByPlaceholder('••••••••').fill('SecurePassword123!');
        await page.getByRole('button', { name: 'Sign Up', exact: true }).click();

        // 3. Verify immediate redirection to Dashboard rather than "Pending Verification" blockage
        await page.waitForURL('**/dashboard');
        expect(page.url()).toContain('/dashboard');
        await expect(page.getByRole('heading', { name: "Mission Control" })).toBeVisible();
        await expect(page.locator('text=Active Listings')).toBeVisible();

        // 4. Click the 'Search' navigation tab
        await page.getByRole('link', { name: 'Search' }).click();
        await page.waitForURL('**/search');

        // 5. Verify the "Connect Your Broker's MLS API" prompt is visible and intercepts UI
        await expect(page.getByRole('heading', { name: "Connect Your Broker's MLS API" })).toBeVisible();

        // 6. Fill in the Replier API Test Key
        const apiKeyInput = page.getByPlaceholder('wMpS3bgD05...RajEO');
        await apiKeyInput.fill('wMpS3bgD05wKdXgIaQVcPHPZbRajEO');

        // 7. Verify UI unlocks and successfully returns mock query
        await page.getByRole('button', { name: 'Connect MLS' }).click();

        // Check for the resulting success UI
        await expect(page.getByRole('heading', { name: "Advanced Property Search" })).toBeVisible();
        await expect(page.locator('text=Connected to Replier API')).toBeVisible();
    });
});
