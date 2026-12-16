import { expect, test } from '@playwright/test';

const calendarPath = '/steam-summer-sale-2026-datas-vazadas-e-como-se-preparar-para-as-melhores-promocoes-do-ano/';
const expiresAt = Date.parse('2027-01-04T15:00:00-03:00');

for (const width of [390, 1440]) {
  test(`picks render and link correctly at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/?interno=1');
    const section = page.locator('section[aria-labelledby="picks-title"]');
    const cards = section.locator('article');
    await expect(section.getByRole('heading', { name: 'Escolhas do Doug' })).toBeVisible();
    await expect(cards).toHaveCount(3);

    const firstLink = cards.first().getByRole('link');
    const row = section.locator('.snap-row');
    await expect(row).toHaveCSS('display', width === 1440 ? 'grid' : 'flex');
    await expect(firstLink).toBeVisible();
    const firstBounds = await cards.first().boundingBox();
    expect(firstBounds).not.toBeNull();
    expect(firstBounds!.x).toBeGreaterThanOrEqual(0);
    expect(firstBounds!.x + firstBounds!.width).toBeLessThanOrEqual(width);

    if (Date.now() >= expiresAt) {
      await expect(firstLink).toHaveText(/Design System do Zero ao Figma/);
      await expect(section.locator(`a[href="${calendarPath}"]`)).toHaveCount(0);
      return;
    }

    await expect(firstLink).toHaveAttribute('href', calendarPath);
    await expect(firstLink).toHaveText(/Winter Sale/);
    const response = await page.goto(`${calendarPath}?interno=1`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: /horário da Winter Sale/ })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href', `https://blog.dougdesign.com.br${calendarPath}`
    );
  });
}
