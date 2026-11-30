// One zone in one headless Chromium on its Explore page, and the posed camera in it (page.ts holds the in-page code).
import { writeFile } from 'node:fs/promises'

import { chromium } from '@playwright/test'
import { number, object, parse, string } from 'valibot'

import { KEYCHAIN_ARGS } from '../../scripts/.kit/chromium-keychain.mjs'
import { agentUserAgent } from '../../scripts/.kit/wildshard-agent-requests.mjs'
import {
  POSE_HOOK,
  READY,
  aimScript,
  groundScript,
  initScript,
} from './page.ts'

import type { Camera, Point } from './cameras.ts'
import type { Browser } from '@playwright/test'

const BASE = 'https://explore.wildshard.io'
const LANE = 'opus-www-media'
const DESKTOP_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'
const VIEW = { width: 1280, height: 720 } as const
const SCALE = 3
const LOAD_TIMEOUT_MS = 300_000
const POLL_MS = 1000
const LOAD_CARD =
  "document.querySelector('.ws-load')?.innerText.split(String.fromCharCode(10)).join(' | ') ?? 'no loading card'"

const ZoneInfoSchema = object({
  version: string(),
  spawnX: number(),
  spawnZ: number(),
})

interface Posed {
  readonly pos: Point
  readonly look: Point
  readonly fov: number
  readonly center: number
}

interface Session {
  readonly info: Readonly<{ version: string; spawnX: number; spawnZ: number }>
  readonly evaluate: (script: string) => Promise<unknown>
  readonly shoot: (png: string) => Promise<void>
}

/** Ground height at (px, pz): stand the player there and read its feet. It also centres the near detail there. */
async function groundAt(
  session: Readonly<Session>,
  px: number,
  pz: number,
): Promise<number> {
  const height = await session.evaluate(groundScript(px, pz))
  if (typeof height !== 'number') {
    throw new TypeError(`no ground at ${String(px)}, ${String(pz)}`)
  }
  return height
}

async function resolvePoint(
  session: Readonly<Session>,
  absolute?: Point,
  overGround?: Point,
): Promise<Point> {
  if (absolute !== undefined) {
    return absolute
  }
  if (overGround === undefined) {
    throw new TypeError(
      'a camera needs pos or posGround, and look or lookGround',
    )
  }
  const [px, above, pz] = overGround
  const ground = await groundAt(session, px, pz)
  return [px, ground + above, pz]
}

async function aim(session: Readonly<Session>, posed: Posed): Promise<void> {
  await session.evaluate(aimScript(posed))
}

/** Pose the camera; returns where it went, in world metres. */
async function pose(
  session: Readonly<Session>,
  camera: Readonly<Camera>,
): Promise<Posed> {
  const look = await resolvePoint(session, camera.look, camera.lookGround)
  const pos = await resolvePoint(session, camera.pos, camera.posGround)
  const [px, , pz] = pos
  // The player stands under the lens, so the grass, trees and props near the camera are at full detail.
  await groundAt(session, px, pz)
  const posed = { pos, look, fov: camera.fov, center: camera.center }
  await aim(session, posed)
  return posed
}

type Evaluate = (script: string) => Promise<unknown>
type Screenshot = () => Promise<Uint8Array>

/** The camera hook in the page, and the page as a Session. */
async function hook(
  evaluate: Evaluate,
  screenshot: Screenshot,
): Promise<Session> {
  const raw = await evaluate(POSE_HOOK)
  if (typeof raw !== 'string') {
    throw new TypeError('the pose hook returned nothing')
  }
  const parsed: unknown = JSON.parse(raw)
  return {
    info: parse(ZoneInfoSchema, parsed),
    evaluate,
    shoot: async (png: string): Promise<void> => {
      await writeFile(png, await screenshot())
    },
  }
}

/** The zone alone on its Explore page in a fresh context: 30 fps, marked by user agent and `?agent=`. */
async function openZone(
  browser: Readonly<Browser>,
  slug: string,
  camera: Readonly<Camera>,
): Promise<Session> {
  const context = await browser.newContext({
    viewport: VIEW,
    deviceScaleFactor: SCALE,
    userAgent: agentUserAgent(DESKTOP_UA),
  })
  await context.addInitScript(initScript(camera))
  const page = await context.newPage()
  await page.goto(`${BASE}/${slug}?agent=${LANE}&mute=1&fps=30&nolock=1&sw=0`, {
    waitUntil: 'domcontentloaded',
  })
  await page
    .waitForFunction(READY, undefined, {
      timeout: LOAD_TIMEOUT_MS,
      polling: POLL_MS,
    })
    .catch(async (error: unknown): Promise<never> => {
      // Say where the load stopped: the loading card's own text.
      const card: unknown = await page.evaluate(LOAD_CARD)
      throw new Error(`${slug} did not load: ${String(card)}`, { cause: error })
    })
  return await hook(
    async (script: string): Promise<unknown> => await page.evaluate(script),
    async (): Promise<Uint8Array> => await page.screenshot({ type: 'png' }),
  )
}

/** One browser for one zone (muted, mock keychain, Metal), closed when `work` ends, however it ends. */
async function withZone(
  slug: string,
  camera: Readonly<Camera>,
  work: (session: Readonly<Session>) => Promise<void>,
): Promise<void> {
  const browser = await chromium.launch({
    args: [...KEYCHAIN_ARGS, '--use-angle=metal', '--ignore-gpu-blocklist'],
  })
  try {
    await work(await openZone(browser, slug, camera))
  } finally {
    await browser.close()
  }
}

export type { Posed, Session }
export { BASE, SCALE, VIEW, aim, groundAt, pose, withZone }
