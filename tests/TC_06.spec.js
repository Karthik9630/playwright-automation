const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Student Profile View Verification
// ─────────────────────────────────────────────────────────────────

test('Verify that Counsellor is able to view the students profile in Grad Track Application', async ({ page }) => {

    // Step 1: Initialize Application & Verify Environment
    await page.goto('https://thegradtrack.com/');
    await expect(page).toHaveTitle('Transform Your Application Process with The Grad Track');

    // Step 2: Access Login Screen
    const loginButton = page.getByRole('link', { name: 'Login' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    // Step 3: Validate Authentication Page Load
    const welcomeHeading = page.getByRole('heading', { name: 'Welcome' });
    await expect(welcomeHeading).toBeVisible();

    // Step 4: Input Counsellor Credentials
    await page.getByPlaceholder('Email').type('testcounsellor@mailinator.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');

    // Step 5: Execute Login Action
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();

    // Step 6: Verify Dashboard Redirection & Session Stability
    await page.waitForURL('https://thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(2000);

    // Step 7: Filter Content by Academic Grade
    const gradeDropdown = page.locator('select[name="grade"]');
    await gradeDropdown.selectOption({ label: '12th Grade' });
    await page.waitForTimeout(2000);

    // Step 8: Select Target Student to Load Profile Data
    const studentDropdown = page.locator('select[name="student_id"]');
    await studentDropdown.selectOption({ label: 'TestStudent' });
    await page.waitForTimeout(2000);
});