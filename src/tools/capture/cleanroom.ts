// The clean room stills (meta site redo SR3; Jake, 2026-11-30: "use the cleanrooms they are cool"): one 2560 × 1440
// still per clean room game on showcase.wildshard.io, from the fixed camera in cleanroom-cameras.json, named
// `<zone>-cleanroom-wide.webp` and listed in shots.json's `cleanrooms` with `cleanroom: true`, so the site captions it
// "in development" and never shows it as the zone in the MMO.
//
//   pnpm site:shots:cleanroom                     every game in cleanroom-cameras.json
//   pnpm site:shots:cleanroom --only driftwood    just that game (shots.json keeps the others)
//   pnpm site:shots:cleanroom --scout driftwood   no still: prints the game's own camera and shoots what it sees
//
// One headless Chromium at a time (muted, mock keychain, Metal ANGLE), 30 fps, closed after each game; the camera is
// reached through three.js's devtools hook (cleanroom-page.ts). Raw frames go to tmp/site-redo-media/raw/.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from '@playwright/test'
import {
  number,
  object,
  optional,
  parse,
  pipe,
  readonly,
  record,
  string,
  tuple,
} from 'valibot'

import { KEYCHAIN_ARGS } from '../../scripts/.kit/chromium-keychain.mjs'
import {
  agentFetch,
  agentUserAgent,
} from '../../scripts/.kit/wildshard-agent-requests.mjs'
import { SHOTS_DIR, readManifest, writeManifest } from './cameras.ts'
import {
  CLEANROOM_HOOK,
  CLEANROOM_INIT,
  CLEANROOM_READY,
} from './cleanroom-page.ts'
import { WIDE, bytes, encodeScout, encodeWide } from './encode.ts'

import type { CleanroomShot } from './cameras.ts'
import type { InferOutput } from 'valibot'

const SHOWCASE = 'https://showcase.wildshard.io'
const LANE = 'opus-www-media'
const DESKTOP_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'
const VIEW = { width: 1280, height: 720 } as const
const SCALE = 3
const RAW = fileURLToPath(
  new URL('../../../tmp/site-redo-media/raw/', import.meta.url),
)
const CAMERAS_FILE = fileURLToPath(
  new URL('cleanroom-cameras.json', import.meta.url),
)
const TIMEOUT_MS = 180_000
const POLL_MS = 1000
const SETTLE_MS = 12_000
const SCOUT_JPEG_WIDTH = 1280

const Point = pipe(tuple([number(), number(), number()]), readonly())
const GameCameraFields = object({
  zone: string(),
  pos: Point,
  look: Point,
  fov: number(),
  center: number(),
  settle: optional(number()),
  note: string(),
})
const GameCamera = pipe(GameCameraFields, readonly())
const StringMap = record(string(), string())
const CamerasFile = object({
  $doc: string(),
  games: record(string(), GameCamera),
})
const Version = object({ pins: optional(StringMap, {}) })

type GameCam = InferOutput<typeof GameCamera>

const camerasText = await readFile(CAMERAS_FILE, 'utf8')
const camerasRaw: unknown = JSON.parse(camerasText)
const { games } = parse(CamerasFile, camerasRaw)

interface Game {
  readonly evaluate: (script: string) => Promise<unknown>
  readonly shoot: (png: string) => Promise<void>
  readonly wait: (ms: number) => Promise<void>
}

/** One browser for one game, closed when `work` ends, however it ends. */
async function withGame(
  slug: string,
  work: (game: Readonly<Game>) => Promise<void>,
): Promise<void> {
  const browser = await chromium.launch({
    args: [...KEYCHAIN_ARGS, '--use-angle=metal', '--ignore-gpu-blocklist'],
  })
  try {
    const context = await browser.newContext({
      viewport: VIEW,
      deviceScaleFactor: SCALE,
      userAgent: agentUserAgent(DESKTOP_UA),
    })
    await context.addInitScript(CLEANROOM_INIT)
    const page = await context.newPage()
    await page.goto(`${SHOWCASE}/${slug}/?agent=${LANE}`, {
      waitUntil: 'domcontentloaded',
    })
    await page.waitForFunction(CLEANROOM_READY, undefined, {
      timeout: TIMEOUT_MS,
      polling: POLL_MS,
    })
    await work({
      evaluate: async (script: string): Promise<unknown> =>
        await page.evaluate(script),
      shoot: async (png: string): Promise<void> => {
        await writeFile(png, await page.screenshot({ type: 'png' }))
      },
      wait: async (ms: number): Promise<void> => {
        await page.waitForTimeout(ms)
      },
    })
  } finally {
    await browser.close()
  }
}

