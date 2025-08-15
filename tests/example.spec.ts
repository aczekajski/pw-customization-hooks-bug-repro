import { test, expect } from '@playwright/test';
import style from '../app/style.less';

console.log('running spec file', process.pid);

test('style imported outside', async ({ page }) => {
  console.log('start of test case callback 1', process.pid);
  console.log('style', style);

  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('style imported dynamically', async ({ page }) => {
  console.log('start of test case callback 2', process.pid);
  const style = await import('../app/style.less');
  console.log('style2', style);
  
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('style imported with require', async ({ page }) => {
  console.log('start of test case callback 2', process.pid);
  const style = require('../app/style.less');
  console.log('style3', style);
  
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
