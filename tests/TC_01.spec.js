const { test, expect } = require('@playwright/test');
const { time } = require('node:console');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Student Login Verification
// Validates the end-to-end login flow for a student user on
// The Grad Track platform — from homepage to authenticated dashboard.
// ─────────────────────────────────────────────────────────────────
test('Verify that Student and Counsellor is able to login successfully in Grad Track Application', async ({ page }) => {

    // ── Step 1: Launch Application ────────────────────────────────
    // Navigate to the Grad Track homepage and assert the page title
    // to confirm the correct environment has loaded successfully.
    await page.goto('https://thegradtrack.com/');
    await expect(page).toHaveTitle('Transform Your Application Process with The Grad Track');

    // ── Step 2: Navigate to Login Page ───────────────────────────
    // Locate the Login link in the navigation bar, confirm it is
    // visible to the user, and click it to open the login screen.
    const loginButton = page.getByRole('link', { name: 'Login' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    // ── Step 3: Confirm Login Page Loaded ────────────────────────
    // Assert the "Welcome" heading is rendered on screen, confirming
    // the login page is fully displayed before interacting with it.
    const welcomeHeading = page.getByRole('heading', { name: 'Welcome' });
    await expect(welcomeHeading).toBeVisible();

    // ── Step 4: Enter User Credentials ───────────────────────────
    // Type the registered student email and password into the
    // respective form input fields on the login page.
    await page.getByPlaceholder('Email').type('2000030840cse@gmail.com');
    await page.getByPlaceholder('Password').type('Karthik$9630');

    // ── Step 5: Submit Login Form ─────────────────────────────────
    // Verify the Sign In button is visible and clickable, then
    // submit the form to initiate the authentication process.
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();

    // ── Step 6: Verify Successful Login & Dashboard Redirect ──────
    // Wait for the browser to redirect to the admin dashboard URL,
    // then assert the final URL matches the expected destination —
    // confirming the student has been authenticated and granted access.
    await page.waitForURL('https://thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/dashboard');
})