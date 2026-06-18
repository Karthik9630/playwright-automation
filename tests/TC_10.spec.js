const { test, expect } = require('@playwright/test');

// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: To verify the Students can mark the tasks as completed in the Student portal
// ─────────────────────────────────────────────────────────────────

test('To verify the Students can mark the tasks as completed in the Student portal', async ({ page }) => {
    // Step 1: Initialize Application and Verify Environment
    await page.goto('https://mris1mcc.thegradtrack.com/');
    await expect(page.getByText('Secure Career Counselling Workspace', { exact: true })).toBeVisible();

    // Step 2: Input Student Credentials
    await page.getByPlaceholder('Email').type('teststudent@mailinator.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');
    await page.locator('input[type="checkbox"]').click({ force: true });

    // Step 3: Execute Login Action
    const dashboardButton = page.getByRole('button', { name: 'Access Dashboard  →' });
    await expect(dashboardButton).toBeVisible();
    await dashboardButton.click();

    // Step 4: Verify Dashboard Access Post-Login
    await page.waitForURL('https://mris1mcc.thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://mris1mcc.thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(1000);

    // Step 5: Navigate to the Roadmap Module
    const MyroadmapButton = page.getByText('My Roadmap', { exact: true });
    await expect(MyroadmapButton).toBeVisible();
    await MyroadmapButton.click();

    // Step 6: Confirm Successful Roadmap URL Load
    await expect(page).toHaveURL('https://mris1mcc.thegradtrack.com/admin/myroadmap');

    // Step 7: Mark tasks as completed

    const roadmapData = [
        { month: 'August', tasks: ['Test01', 'Test02', 'Test03'] },
        { month: 'September', tasks: ['Notes01', 'Notes02', 'Notes03'] },
        { month: 'October', tasks: ['Grade01', 'Grade02', 'Grade03'] },
        { month: 'November', tasks: ['Deadline01', 'Deadline02', 'Deadline03'] }
    ];

    for (const data of roadmapData) {
        const monthCard = page.locator('.card, .box, [class*="card"]').filter({ hasText: data.month });
        await monthCard.locator('text=/Click here to see more|View all tasks/i').click();
        const modalContainer = page.locator('.modal-content, .modal-body, [class*="modal"]').data;
        await page.locator('.modal-body, .modal-content').first().waitFor({ state: 'visible', timeout: 5000 });

        for (const taskName of data.tasks) {
            await page.locator('.modal-body div, .modal-body li, .modal-body label')
                .filter({ hasText: taskName })
                .locator('.form-check-input.task-checkbox')
                .first()
                .check();
        }
        await page.getByText('Mark as Completed', { exact: true }).click();
        await page.locator('.modal-body, .modal-content').first().waitFor({ state: 'hidden', timeout: 5000 });
    }
});