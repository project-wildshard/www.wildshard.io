import { expect, test } from '@playwright/test'

// Meta site-redo SR10: the 404, at 1440 and 402 wide. Cloudflare serves 404.html for any address the site lacks;
// Vite's preview does not, so the spec opens it by name. One picture, one line, both doors, the bar and the footer.

const PAGE = '/404.html'

/** In the page: how far it is wider than the window, zero when nothing scrolls sideways */
function overflow(): number {
  return document.documentElement.scrollWidth - window.innerWidth
}

test('the 404 has no sideways scroll', async ({ page }): Promise<void> => {
  await page.goto(PAGE)
  expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0)
})

test('the 404 shows its line and both doors', async ({
  page,
}): Promise<void> => {
  await page.goto(PAGE)
  const main = page.locator('main')
  await expect(main.locator('h1')).toBeVisible()
  await expect(
    main.locator('a.btn.gold[href^="https://play.wildshard.io/"]'),
  ).toBeVisible()
  await expect(main.locator('a.btn.teal[href="/build/"]')).toBeVisible()
})

test('the 404 has the bar and the footer', async ({ page }): Promise<void> => {
  await page.goto(PAGE)
  await expect(page.locator('header.bar')).toBeVisible()
  await expect(page.locator('footer.foot')).toBeAttached()
})
