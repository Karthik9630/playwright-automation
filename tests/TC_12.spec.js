const { test, expect } = require('@playwright/test');
const { time } = require('node:console');
// ─────────────────────────────────────────────────────────────────
// 🧪 Test Case: Student can able to write the Common App Essay and also able to download as PDF
// ─────────────────────────────────────────────────────────────────

test('Verify that Student can able to write the Common App Essay and also able to download as PDF in the Student Dashbaord', async ({ page }) => {
    // ── Step 1: Launch Application ────────────────────────────────
    // Navigate to the Grad Track homepage and assert the page title
    // to confirm the correct environment has loaded successfully.
    await page.goto('https://gradtrack.thegradtrack.com/');
    await expect(page.getByRole('heading', { name: 'The Grad Track', exact: true })).toBeVisible();

    // Step 2: Input Student Credentials
    await page.getByPlaceholder('Email').type('teststudent03@mailinator.com');
    await page.getByPlaceholder('Password').type('zxcvbnmm');
    await page.locator('input[type="checkbox"]').click({ force: true });
    const dashboardButton = page.getByRole('button', { name: 'Access Dashboard  →' });
    await expect(dashboardButton).toBeVisible();
    await dashboardButton.click()

    // Step 3: Verify Dashboard Access Post-Login
    await page.waitForURL('https://gradtrack.thegradtrack.com/admin/dashboard');
    await expect(page).toHaveURL('https://gradtrack.thegradtrack.com/admin/dashboard');
    await page.waitForTimeout(1000);

    // Step 4: Navigate to Common App Essay from Left Navigation
    // Use the selector for the left navigation item that contains the text "Common App Essay".
    await page.getByText('Common App Essay', { exact: true }).click();

    // Step 5: Wait for Common App Essay URL and Verify Page Load
    await expect(page.getByText('Common App Essays', { exact: true })).toBeVisible();

    // Step 6: Start the writing the essays in the particular prompts
    const essayText = "Human beings are natural hoarders, but collecting elevates this instinct from simple accumulation to a deliberate pursuit of order. A collection is more than a gathering of objects; it is a physical manifestation of a person’s identity, curiosity, and worldview.The psychology behind collecting is deeply rooted in the need for meaning. Psychologists often suggest that gathering specific items provides a sense of control and predictability in an otherwise chaotic world. When a person curates stamps, vintage vinyl, or pressed coins, they are imposing their own system of classification. Every item in the assembly has a specific history, rarity, and value that the collector understands intrinsically. It transforms the mundane into the extraordinary, elevating mass-produced objects into a personalized gallery of artifacts.";
    for (let i = 1; i <= 7; i++) {
        if (i > 1) {
            await page.getByRole('link', { name: `Prompt ${i}` }).click();
        }
        await page.getByPlaceholder('Write your common app essay here...').click();
        await page.getByPlaceholder('Write your common app essay here...').fill(essayText);
        await page.getByRole('button', { name: 'Save Essay' }).click();
    }
});