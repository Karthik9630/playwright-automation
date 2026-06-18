const { test, expect } = require('@playwright/test');
const { time } = require('node:console');

// ─────────────────────────────────────────────────────────────
// 🧪 Test Suite: Forgot Password — Password Recovery Flow
// Purpose  : Validates the complete "Forgot Password" user journey,
//            ensuring the student can successfully request a password
//            reset link via the Grad Track application.
// Coverage : Navigation → Login Page → Forgot Password → Email Input
//            → Reset Link Submission → Success Confirmation
// ─────────────────────────────────────────────────────────────
test('Verify that the Forgot Password link redirects the student to the password recovery page in Grad Track Application', async ({ page }) => {

    // ── Step 1: Launch Application ────────────────────────────
    // Navigate to the Grad Track homepage and confirm the correct
    // page title loads, ensuring the app is accessible.
    await page.goto('https://thegradtrack.com/');
    await expect(page).toHaveTitle('Transform Your Application Process with The Grad Track');

    // ── Step 2: Access the Login Page ────────────────────────
    // Locate the 'Login' navigation link, assert it is visible to
    // the user, then click it to proceed to the login screen.
    const loginButton = page.getByRole('link', { name: 'Login' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    // ── Step 3: Trigger Forgot Password Flow ─────────────────
    // Locate the 'Forgot Password?' link on the login page and
    // verify its presence before clicking — confirms the feature
    // is rendered and accessible to end users.
    const forgotPasswordLink = page.getByRole('link', { name: 'Forgot Password?' });
    await expect(forgotPasswordLink).toBeVisible();
    await forgotPasswordLink.click();

    // ── Step 4: Enter Recovery Email ─────────────────────────
    // Fill in the email input field with a valid test account email.
    // This simulates the student providing their registered email
    // address to initiate the password reset process.
    await page.getByPlaceholder('Email').fill('karthik@mailinator.com');

    // ── Step 5: Submit Reset Link Request ────────────────────
    // Verify the 'Send Reset Link' button is visible and interactive,
    // then click it to trigger the password reset email dispatch.
    const sendResetLinkButton = page.getByRole('button', { name: 'Send Reset Link' });
    await expect(sendResetLinkButton).toBeVisible();
    await sendResetLinkButton.click();

    // ── Step 6: Wait for Server Response ─────────────────────
    await page.waitForTimeout(5000);

    // ── Step 7: Validate Success Confirmation ────────────────
    // confirming the password reset email was sent successfully.
    // This is the final acceptance criterion for this test case.
    const successMessage = page.getByText('We have emailed your password reset link.');
    await expect(successMessage).toHaveText('We have emailed your password reset link.');
})