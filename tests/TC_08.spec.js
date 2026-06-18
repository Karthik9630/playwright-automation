const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Monthly Task Assignment Verification in the Roadmap Module
// ─────────────────────────────────────────────────────────────────

test('Verify that Counsellor is able to create and assign tasks to a student in Grad Track Application', async ({ page }) => {

    // Step 1: Initialize Application and Verify Environment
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

    // Step 4: Navigate to the Roadmap Module
    const roadmapButton = page.getByRole('link', { name: 'Roadmap' });
    await expect(roadmapButton).toBeVisible();
    await roadmapButton.click();

    // Step 5: Confirm Successful Roadmap URL Load
    await expect(page).toHaveURL('https://gradtrack.thegradtrack.com/admin/counsellor/roadmap');

    // Step 6: Select Target Student for Assignment
    const studentDropdown = page.locator('#studentId');
    const lastOptionValue = await studentDropdown.locator('option').last().getAttribute('value');
    await studentDropdown.selectOption(lastOptionValue);

    // Step 7: Bulk Assign Tasks for Multiple Months
    const roadmapData = [
        { month: 'April', tasks: ['Test01', 'Test02', 'Test03', 'Test04', 'Test05'] },
        { month: 'May', tasks: ['Notes01', 'Notes02', 'Notes03', 'Notes04', 'Notes05'] },
        { month: 'June', tasks: ['Grade01', 'Grade02', 'Grade03', 'Grade04', 'Grade05'] },
        { month: 'July', tasks: ['Deadline01', 'Deadline02', 'Deadline03', 'Deadline04', 'Deadline05'] }
    ];

    for (const { month, tasks } of roadmapData) {
        await page.getByRole('heading', { name: month }).click();

        for (const task of tasks) {
            const taskInput = page.getByRole('textbox', { name: 'Add new task' });
            await taskInput.fill(task);
            await page.getByRole('button', { name: 'Add' }).click();
            await expect(taskInput).toHaveValue('');
        }
        await page.locator('#saveBtn').click();
        await page.waitForLoadState('domcontentloaded');
    }
});