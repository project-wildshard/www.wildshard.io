import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { expect, test } from '@playwright/test'

// Meta site-redo SR7: the Build page, at 1440 and 402 wide (the site-next projects in ../playwright.config.ts).
// No sideways scroll; a Play link and a Build or Upload link within the first 900 px; the three commands on the page
// are the copy file's, each starting npx @wildshard/cli; #upload is there, headed "Upload your zone"; the grid shows
// every zone and open plot facts.json has; a command copies with one press.

const FOLD = 900
const URL_PATH = '/build/'
const PLAY = 'https://play.wildshard.io/'
const BUILD_LINKS = ['/build/', '#upload'] as const
const CLI = 'npx @wildshard/cli '
const COPY_DIR = fileURLToPath(
  new URL('../../site-next/copy/', import.meta.url),
)
const FACTS = fileURLToPath(new URL('../../site/facts.json', import.meta.url))
const STEP_COMMANDS = [
  'Build · step 1 command',
  'Home · step 2 command',
  'Home · step 3 command',
] as const

/** One copy entry's text, by its heading, from whichever copy/*.md holds it */
function copyEntry(heading: string): string {
  for (const name of readdirSync(COPY_DIR)) {
    const text = readFileSync(`${COPY_DIR}${name}`, 'utf8')
    const at = text.indexOf(`\n## ${heading}\n`)
    if (at !== -1) {
      const after = text.slice(at + heading.length + 5).trimStart()
      return after.split('\n')[0]?.trim() ?? ''
    }
  }
  throw new Error(`no copy entry "## ${heading}" in src/site-next/copy`)
}

/** The grid in facts.json: how many cells hold a zone and how many are open plots */
function gridCounts(): { zones: number; plots: number } {
  const facts = readFileSync(FACTS, 'utf8')
  return {
    zones: facts.match(/"plot": false/gu)?.length ?? 0,
    plots: facts.match(/"plot": true/gu)?.length ?? 0,
  }
}

/** In the page: how far it is wider than the window, zero when nothing scrolls sideways */
function overflow(): number {
  return document.documentElement.scrollWidth - window.innerWidth
}

/** In the page: whether a shown link whose href starts with one of the prefixes ends above the fold */
function linkAboveFold([prefixes, fold]: readonly [
  readonly string[],
  number,
]): boolean {
  for (const prefix of prefixes) {
    for (const link of document.querySelectorAll(`a[href^="${prefix}"]`)) {
      const box = link.getBoundingClientRect()
      if (box.height > 0 && box.width > 0 && box.bottom <= fold) {
        return true
      }
    }
  }
  return false
}

test('build has no sideways scroll', async ({ page }): Promise<void> => {
  await page.goto(URL_PATH)
  expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0)
})

test('build has a Play link and a Build or Upload link above 900 px', async ({
  page,
}): Promise<void> => {
  await page.goto(URL_PATH)
  expect(await page.evaluate(linkAboveFold, [[PLAY], FOLD] as const)).toBe(true)
  expect(
    await page.evaluate(linkAboveFold, [[...BUILD_LINKS], FOLD] as const),
  ).toBe(true)
})

test('the three commands are the copy file’s, each starting npx @wildshard/cli', async ({
  page,
}): Promise<void> => {
  const wanted = STEP_COMMANDS.map((heading: string): string =>
    copyEntry(heading),
  )
  for (const command of wanted) {
    expect(command.startsWith(CLI)).toBe(true)
  }
  await page.goto(URL_PATH)
  await expect(page.locator('#steps [data-command]')).toHaveText(wanted)
  // The hero's command, ready to copy, is the first step's
  await expect(page.locator('.bhero [data-command]')).toHaveText(
    wanted[0] ?? '',
  )
})

test('the upload section is there, headed Upload your zone', async ({
  page,
}): Promise<void> => {
  await page.goto(URL_PATH)
  const heading = page.locator('#upload h2')
  await expect(heading).toHaveText(copyEntry('Author · title'))
  await expect(heading).toContainText('Upload your zone')
})

test('the grid shows every zone and open plot facts.json has', async ({
  page,
}): Promise<void> => {
  const { zones, plots } = gridCounts()
  await page.goto(URL_PATH)
  await expect(page.locator('#upload .gridmap .t.z')).toHaveCount(zones)
  await expect(page.locator('#upload .gridmap .t.o')).toHaveCount(plots)
})

test('a command copies with one press', async ({
  page,
  context,
}): Promise<void> => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto(URL_PATH)
  const button = page.locator('.bhero [data-copy]')
  await button.click()
  await expect(button).toHaveText(copyEntry('Build · copied'))
  const copied = await page.evaluate(
    async (): Promise<string> => await navigator.clipboard.readText(),
  )
  expect(copied).toBe(copyEntry('Build · step 1 command'))
})
