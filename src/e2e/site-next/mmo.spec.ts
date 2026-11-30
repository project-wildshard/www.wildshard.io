import { readFileSync } from 'node:fs'

import { expect, test } from '@playwright/test'

// Meta site-redo SR8: The MMO page, at 1440 and 402 wide (the site-next projects in ../playwright.config.ts).
// No sideways scroll; a Play link and a Build link within the first 900 px; the questions and the journey are there and
// a question opens; the grid draws one cell for each of facts.json's cells.

const FOLD = 900
const PAGE = '/mmo/'
const PLAY = 'https://play.wildshard.io/'
const BUILD = '/build/'
const FACTS: unknown = JSON.parse(
  readFileSync(new URL('../../site/facts.json', import.meta.url), 'utf8'),
)
const JOURNEY: unknown = JSON.parse(
  readFileSync(
    new URL('../../site-next/journey.json', import.meta.url),
    'utf8',
  ),
)
const NEXT_STEPS = 3

/** How many cells facts.json's grid has */
function factCells(): number {
  if (
    typeof FACTS === 'object' &&
    FACTS !== null &&
    'grid' in FACTS &&
    typeof FACTS.grid === 'object' &&
    FACTS.grid !== null &&
    'cells' in FACTS.grid &&
    Array.isArray(FACTS.grid.cells)
  ) {
    return FACTS.grid.cells.length
  }
  throw new Error('src/site/facts.json has no grid.cells')
}

/** How many of journey.json's entries the page shows */
function shownEntries(): number {
  if (
    typeof JOURNEY === 'object' &&
    JOURNEY !== null &&
    'entries' in JOURNEY &&
    typeof JOURNEY.entries === 'object' &&
    JOURNEY.entries !== null
  ) {
    return Object.values(JOURNEY.entries).filter(
      (entry: unknown): boolean =>
        typeof entry === 'object' &&
        entry !== null &&
        'shown' in entry &&
        entry.shown === true,
    ).length
  }
  throw new Error('src/site-next/journey.json has no entries')
}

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

test('the MMO page has no sideways scroll', async ({ page }): Promise<void> => {
  await page.goto(PAGE)
  expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0)
})

test('the MMO page has a Play link and a Build link above 900 px', async ({
  page,
}): Promise<void> => {
  await page.goto(PAGE)
  expect(await page.evaluate(linkAboveFold, [PLAY, FOLD] as const)).toBe(true)
  expect(await page.evaluate(linkAboveFold, [BUILD, FOLD] as const)).toBe(true)
})

test('the questions and the journey are there, and a question opens', async ({
  page,
}): Promise<void> => {
  await page.goto(PAGE)
  await expect(page.locator('#faq')).toHaveCount(1)
  await expect(page.locator('#journey')).toHaveCount(1)
  const first = page.locator('#faq details').first()
  await expect(first).not.toHaveAttribute('open', '')
  await first.locator('summary').click()
  await expect(first).toHaveAttribute('open', '')
  await expect(first.locator('p')).toBeVisible()
})

test('the grid draws one cell for each cell in facts.json', async ({
  page,
}): Promise<void> => {
  await page.goto(PAGE)
  const cells = factCells()
  await expect(page.locator('#grid .gridmap rect')).toHaveCount(cells)
  await expect(page.locator('#grid .gridmap .t')).toHaveCount(cells)
})

test('the journey shows its dated entries and the next steps in development', async ({
  page,
}): Promise<void> => {
  await page.goto(PAGE)
  await expect(page.locator('#journey .journey time')).toHaveCount(
    shownEntries(),
  )
  await expect(page.locator('#journey .next .tag')).toHaveCount(NEXT_STEPS)
})
