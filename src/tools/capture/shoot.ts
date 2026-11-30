// The site's zone pictures (meta site redo SR3): for each zone on the live grid, one 16:9 still (2560 × 1440) and one
// square tile (512 × 512), shot in the MMO engine from the fixed camera in cameras.json, and shots.json listing them.
//
//   pnpm site:shots                          every zone in cameras.json not marked `blocked`, into
//                                            src/site-next/public/media/shots/
//   pnpm site:shots --only glowfen,mossgate  just those zones (shots.json keeps the others)
//   pnpm site:shots --scout glowfen          no pictures: prints the spawn, shoots a top view and four looks round it
//   pnpm site:shots --cameras <file>         candidate cameras (keys `<slug>#<tag>`) into tmp/site-redo-media/raw/
//
// Each zone loads alone on explore.wildshard.io (its own page: no other players, no grid), in one headless Chromium at
// a time (muted, mock keychain, Metal ANGLE, so the frames are real GPU frames), capped at 30 fps and closed before the
// next zone. The browser carries the agent marker (the user agent and `?agent=`). Every page element but the game's
// canvas is hidden (no HUD, minimap, chat or cursor), the creatures are calmed, and the camera is posed last in every
// frame, as engine src/scripts/hero-shots.mjs does: position, aim, then a lens shift that puts the look point at
// `center` with the horizon level (page.ts). The page renders at 3 × 1280 × 720 and is cut down to 2560 × 1440
// (supersampled edges; encode.ts). Raw frames go to tmp/site-redo-media/raw/.
import { mkdir, rm } from 'node:fs/promises'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import {
  SHOTS_DIR,
  readCameras,
  readManifest,
  shotNames,
  writeManifest,
} from './cameras.ts'
import {
  TILE,
  WIDE,
  bytes,
  encodeScout,
  encodeTile,
  encodeWide,
} from './encode.ts'
import { BASE, SCALE, VIEW, aim, groundAt, pose, withZone } from './session.ts'

import type { Camera, Shot } from './cameras.ts'
import type { Posed, Session } from './session.ts'

const RAW = fileURLToPath(
  new URL('../../../tmp/site-redo-media/raw/', import.meta.url),
)
const SETTLE_MS = 9000
const SCOUT = {
  settleMs: 4500,
  up: 250,
  out: 120,
  over: 40,
  ahead: 40,
  fov: 60,
  topFov: 70,
  jpegWidth: 1280,
} as const
const MIDDLE = 0.5

function zoneOf(key: string): string {
  const [zone = key] = key.split('#')
  return zone
}

async function encode(
  key: string,
  camera: Readonly<Camera>,
  outDir: string,
): Promise<Pick<Shot, 'wide' | 'tile'>> {
  const png = `${RAW}${key}.png`
  const names = shotNames(key.replace('#', '-'))
  const quality = await encodeWide(png, `${outDir}${names.wide}`)
  await encodeTile(png, `${outDir}${names.tile}`, {
    width: VIEW.width * SCALE,
    height: VIEW.height * SCALE,
    tileX: camera.tileX,
  })
  const wideBytes = await bytes(`${outDir}${names.wide}`)
  const tileBytes = await bytes(`${outDir}${names.tile}`)
  process.stdout.write(
    `${key}: ${names.wide} ${String(wideBytes)} B (q${String(quality)}), ${names.tile} ${String(tileBytes)} B\n`,
  )
  return {
    wide: {
      file: names.wide,
      width: WIDE.width,
      height: WIDE.height,
      bytes: wideBytes,
    },
    tile: { file: names.tile, width: TILE, height: TILE, bytes: tileBytes },
  }
}

async function shootZone(
  key: string,
  camera: Readonly<Camera>,
  outDir: string,
): Promise<Shot> {
  const zone = zoneOf(key)
  const took: { posed?: Posed; engine: string } = { engine: '' }
  await withZone(
    zone,
    camera,
    async (session: Readonly<Session>): Promise<void> => {
      took.posed = await pose(session, camera)
      took.engine = session.info.version
      await delay(camera.settle ?? SETTLE_MS)
      await session.shoot(`${RAW}${key}.png`)
    },
  )
  const { posed, engine } = took
  if (posed === undefined) {
    throw new Error(`${key}: the camera was never posed`)
  }
  const pictures = await encode(key, camera, outDir)
  const [day = ''] = new Date().toISOString().split('T')
  return {
    zone,
    ...pictures,
    camera: { ...posed, time: camera.time, weather: camera.weather },
    capture: 'in-engine',
    cleanroom: false,
    shotOn: `${BASE}/${zone}`,
    engine,
    shotAt: day,
  }
}

const DIR = { none: 0, plus: 1, minus: -1 } as const
// The four sides a scout looks from: the name, then the direction of the camera's offset from the spawn in x and z.
const SIDES = [
  ['n', DIR.none, DIR.plus],
  ['s', DIR.none, DIR.minus],
  ['e', DIR.minus, DIR.none],
  ['w', DIR.plus, DIR.none],
] as const

