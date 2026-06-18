const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Student Email Communication Verification
// ─────────────────────────────────────────────────────────────────

test('Verify that Counsellor is able to send emails to students in Grad Track Application', async ({ page }) => {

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

    // Step 6: Verify Dashboard Redirection
    await page.waitForURL('https://thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(2000);

    // Step 7: Navigate to Student Dashboard Module
    await page.getByText('Student Dashboard', { exact: true }).click();
    await expect(page.getByText('Total students · 1 total', { exact: true })).toBeVisible();

    // Step 8: Compose and Dispatch Email to Selected Student
    // Select student via checkbox
    await page.locator('.student-checkbox').click();

    // Fill Subject and Email Body
    await page.locator('[name="title"]').fill('Onboarding mail to student');
    await page.getByRole('textbox', { name: 'Editor editing area: main' }).fill('Welcome to The Grad Track! We are excited to have you on board.');

    // Trigger Email Dispatch
    await page.getByRole('button', { name: 'Send Email to Selected' }).click();

    // Assert Success Toast Message
    await expect(page.getByText('Emails queued successfully')).toBeVisible();
    await page.waitForTimeout(2000);
});