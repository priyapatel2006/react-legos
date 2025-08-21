import { test, expect } from '@playwright/test';

test.describe('DataTable Component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should render table with data', async ({ page }) => {
    await expect(page.locator('th:text("Name")')).toBeVisible();
    await expect(page.locator('th:text("Email")')).toBeVisible();
    await expect(page.locator('td:text("John Doe")')).toBeVisible();
    await expect(page.locator('td:text("jane@example.com")')).toBeVisible();
  });

  test('should sort columns when clicked', async ({ page }) => {
    const nameHeader = page.locator('th:text("Name")').first();
    await nameHeader.click();
    await expect(nameHeader.locator('svg')).toBeVisible();
  });

  test('should select rows with checkboxes', async ({ page }) => {
    await page.locator('h3:text("Selectable with Pagination")').scrollIntoViewIfNeeded();
    
    const firstCheckbox = page.locator('h3:text("Selectable with Pagination")').locator('..').locator('input[type="checkbox"]').first();
    await firstCheckbox.click();
    await expect(firstCheckbox).toBeChecked();
  });
});
