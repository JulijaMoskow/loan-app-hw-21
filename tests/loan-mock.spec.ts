import { test, expect } from '@playwright/test';

test('mock successful loan calculation', async ({ page }) => {
    await page.route('**/api/loan-calc**', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                paymentAmountMonthly: 5000
            })
        });
    });

    await page.goto('http://localhost:3000/small-loan');

    await expect(page.locator('text=5000 €')).toBeVisible();
});
test('should show error for 500 response', async ({ page }) => {

    await page.route('**/api/loan-calc**', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: ''
        });
    });

    await page.goto('http://localhost:3000/small-loan');

    await expect(
        page.locator('text=Oops, something went wrong')
    ).toBeVisible();

});
test('should show error when body is empty', async ({ page }) => {

    await page.route('**/api/loan-calc**', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: ''
        });
    });

    await page.goto('http://localhost:3000/small-loan');

    await expect(
        page.locator('text=undefined €')
    ).toBeVisible();


});
test('should show undefined when response has wrong key', async ({ page }) => {

    await page.route('**/api/loan-calc**', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                wrongKey: 5000
            })
        });
    });

    await page.goto('http://localhost:3000/small-loan');

    await expect(
        page.locator('text=undefined €')
    ).toBeVisible();

});