import { test, expect } from '@playwright/test';

test('login and add iPhone X to cart, then verify on checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  await page.click('#signInBtn');

  await page.waitForURL('**/angularpractice/shop', { timeout: 15000 });
  const iphoneCard = page.locator('.card').filter({ has: page.locator('h4', { hasText: 'iphone X' }) });
  await expect(iphoneCard).toHaveCount(1);

  await iphoneCard.locator('button:has-text("Add")').click();

  await page.locator('a:has-text("Checkout")').first().click();
  await page.waitForSelector('table tbody tr');

  const cartItem = page.locator('table tbody tr').first();
  await expect(cartItem).toContainText('iphone X');
});
