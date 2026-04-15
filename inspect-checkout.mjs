import { chromium } from '@playwright/test';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
await page.fill('#username', 'rahulshettyacademy');
await page.fill('#password', 'Learning@830$3mK2');
await page.click('#signInBtn');
await page.waitForURL('**/angularpractice/shop', { timeout: 15000 });
const iphoneCard = page.locator('.card', { has: page.locator('h4', { hasText: 'iphone X' }) });
console.log('iPhone count', await iphoneCard.count());
await iphoneCard.locator('button', { hasText: 'Add' }).click();
await page.click('a:has-text("Checkout")');
await page.waitForTimeout(1000);
const rows = await page.$$eval('table tbody tr', trs => trs.map(tr => tr.innerText.trim()));
console.log('rows', rows);
await browser.close();
