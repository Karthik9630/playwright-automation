const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Student Notes Creation & Submission Workflow
// ─────────────────────────────────────────────────────────────────

test('Verify that Student is able to Add and Save Notes in Student dashboard', async ({ page }) => {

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

    // Step 4: Input Registered Student Credentials
    await page.getByPlaceholder('Email').type('teststudent@mailinator.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');

    // Step 5: Execute Login Action
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();

    // Step 6: Verify Dashboard Redirection & Session Stability
    await page.waitForURL('https://thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(2000);

    // Step 7: Navigate to the Personal Notes Module
    const notesTab = page.getByText('Notes', { exact: true });
    await expect(notesTab).toBeVisible();
    await notesTab.click();

    // Step 8: Confirm Notes Section URL Navigation
    await page.waitForURL('https://thegradtrack.com/admin/note');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/note');
    await page.waitForTimeout(2000);

    // Step 9: Initiate "New Note" Creation & Input Subject
    await page.getByText('New Note', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Subject' }).fill('Greetings Counsellor');

    // Step 10: Assign Note to Specific Counsellor
    await page.locator('[name="counsellor_id"]').selectOption({ label: 'Test Counsellor' });

    // Step 11: Populate Note Body via Rich Text Editor (IFrame)
    const richTextEditor = page.frameLocator('iframe[title="Rich Text Editor, editor1"]');
    await richTextEditor.locator('p').fill('Greetings sir, My name is Karthik. I am facing issues in my SAT preparation, kindly help me with the same.');

    // Step 12: Execute Save and Dispatch Operation
    await page.getByRole('button', { name: 'Save/Send' }).click();
    await page.waitForTimeout(3000);
});