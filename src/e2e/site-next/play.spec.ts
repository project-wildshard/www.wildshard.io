import { expect, test } from '@playwright/test'

// Meta site-redo SR6: the new Play page, at 1440 and 402 wide (the site-next projects in ../playwright.config.ts).
// No sideways scroll; a Play link and a Build link within the first 900 px; one band for each of the ten zones, each
// with its play link (the slug the API serves) and its source link; the eight zones with a clean room game on the
// showcase link to it, and Mirror Salt and Glowfen, which have none, never do.

const FOLD = 900
const PLAY = 'https://play.wildshard.io/'
const BUILD = '/build/'
const SHOWCASE = 'https://showcase.wildshard.io/zone/'
const ZONES: readonly string[] = [
  'nalati-grasslands',
  'nine-dragon-stack',
  'far-reach',
  'driftwood-isle',
  'pine-hollow',
  'sunscar-dunes',
  'brasscap-mesa',
  'mirror-salt',
  'glowfen',
  'mossgate',
]
const NO_SHOWCASE = new Set(['mirror-salt', 'glowfen'])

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

test('play has no sideways scroll', async ({ page }): Promise<void> => {
  await page.goto('/play/')
  expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0)
})

test('play has a Play link and a Build link above 900 px', async ({
  page,
}): Promise<void> => {
  await page.goto('/play/')
  expect(await page.evaluate(linkAboveFold, [PLAY, FOLD] as const)).toBe(true)
  expect(await page.evaluate(linkAboveFold, [BUILD, FOLD] as const)).toBe(true)
})

test('the bar marks Play as the current page', async ({
  page,
}): Promise<void> => {
  await page.goto('/play/')
  await expect(page.locator('.bar a[aria-current="page"]')).toHaveAttribute(
    'href',
    '/play/',
  )
})

test('the ten zones each have a band, in home order', async ({
  page,
}): Promise<void> => {
  await page.goto('/play/')
  const bands = await page.locator('section[data-zone]').all()
  const shown = await Promise.all(
    bands.map(
      async (band): Promise<string | null> =>
        await band.getAttribute('data-zone'),
    ),
  )
  expect(shown).toEqual(ZONES)
})

for (const slug of ZONES) {
  test(`${slug}: a play link, a source link and its sentence`, async ({
    page,
  }): Promise<void> => {
    await page.goto('/play/')
    const band = page.locator(`section[data-zone="${slug}"]`)
    await expect(band.locator(`a[href="${PLAY}slug/${slug}"]`)).toHaveCount(1)
    await expect(
      band.locator('a[data-source][href^="https://github.com/"]'),
    ).toHaveCount(1)
    await expect(band.locator('.said code')).not.toBeEmpty()
  })

  test(`${slug}: a showcase link only where it has a clean room game`, async ({
    page,
  }): Promise<void> => {
    await page.goto('/play/')
    const links = page.locator(
      `section[data-zone="${slug}"] a[data-showcase][href^="${SHOWCASE}"]`,
    )
    await expect(links).toHaveCount(NO_SHOWCASE.has(slug) ? 0 : 1)
  })
}

test('exactly eight zones link to the showcase', async ({
  page,
}): Promise<void> => {
  await page.goto('/play/')
  const counts = await Promise.all(
    ZONES.map(
      async (slug: string): Promise<number> =>
        await page
          .locator(`section[data-zone="${slug}"] a[href^="${SHOWCASE}"]`)
          .count(),
    ),
  )
  const linked = counts.filter((count: number): boolean => count > 0)
  expect(linked).toHaveLength(8)
})

test('the page ends on how you play, then the closing band', async ({
  page,
}): Promise<void> => {
  await page.goto('/play/')
  await expect(page.locator('#controls')).toBeVisible()
  await expect(page.locator('#install')).toBeVisible()
  await expect(page.locator('.sec.close a[href="/build/"]')).toHaveCount(1)
})
