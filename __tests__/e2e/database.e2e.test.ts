import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('User can register, login, and create a listing', async ({ page }) => {
    await page.goto('/register');
    await page.fill('input[name="username"]', 'e2euser');
    await page.fill('input[name="email"]', 'e2euser@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');

    expect(await page.url()).toBe('/dashboard');

    await page.goto('/create-listing');
    await page.fill('input[name="title"]', 'E2E Golf Club');
    await page.fill('textarea[name="description"]', 'An amazing club');
    await page.fill('input[name="price"]', '150');
    await page.selectOption('select[name="category"]', 'Clubs');
    await page.selectOption('select[name="condition"]', 'New');
    await page.click('button[type="submit"]');

    expect(await page.url()).toContain('/listings');
  });
});