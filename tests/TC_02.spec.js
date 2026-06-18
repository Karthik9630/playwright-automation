const { test, expect } = require('@playwright/test');
const { time } = require('node:console');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Student Logout Verification
// Validates the complete logout flow for a student user on
// The Grad Track platform — from homepage visit to session end.

test('Verify that Student and Counsellor is able to logout successfully in Grad Track Application', async ({ page }) => {

    // ── Step 1: Launch Application ────────────────────────────────
    // Navigate to the Grad Track homepage and verify the page title
    // to confirm the correct environment has loaded.
    await page.goto('https://thegradtrack.com/');
    await expect(page).toHaveTitle('Transform Your Application Process with The Grad Track');

    // ── Step 2: Navigate to Login Page ───────────────────────────
    // Locate the Login link in the navigation, confirm it is visible,
    // and click it to proceed to the authentication screen.
    const loginButton = page.getByRole('link', { name: 'Login' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    // ── Step 3: Confirm Login Page Loaded ────────────────────────
    // Verify the "Welcome" heading is rendered, ensuring the login
    // page has fully loaded before entering credentials.
    const welcomeHeading = page.getByRole('heading', { name: 'Welcome' });
    await expect(welcomeHeading).toBeVisible();

    // ── Step 4: Enter User Credentials ───────────────────────────
    // Fill in the registered student email and password into the
    // respective input fields on the login form.
    await page.getByPlaceholder('Email').type('teststudent@mailinator.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');

    // ── Step 5: Submit Login Form ─────────────────────────────────
    // Confirm the Sign In button is visible and click it to
    // initiate the authentication request.
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();

    // ── Step 6: Verify Successful Login & Dashboard Access ────────
    // Wait for redirection to the admin dashboard URL and assert
    // the URL matches the expected post-login destination.

    await page.waitForURL('https://thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(5000);

    // ── Step 7: Trigger Logout ────────────────────────────────────
    // Click the Logout button to terminate the active user session.
    await page.getByRole('button', { name: 'Logout' }).click();

    // ── Step 8: Verify Successful Logout ─────────────────────────
    // Confirm the user is redirected back to the homepage after logout,
    // validating that the session has been properly cleared.
    await page.waitForURL('https://thegradtrack.com/');
    await expect(page).toHaveURL('https://thegradtrack.com/');
})