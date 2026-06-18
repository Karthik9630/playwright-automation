const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Counsellor Notes & Email Communication Workflow
// ─────────────────────────────────────────────────────────────────

test('Verify that Counsellor is able to add notes and send mail to students', async ({ page }) => {

    // Step 1: Initialize Application and Verify Environment
    await page.goto('https://thegradtrack.com/');
    await expect(page).toHaveTitle('Transform Your Application Process with The Grad Track');

    // Step 2: Access Authentication Screen
    const loginButton = page.getByRole('link', { name: 'Login' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    // Step 3: Validate Login Page Load
    const welcomeHeading = page.getByRole('heading', { name: 'Welcome' });
    await expect(welcomeHeading).toBeVisible();

    // Step 4: Input Counsellor Credentials
    await page.getByPlaceholder('Email').type('karthikrallabandi2003@gmail.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');

    // Step 5: Execute Login Action
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    await expect(signInButton).toBeVisible();
    await signInButton.click();

    // Step 6: Verify Dashboard Redirection
    await page.waitForURL('https://thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(2000);

    // Step 7: Navigate to the Notes Management Module
    const notesTab = page.getByText('Notes', { exact: true });
    await expect(notesTab).toBeVisible();
    await notesTab.click();

    // Step 8: Confirm Notes URL Navigation
    await page.waitForURL('https://thegradtrack.com/admin/note');
    await expect(page).toHaveURL('https://thegradtrack.com/admin/note');
    await page.waitForTimeout(2000);

    // Step 9: Initiate "New Note" Creation
    await page.getByText('New Note', { exact: true }).click();
    const subjectInput = page.getByRole('textbox', { name: 'Subject' });
    await subjectInput.waitFor({ state: 'visible' });
    await subjectInput.fill('Greetings Student');

    // Step 10: Identify and Select Target Student
    const modal = page.getByRole('dialog');
    await modal.locator('select[name="student_id"]').selectOption({ label: 'TestStudent02' });

    // Step 11: Configure Email Notification Settings
    await modal.locator('div', { hasText: 'Mail' }).getByRole('checkbox').click();
    await modal.getByRole('checkbox', { name: 'karthik@mailinator.com' }).click();

    // Step 12: Populate Note Content via Rich Text Editor (IFrame)
    const noteEditor = page.frameLocator('iframe[title="Rich Text Editor, editor1"]');
    await noteEditor.locator('body').fill('Hello student welcome to grad track, all the best');

    // Step 13: Execute Save and Dispatch Operation
    await page.getByRole('button', { name: 'Save/Send' }).click();
    await page.waitForTimeout(3000);

    // Step 14: Locate Specific Note Row and Verify Details
    const targetRow = page.locator('tr').filter({ hasText: 'Greetings Student' });
    await expect(targetRow).toBeVisible();
    await targetRow.getByRole('button', { name: 'View More' }).click();
    await page.waitForTimeout(2000);
});