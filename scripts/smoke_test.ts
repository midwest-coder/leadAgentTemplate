async function runSmokeTest() {
    const targetUrl = process.env.VERCEL_URL || 'http://localhost:3000';
    const healthEndpoint = `${targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`}/api/health`;

    console.log(`\n🚀 Initiating Post-Deployment Smoke Test: ${healthEndpoint}`);

    try {
        const response = await fetch(healthEndpoint, {
            // High verbosity for CI/CD logs
            headers: { 'Cache-Control': 'no-cache' }
        });

        if (!response.ok) {
            throw new Error(`Smoke Test Failed: Received HTTP ${response.status}`);
        }

        const data = await response.json();

        if (data.status === 'UP') {
            console.log('✅ Smoke Test Passed: Application and Database are online.');
            console.log(`   Message: ${data.message}`);
            console.log(`   Timestamp: ${data.timestamp}\n`);
            process.exit(0);
        } else {
            throw new Error(`Smoke Test Failed: Service reported DOWN status. ${data.message || ''}`);
        }

    } catch (error) {
        console.error(`\n❌ CRITICAL: Smoke Test Failed.\n`, error);
        console.error(`\nPlease ensure Vercel environment variables are set and Firebase is reachable.\n`);
        process.exit(1);
    }
}

runSmokeTest();
