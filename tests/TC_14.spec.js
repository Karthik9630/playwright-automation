const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Verify that counsellor is able to assign the pyshometric assessments to the students
// ─────────────────────────────────────────────────────────────────

test('Verify that counsellor is able to assign the pyshometric assessments to the students', async ({ page }) => {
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

    // Step 4: Navigate to the Assessments page from the side bar menu
    await page.getByText('Psychometric Assessments', { exact: true }).click();
    await expect(page.getByText('Assessments', { exact: true })).toBeVisible();

    // Step 5: Click the 'Assign' button in the Actions column for the first assessment
    await page.locator('tr').filter({ hasText: 'GradTrack Stream Selector (Grade 8-9)' }).getByRole('link', { name: 'Assign Students' }).click();
    await page.getByText('Choose Student', { exact: true }).click();
    await page.getByText('Select All').first().click();
    await page.getByRole('button', { name: 'Assign' }).click();
});