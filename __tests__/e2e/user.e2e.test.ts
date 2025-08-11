import { test, expect } from '@playwright/test';

// User end-to-end tests

test.describe('User Profile and Listings', () => {
  test.use({ storageState: 'storageState.json' });

  test('View and update profile', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.locator('#username')).toHaveText('testuser');
    await page.fill('#username', 'updatedUser');
    await page.click('button[type="submit"]');
    await expect(page.locator('#username')).toHaveText('updatedUser');
  });

  test('Create a new listing', async ({ page }) => {
    await page.goto('/create-listing');
    await page.fill('#title', 'Golf Club Set');
    await page.fill('#description', 'A complete set of golf clubs.');
    await page.fill('#price', '299.99');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/listings');
    await expect(page.locator('.listing-title')).toHaveText('Golf Club Set');
  });
});