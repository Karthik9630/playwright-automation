const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Monthly Task Deletion Verification
// ─────────────────────────────────────────────────────────────────

test('Verify that Counsellor is able to delete the assigned tasks in Counsellor dashbaord in Grad Track Application', async ({ page }) => {

    // Step 1: Launch Application & Verify Title
    await page.goto('https://thegradtrack.com/');
    await expect(page).toHaveTitle('Transform Your Application Process with The Grad Track');

    // Step 2: Navigate to Login Page
    const loginButton = page.getByRole('link', { name: 'Login' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    // Step 3: Verify Login Screen is Ready
    const welcomeHeading = page.getByRole('heading', { name: 'Welcome' });
    await expect(welcomeHeading).toBeVisible();

    // Step 4: Enter Registered Credentials
    await page.getByPlaceholder('Email').type('testcounsellor@mailinator.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');

    // Step 5: Submit Login
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();

    // Step 6: Confirm Dashboard Redirection
    await page.waitForURL('https://thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(2000);

    // Step 7: Access Roadmap Section
    const roadmapButton = page.getByRole('link', { name: 'Roadmap' });
    await expect(roadmapButton).toBeVisible();
    await roadmapButton.click();

    // Step 8: Confirm Roadmap URL Navigation
    await expect(page).toHaveURL('https://thegradtrack.com/admin/counsellor/roadmap');

    // Step 9: Select Student from Dropdown
    await page.locator('#studentId').click();
    await page.locator('#studentId').press('ArrowDown');
    await page.locator('#studentId').press('Enter');

    // Step 10: Clear All Tasks for Selected Months
    const monthsToDelete = ['April', 'May', 'June', 'July'];

    for (const month of monthsToDelete) {
        // Open the modal for the specific month
        await page.getByRole('heading', { name: month }).click();

        // Identify and delete all existing tasks dynamically
        const deleteButtons = page.getByRole('button', { name: 'Delete' });
        const count = await deleteButtons.count();

        for (let i = 0; i < count; i++) {
            await deleteButtons.first().click();
        }
        // Close the modal and move to next month
        await page.getByRole('button', { name: 'Close' }).click();
    }
});