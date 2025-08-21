import { test, expect } from '@playwright/test';

test.describe('InputField Component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should render and accept text input', async ({ page }) => {
    const nameInput = page.locator('input[placeholder="Enter your name"]');
    
    await expect(nameInput).toBeVisible();
    await nameInput.fill('John Doe');
    await expect(nameInput).toHaveValue('John Doe');
  });

  test('should validate email input', async ({ page }) => {
    const emailInput = page.locator('input[placeholder="john@example.com"]');
    
    await emailInput.fill('invalid-email');
    await expect(page.locator('text="Please enter a valid email address"')).toBeVisible();
    
    await emailInput.fill('test@example.com');
    await expect(page.locator('text="Please enter a valid email address"')).not.toBeVisible();
  });

  test('should toggle password visibility', async ({ page }) => {
    const passwordInput = page.locator('input[placeholder="Enter password"]');
    const toggleButton = page.locator('button[aria-label="Toggle password visibility"]');
    
    await expect(passwordInput).toHaveAttribute('type', 'password');
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'text');
  });
});
