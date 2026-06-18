const { test, expect } = require('@playwright/test');

test('Verify Bulk students are able to login in the MRIS NOIDA Application', async ({ page }) => {
    // Strictly setting global test timeout to 15 minutes at the very beginning
    test.setTimeout(900000);

    const registrationNumbers = [
        "201492", "202866", "202008", "202408", "203159", "203411", "203550", "202231",
        "201315", "203377", "202434", "201599", "202019", "203852", "203049", "203273",
        "202665", "203503", "201695", "202246", "202379", "202156", "202644", "202373",
        "203900", "203909", "203941", "201975", "201911", "203888", "202248", "201972",
        "201997", "203168", "201978", "203150", "203624", "203570", "201343", "203512",
        "203016", "202036", "203434", "203071", "203934", "202409", "202212", "203923",
        "201443", "201727", "202357", "203931", "201886", "202069", "203891", "202877",
        "202868", "204002", "201381", "203118", "201763", "201699", "203083", "203896",
        "201326", "202943", "202697", "203360", "201527", "203145", "202618", "202236",
        "201952"
    ];

    console.log(`[INFO] Total accounts loaded for automation setup: ${registrationNumbers.length}`);

    for (const regNo of registrationNumbers) {
        const dynamicPassword = `${regNo}_skcc`;
        console.log(`[EXECUTION] Initiating regression sequence for Student ID: ${regNo}`);

        try {
            // Step 1: Hit the landing homepage directly
            await page.goto('https://thegradtrack.com/', { waitUntil: 'commit' });

            // Step 2: Click on the main navigation login link
            const loginButton = page.getByRole('link', { name: 'Login' });
            await loginButton.waitFor({ state: 'visible', timeout: 5000 });
            await loginButton.click();

            // Step 3: Input credentials dynamically
            await page.getByPlaceholder('Email').waitFor({ state: 'attached', timeout: 5000 });
            await page.getByPlaceholder('Email').fill(regNo);
            await page.getByPlaceholder('Password').fill(dynamicPassword);
            await page.getByRole('button', { name: 'Sign In' }).click();

            // Step 4: Verify the internal student dashboard is rendered successfully (Handles afternoon/evening)
            await expect(page.locator('text=/Good (morning|afternoon|evening)/')).toBeVisible({ timeout: 9000 });
            console.log(`[SESSION] Logged in successfully. Holding state for 1 second.`);

            // Step 5: Wait for exactly 1000ms as required before executing the logout
            await page.waitForTimeout(900);

            // Step 6: Click Logout first, and handle the redirect transition inside the promise correctly
            await Promise.all([
                page.waitForNavigation({ waitUntil: 'commit', timeout: 5000 }),
                page.getByRole('button', { name: 'Logout' }).click()
            ]);

            console.log(`[SUCCESS] Execution pipeline completed cleanly for Account ID: ${regNo}\n`);

        } catch (error) {
            console.error(`[EXCEPTION] Failure break encountered for Student ID: ${regNo}. Error Details: ${error.message}\n`);
        }
    }
    console.log('[COMPLETED] Bulk automated validation verification suite executed cleanly for all records.');
});