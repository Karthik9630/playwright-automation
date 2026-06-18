const { test, expect } = require('@playwright/test');


// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Verify Counsellor Can View Student Submitted Essay in Counsellor Dashboard
// ─────────────────────────────────────────────────────────────────

test('Verify Counsellor Can View Student Submitted Essay in Counsellor Dashboard', async ({ page }) => {
    // ── Step 1: Launch Application ────────────────────────────────
    // Navigate to the Grad Track homepage and assert the page title
    // to confirm the correct environment has loaded successfully.
    await page.goto('https://gradtrack.thegradtrack.com/');
    await expect(page.getByRole('heading', { name: 'The Grad Track', exact: true })).toBeVisible();

    // Step 2: Input Student Credentials
    await page.getByPlaceholder('Email').type('karthikrallabandi2003@gmail.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');
    await page.locator('input[type="checkbox"]').click({ force: true });
    const dashboardButton = page.getByRole('button', { name: 'Access Dashboard  →' });
    await expect(dashboardButton).toBeVisible();
    await dashboardButton.click()

    // Step 3: Verify Dashboard Access Post-Login
    await page.waitForURL('https://gradtrack.thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://gradtrack.thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(1000);

    // Step 4: Navigate to Student Dashboard from the left side navigation
    await page.getByText('Student Dashboard', { exact: true }).click();
    await page.waitForURL('https://gradtrack.thegradtrack.com/admin/student');
    await expect(page).toHaveURL('https://gradtrack.thegradtrack.com/admin/student');
    await page.waitForTimeout(1000);

    // Step 5: Locate the target row using the email address 
    await page.locator('tr').filter({ hasText: 'teststudent03@mailinator.com' }).getByRole('link', { name: 'Login' }).click();

    // Step 6: Navigate to Common App Essay from Left Navigation and view the Essays
    await page.getByText('Common App Essay', { exact: true }).click();
    for (let i = 2; i <= 7; i++) {
        await page.getByRole('link', { name: `Prompt ${i}` }).click();
        await page.waitForTimeout(500);
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(500);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(500);
    }
});