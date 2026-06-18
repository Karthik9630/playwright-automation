const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Verify that student is able to attempt the assigned assessment by counsellor in student dashboard
// ─────────────────────────────────────────────────────────────────

test('Verify that student is able to attempt the assigned assessment by counsellor in student dashboard', async ({ page }) => {

    // Step 1: Launch Application
    // Navigate to the Grad Track homepage and assert the page title
    // to confirm the correct environment has loaded successfully.
    await page.goto('https://gradtrack.thegradtrack.com/');
    await expect(page.getByRole('heading', { name: 'The Grad Track', exact: true })).toBeVisible();

    // Step 2: Input Student Credentials
    await page.getByPlaceholder('Email').type('student04@mailinator.com');
    await page.getByPlaceholder('Password').type('12345678');
    await page.locator('input[type="checkbox"]').click({ force: true });
    const dashboardButton = page.getByRole('button', { name: 'Access Dashboard  →' });
    await expect(dashboardButton).toBeVisible();
    await dashboardButton.click()

    // Step 3: Verify Dashboard Access Post-Login
    await page.waitForURL('https://gradtrack.thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://gradtrack.thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(1000);

    // Step 4: Navigate to the Assessments page from the side bar menu
    await page.getByText('Psychometric assessment', { exact: true }).click();

    // Step 5: Student is able to attempt the Language Proficiency Test
    page.on('dialog', async (dialog) => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    });
    await page.locator('div, tr, li').filter({ hasText: 'Language Proficiency Test' }).getByRole('link', { name: 'Start Now' }).first().click();
    const answers = [
        'Shrink', 'Joyful', 'Goes', 'He doesn’t like playing football.',
        'To start a conversation', 'On', 'Environment', 'Have',
        'Adjective', 'What is your name?', 'But', 'Old'
    ];
    for (const answerText of answers) {
        await page.getByText(answerText, { exact: true }).click();
        await page.getByRole('button', { name: 'Save and Next →' }).click();
        await page.waitForTimeout(300);
    }
    await page.getByRole('link', { name: 'Back to Assessment List' }).click();
});