/** The game's own camera, once its world has had time to draw; the DOM hidden but for the canvas. */
async function ownView(game: Readonly<Game>, settle: number): Promise<string> {
  await game.wait(settle)
  const view = await game.evaluate(CLEANROOM_HOOK)
  if (typeof view !== 'string') {
    throw new TypeError('the game has no main camera')
  }
  return view
}

/** Each game's deployed commit, from the showcase's own version.json. */
async function pins(): Promise<Readonly<Record<string, string>>> {
  const response = await agentFetch(`${SHOWCASE}/version.json`)
  const raw: unknown = await response.json()
  return parse(Version, raw).pins
}

async function shootGame(
  slug: string,
  camera: GameCam,
  pin: string,
): Promise<CleanroomShot> {
  const png = `${RAW}${slug}-cleanroom.png`
  await withGame(slug, async (game: Readonly<Game>): Promise<void> => {
    await ownView(game, camera.settle ?? SETTLE_MS)
    await game.evaluate(`window.__hv = ${JSON.stringify(camera)}`)
    await game.wait(SETTLE_MS)
    await game.shoot(png)
  })
  const file = `${camera.zone}-cleanroom-wide.webp`
  const quality = await encodeWide(png, `${SHOTS_DIR}${file}`)
  const size = await bytes(`${SHOTS_DIR}${file}`)
  process.stdout.write(
    `${slug}: ${file} ${String(size)} B (q${String(quality)})\n`,
  )
  const [day = ''] = new Date().toISOString().split('T')
  return {
    game: slug,
    zone: camera.zone,
    wide: { file, width: WIDE.width, height: WIDE.height, bytes: size },
    camera: {
      pos: camera.pos,
      look: camera.look,
      fov: camera.fov,
      center: camera.center,
      time: 'own',
      weather: 'own',
    },
    capture: 'clean-room',
    cleanroom: true,
    shotOn: `${SHOWCASE}/${slug}/`,
    pin,
    shotAt: day,
  }
}

async function scoutGame(slug: string): Promise<void> {
  await withGame(slug, async (game: Readonly<Game>): Promise<void> => {
    const view = await ownView(game, SETTLE_MS)
    process.stdout.write(`${slug}: ${view}\n`)
    const png = `${RAW}${slug}-cleanroom-scout.png`
    await game.shoot(png)
    await encodeScout(png, png.replace(/\.png$/u, '.jpg'), SCOUT_JPEG_WIDTH)
  })
}

/** The fixed cameras, in the file's order. */
function readGameCameras(): ReadonlyMap<string, GameCam> {
  return new Map(Object.entries(games))
}

/** Every game's still, kept in cleanroom-cameras.json's order. */
function ordered(
  cameras: ReadonlyMap<string, GameCam>,
  byGame: ReadonlyMap<string, CleanroomShot>,
): CleanroomShot[] {
  return [...cameras.keys()].flatMap((game: string): CleanroomShot[] => {
    const shot = byGame.get(game)
    return shot === undefined ? [] : [shot]
  })
}

async function shootAll(
  cameras: ReadonlyMap<string, GameCam>,
  slugs: readonly string[],
): Promise<void> {
  const deployed = await pins()
  const { cleanrooms } = await readManifest()
  const byGame = new Map(
    cleanrooms.map((shot: Readonly<CleanroomShot>): [string, CleanroomShot] => [
      shot.game,
      shot,
    ]),
  )
  for (const slug of slugs) {
    const camera = cameras.get(slug)
    if (camera === undefined) {
      throw new Error(`cleanroom-cameras.json has no ${slug}`)
    }
    // oxlint-disable-next-line eslint/no-await-in-loop -- never two browsers at once
    byGame.set(slug, await shootGame(slug, camera, deployed[slug] ?? ''))
    // oxlint-disable-next-line eslint/no-await-in-loop -- the manifest is kept true after every game
    const manifest = await readManifest()
    // oxlint-disable-next-line eslint/no-await-in-loop -- the manifest is kept true after every game
    await writeManifest({ ...manifest, cleanrooms: ordered(cameras, byGame) })
  }
}

async function main(): Promise<void> {
  const options = {
    only: { type: 'string' },
    scout: { type: 'string' },
  } as const
  const { values } = parseArgs({ options })
  const cameras = readGameCameras()
  if (values.scout !== undefined) {
    for (const slug of values.scout.split(',')) {
      // oxlint-disable-next-line eslint/no-await-in-loop -- never two browsers at once
      await scoutGame(slug)
    }
    return
  }
  await shootAll(cameras, values.only?.split(',') ?? [...cameras.keys()])
}

await main()
