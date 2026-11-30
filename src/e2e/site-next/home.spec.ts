import { expect, test } from '@playwright/test'

// Meta site-redo SR5: the new home page, at 1440 and 402 wide (the site-next projects in ../playwright.config.ts).
// No sideways scroll; a Play link and a Build link within the first 900 px; a zone thumbnail swaps the hero's picture
// and sentence, and with script off the page still shows a zone and its sentence.

const FOLD = 900
const PLAY = 'https://play.wildshard.io/'
const BUILD = '/build/'
const GLOWFEN = '.pk[data-zone="glowfen"]'

/** In the page: how far it is wider than the window, zero when nothing scrolls sideways */
function overflow(): number {
  return document.documentElement.scrollWidth - window.innerWidth
}

/** In the page: whether a shown link whose href starts with the prefix ends above the fold */
function linkAboveFold([prefix, fold]: readonly [string, number]): boolean {
  for (const link of document.querySelectorAll(`a[href^="${prefix}"]`)) {
    const box = link.getBoundingClientRect()
    if (box.height > 0 && box.width > 0 && box.bottom <= fold) {
      return true
    }
  }
  return false
}

test('home has no sideways scroll', async ({ page }): Promise<void> => {
  await page.goto('/')
  expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0)
})

test('home has a Play link and a Build link above 900 px', async ({
  page,
}): Promise<void> => {
  await page.goto('/')
  expect(await page.evaluate(linkAboveFold, [PLAY, FOLD] as const)).toBe(true)
  expect(await page.evaluate(linkAboveFold, [BUILD, FOLD] as const)).toBe(true)
})

test('picking a zone swaps the hero picture and its sentence', async ({
  page,
}): Promise<void> => {
  await page.goto('/')
  const still = page.locator('[data-hero-still]')
  const glowfen = page.locator(GLOWFEN)
  const wanted = await glowfen.getAttribute('data-still')
  const sentence = await glowfen.getAttribute('data-prompt')
  expect(wanted).not.toBe(await still.getAttribute('src'))

  await glowfen.click()

  await expect(still).toHaveAttribute('src', wanted ?? '')
  await expect(page.locator('[data-hero-prompt]')).toHaveText(sentence ?? '')
})

test('picking a zone names it and points the Play door at it', async ({
  page,
}): Promise<void> => {
  await page.goto('/')
  const glowfen = page.locator(GLOWFEN)

  await glowfen.click()

  await expect(page.locator('[data-hero-name]')).toHaveText('Glowfen')
  await expect(glowfen).toHaveAttribute('aria-current', 'true')
  await expect(page.locator('[data-hero-play]')).toHaveAttribute(
    'href',
    /slug\/glowfen$/u,
  )
})

test('a clean room picture shows its caption when picked', async ({
  page,
}): Promise<void> => {
  await page.goto('/')
  const note = page.locator('[data-hero-note]')
  await expect(note).toBeHidden()
  await page.locator('.pk[data-zone="driftwood-isle"]').click()
  await expect(note).toBeVisible()
  await expect(note).toHaveAttribute(
    'href',
    /showcase\.wildshard\.io\/zone\/driftwood\/$/u,
  )
})

test.describe('with script off', (): void => {
  test.use({ javaScriptEnabled: false })

  test('the hero still shows a zone and its sentence', async ({
    page,
  }): Promise<void> => {
    await page.goto('/')
    await expect(page.locator('[data-hero-prompt]')).not.toBeEmpty()
    await expect(page.locator('[data-hero-still]')).toHaveAttribute(
      'src',
      /\.webp$/u,
    )
    expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0)
  })
})
