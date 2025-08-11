import { test, expect } from '@playwright/test';

// Authentication end-to-end tests

test.describe('Authentication', () => {
  test('User registration', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/profile');
  });

  test('User login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Password123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/profile');
  });

  test('Token-based authentication', async ({ page, request }) => {
    const response = await request.post('/api/users/login', {
      data: { email: 'testuser@example.com', password: 'Password123!' }
    });
    const token = (await response.json()).token;
    expect(token).toBeTruthy();
  });
});