import { test, expect } from '@playwright/test';
import { domains } from '../../src/content.js';

test('home loads without script errors or horizontal overflow', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('See beyondthe surface.');
  await expect(page.locator('#domain-grid .domain-card')).toHaveCount(10);
  await expect(page.locator('#signal-field')).toBeVisible();
  await expect(page.locator('#results-count')).toContainText('64 topics');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test('search, category filtering, and empty-state reset work together', async ({ page }) => {
  await page.goto('/#/explore');
  await page.getByRole('button', { name: 'Science', exact: true }).click();
  await expect(page.locator('#domain-grid .domain-card')).toHaveCount(3);
  await page.getByRole('searchbox').fill('NIfTI');
  await expect(page.getByRole('heading', { name: 'No matching fields.' })).toBeVisible();
  await page.getByRole('button', { name: 'Reset search & filters' }).click();
  await expect(page.locator('#domain-grid .domain-card')).toHaveCount(10);
  await page.getByRole('searchbox').fill('nifti');
  await expect(page.locator('#domain-grid .domain-card')).toHaveCount(1);
  await page.locator('#domain-grid .domain-card').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Programming & computation');
});

test('all subject pages, topic deep links and reloads render', async ({ page }) => {
  for (const domain of domains) {
    await page.goto(`/#/field/${domain.id}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(domain.title);
    await expect(page.locator('.topic')).toHaveCount(domain.topics.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.locator('.topic-nav nav a').last().click();
    await expect(page).toHaveURL(new RegExp(`topic-${domain.topics.length}$`));
    await expect(page.locator(`#topic-${domain.topics.length}`)).toBeInViewport();
  }
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Organizations & communities');
  await expect(page.locator('.topic a[target="_blank"]')).toHaveCount(7);
});

test('navigation, browser history and missing pages work', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
    await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
  }
  await page.locator('#main-nav').getByRole('link', { name: 'The project' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Learning to see.');
  if (isMobile) await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('See beyond');
  await page.goto('/#/field/unknown');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A new direction?');
  await page.getByRole('link', { name: 'Back to the atlas' }).click();
  await expect(page.getByRole('heading', { name: /One field\.\s*Many perspectives\./ })).toBeVisible();
});

test('keyboard skip link and reduced-motion mode are usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page.getByRole('link', { name: 'Explore the atlas', exact: true }).last().click();
  await expect(page.locator('#explore')).toBeInViewport();
});
