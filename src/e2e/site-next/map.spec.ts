import { expect, test } from '@playwright/test'

// Meta site-redo SR9: the map page, at 1440 and 402 wide (the site-next projects in ../playwright.config.ts). No
// sideways scroll; the map fills most of the screen; zoom in, zoom out and a drag each change the map's view (the
// viewer writes its scale and offset to data-view); a Play link and a Build link sit on the page.

const PLAY = 'https://play.wildshard.io/'
const BUILD = '/build/'
const MAP = '#wm'
const DRAWN = /\d/u
const ZOOM_IN = '[data-zoom="in"]'
const ZOOM_OUT = '[data-zoom="out"]'

/** In the page: how far it is wider than the window, zero when nothing scrolls sideways */
function overflow(): number {
  return document.documentElement.scrollWidth - window.innerWidth
}

/** In the page: the map's size as a share of the window's, [width, height] */
function mapShare(): [number, number] {
  const box = document.querySelector('#wm')?.getBoundingClientRect()
  return [
    (box?.width ?? 0) / window.innerWidth,
    (box?.height ?? 0) / window.innerHeight,
  ]
}

/** In the page: the middle of the map, in the window */
function mapMiddle(): [number, number] {
  const box = document.querySelector('#wm')?.getBoundingClientRect()
  return [
    (box?.left ?? 0) + (box?.width ?? 0) / 2,
    (box?.top ?? 0) + (box?.height ?? 0) / 2,
  ]
}

test('the map page has no sideways scroll', async ({ page }): Promise<void> => {
  await page.goto('/map/')
  expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0)
})

test('the map fills most of the screen', async ({ page }): Promise<void> => {
  await page.goto('/map/')
  const [wide, tall] = await page.evaluate(mapShare)
  const box = await page.locator(MAP).boundingBox()
  const height = box?.height ?? 0
  const desk = (page.viewportSize()?.width ?? 0) >= 1024
  expect(desk ? height : wide).toBeGreaterThanOrEqual(desk ? 620 : 0.9)
  expect(tall).toBeGreaterThanOrEqual(0.6)
})

test('zoom in changes the view', async ({ page }): Promise<void> => {
  await page.goto('/map/')
  const map = page.locator(MAP)
  await expect(map).toHaveAttribute('data-view', DRAWN)
  const before = (await map.getAttribute('data-view')) ?? ''
  await page.locator(ZOOM_IN).click()
  await expect(map).not.toHaveAttribute('data-view', before)
})

test('zoom out changes the view', async ({ page }): Promise<void> => {
  await page.goto('/map/')
  const map = page.locator(MAP)
  await expect(map).toHaveAttribute('data-view', DRAWN)
  const fitted = (await map.getAttribute('data-view')) ?? ''
  await page.locator(ZOOM_IN).click()
  await expect(map).not.toHaveAttribute('data-view', fitted)
  const before = (await map.getAttribute('data-view')) ?? ''
  await page.locator(ZOOM_OUT).click()
  await expect(map).not.toHaveAttribute('data-view', before)
})

test.describe('zoomed in', (): void => {
  // At the first view a desk's map sits whole inside its frame, with nothing to drag to: zoom in first
  test.beforeEach(async ({ page }): Promise<void> => {
    await page.goto('/map/')
    const map = page.locator(MAP)
    await expect(map).toHaveAttribute('data-view', DRAWN)
    const fitted = (await map.getAttribute('data-view')) ?? ''
    await page.locator(ZOOM_IN).click()
    await expect(map).not.toHaveAttribute('data-view', fitted)
  })

  test('a drag changes the view', async ({ page }): Promise<void> => {
    const map = page.locator(MAP)
    const before = (await map.getAttribute('data-view')) ?? ''
    const [left, top] = await page.evaluate(mapMiddle)
    await page.mouse.move(left, top)
    await page.mouse.down()
    await page.mouse.move(left - 120, top - 90, { steps: 6 })
    await page.mouse.up()
    await expect(map).not.toHaveAttribute('data-view', before)
  })
})

test('the map is labelled as a concept, not the live grid', async ({
  page,
}): Promise<void> => {
  await page.goto('/map/')
  await expect(page.locator('.wm-tag')).toContainText('Concept')
})

test('the map page has a Play link and a Build link', async ({
  page,
}): Promise<void> => {
  await page.goto('/map/')
  await expect(page.locator(`main a[href^="${PLAY}"]`).first()).toBeVisible()
  await expect(page.locator(`main a[href="${BUILD}"]`).first()).toBeVisible()
})
