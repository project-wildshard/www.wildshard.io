// Turns a raw frame (a PNG at 3 × 1280 × 720) into the site's WebP still and tile, with ImageMagick.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { stat } from 'node:fs/promises'

const WIDE = { width: 2560, height: 1440 } as const
const TILE = 512
const WIDE_MAX_BYTES = 450_000
const QUALITY = { start: 86, step: 4, floor: 50, tile: 82 } as const
const LEFT_EDGE = 0
const EXIT_OK = 0
const HALF = 2
const WEBP = ['-define', 'webp:method=6'] as const

async function magick(args: readonly string[]): Promise<void> {
  const child = spawn('magick', args, { stdio: 'inherit' })
  const exit: unknown[] = await once(child, 'exit')
  const [code] = exit
  if (code !== EXIT_OK) {
    throw new Error(`magick ${args.join(' ')} exited ${String(code)}`)
  }
}

async function bytes(file: string): Promise<number> {
  const info = await stat(file)
  return info.size
}

/** The still at the best WebP quality that fits WIDE_MAX_BYTES; returns that quality. */
async function encodeWide(
  png: string,
  out: string,
  quality: number = QUALITY.start,
): Promise<number> {
  const size = `${String(WIDE.width)}x${String(WIDE.height)}!`
  await magick([
    png,
    '-filter',
    'Lanczos',
    '-resize',
    size,
    '-quality',
    String(quality),
    ...WEBP,
    out,
  ])
  if ((await bytes(out)) <= WIDE_MAX_BYTES || quality <= QUALITY.floor) {
    return quality
  }
  return await encodeWide(png, out, quality - QUALITY.step)
}

/** The tile: the frame's full-height square centred at tileX of its width, scaled to TILE. */
async function encodeTile(
  png: string,
  out: string,
  frame: Readonly<{ width: number; height: number; tileX: number }>,
): Promise<void> {
  const side = frame.height
  const left = Math.round(
    Math.min(
      Math.max(frame.tileX * frame.width - side / HALF, LEFT_EDGE),
      frame.width - side,
    ),
  )
  const crop = `${String(side)}x${String(side)}+${String(left)}+${String(LEFT_EDGE)}`
  const size = `${String(TILE)}x${String(TILE)}`
  await magick([
    png,
    '-crop',
    crop,
    '+repage',
    '-filter',
    'Lanczos',
    '-resize',
    size,
    '-quality',
    String(QUALITY.tile),
    ...WEBP,
    out,
  ])
}

/** A small JPEG of a scouting frame, for reading. */
async function encodeScout(
  png: string,
  out: string,
  width: number,
): Promise<void> {
  await magick([png, '-resize', `${String(width)}x`, out])
}

export { HALF, TILE, WIDE, bytes, encodeScout, encodeTile, encodeWide }