/** A top view over the spawn and four looks at it from the north, south, east and west. */
function scoutViews(
  spawnX: number,
  spawnZ: number,
  ground: number,
): [string, Posed][] {
  const top: Posed = {
    pos: [spawnX, ground + SCOUT.up, spawnZ + SCOUT.over / SCOUT.up],
    look: [spawnX, ground, spawnZ],
    fov: SCOUT.topFov,
    center: MIDDLE,
  }
  const sides = SIDES.map(([name, dx, dz]): [string, Posed] => [
    name,
    {
      pos: [
        spawnX + dx * SCOUT.out,
        ground + SCOUT.over,
        spawnZ + dz * SCOUT.out,
      ],
      look: [spawnX - dx * SCOUT.ahead, ground, spawnZ - dz * SCOUT.ahead],
      fov: SCOUT.fov,
      center: MIDDLE,
    },
  ])
  return [['top', top], ...sides]
}

async function scoutView(
  session: Readonly<Session>,
  png: string,
  view: Readonly<Posed>,
): Promise<void> {
  await aim(session, view)
  await delay(SCOUT.settleMs)
  await session.shoot(png)
  await encodeScout(png, png.replace(/\.png$/u, '.jpg'), SCOUT.jpegWidth)
  await rm(png)
}

async function scoutZone(
  slug: string,
  camera: Readonly<Camera>,
): Promise<void> {
  await withZone(
    slug,
    camera,
    async (session: Readonly<Session>): Promise<void> => {
      const { spawnX, spawnZ } = session.info
      process.stdout.write(`${slug}: ${JSON.stringify(session.info)}\n`)
      const ground = await groundAt(session, spawnX, spawnZ)
      for (const [name, view] of scoutViews(spawnX, spawnZ, ground)) {
        // oxlint-disable-next-line eslint/no-await-in-loop -- one camera at a time in the one page
        await scoutView(session, `${RAW}${slug}-scout-${name}.png`, view)
      }
    },
  )
}

function cameraFor(
  cameras: ReadonlyMap<string, Readonly<Camera>>,
  key: string,
): Readonly<Camera> {
  const camera = cameras.get(key)
  if (camera === undefined) {
    throw new Error(`no camera for ${key}`)
  }
  return camera
}

async function shootAll(
  cameras: ReadonlyMap<string, Readonly<Camera>>,
  keys: readonly string[],
  candidates: boolean,
): Promise<void> {
  const manifest = await readManifest()
  const byZone = new Map(
    manifest.shots.map((shot: Readonly<Shot>): [string, Shot] => [
      shot.zone,
      shot,
    ]),
  )
  const order = [...cameras.keys()]
  const outDir = candidates ? RAW : SHOTS_DIR
  for (const key of keys) {
    // One zone at a time, each in its own browser, closed before the next (Jake's laptop: one browser).
    // oxlint-disable-next-line eslint/no-await-in-loop -- never two browsers at once
    const shot = await shootZone(key, cameraFor(cameras, key), outDir)
    if (!candidates) {
      byZone.set(shot.zone, shot)
      // oxlint-disable-next-line eslint/no-await-in-loop -- the manifest is kept true after every zone
      await writeManifest({
        ...manifest,
        shots: order.flatMap((zone: string): Shot[] => {
          const kept = byZone.get(zone)
          return kept === undefined ? [] : [kept]
        }),
      })
    }
  }
}

async function scoutAll(
  cameras: ReadonlyMap<string, Readonly<Camera>>,
  keys: readonly string[],
): Promise<void> {
  for (const key of keys) {
    // oxlint-disable-next-line eslint/no-await-in-loop -- never two browsers at once
    await scoutZone(key, cameraFor(cameras, key))
  }
}

/** The zones a full run shoots: a zone whose camera says why it is `blocked` waits for --only. */
function unblocked(cameras: ReadonlyMap<string, Readonly<Camera>>): string[] {
  return [...cameras].flatMap(
    ([zone, camera]: readonly [string, Readonly<Camera>]): string[] =>
      camera.blocked === undefined ? [zone] : [],
  )
}

async function main(): Promise<void> {
  const options = {
    only: { type: 'string' },
    scout: { type: 'string' },
    cameras: { type: 'string' },
  } as const
  const { values } = parseArgs({ options })
  const cameras = await readCameras(values.cameras)
  await mkdir(RAW, { recursive: true })
  await mkdir(SHOTS_DIR, { recursive: true })
  await (values.scout === undefined
    ? shootAll(
        cameras,
        values.only?.split(',') ?? unblocked(cameras),
        values.cameras !== undefined,
      )
    : scoutAll(cameras, values.scout.split(',')))
}

await main()
