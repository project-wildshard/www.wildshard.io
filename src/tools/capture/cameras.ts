// The zone cameras (cameras.json) and the shots manifest (shots.json), read by shoot.ts and shots.test.ts.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import {
  array,
  literal,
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

import type { InferOutput } from 'valibot'

const PointTuple = tuple([number(), number(), number()])
const PointSchema = pipe(PointTuple, readonly())

/** One zone's fixed camera; see the $doc at the top of cameras.json. */
const CameraFields = object({
  pos: optional(PointSchema),
  posGround: optional(PointSchema),
  look: optional(PointSchema),
  lookGround: optional(PointSchema),
  fov: number(),
  center: number(),
  time: string(),
  weather: string(),
  tileX: number(),
  settle: optional(number()),
  note: string(),
  blocked: optional(string()),
})
const CameraSchema = pipe(CameraFields, readonly())

const CamerasSchema = object({
  $doc: string(),
  zones: record(string(), CameraSchema),
})

const PictureFields = object({
  file: string(),
  width: number(),
  height: number(),
  bytes: number(),
})
const PictureSchema = pipe(PictureFields, readonly())

const PosedFields = object({
  pos: PointSchema,
  look: PointSchema,
  fov: number(),
  center: number(),
  time: string(),
  weather: string(),
})

const ShotFields = object({
  zone: string(),
  wide: PictureSchema,
  tile: PictureSchema,
  camera: pipe(PosedFields, readonly()),
  // Always a frame of the zone in the MMO engine, never a clean room game or concept art (meta J520, J535).
  capture: literal('in-engine'),
  cleanroom: literal(false),
  shotOn: string(),
  engine: string(),
  shotAt: string(),
})
const ShotSchema = pipe(ShotFields, readonly())

// A still from a zone's clean room game (its own three.js game on showcase.wildshard.io, not the MMO): the site
// captions it "in development" and never shows it as a capture of the zone in the MMO (meta J535 (4)).
const CleanroomFields = object({
  game: string(),
  zone: string(),
  wide: PictureSchema,
  camera: pipe(PosedFields, readonly()),
  capture: literal('clean-room'),
  cleanroom: literal(true),
  shotOn: string(),
  pin: string(),
  shotAt: string(),
})
const CleanroomSchema = pipe(CleanroomFields, readonly())

const ShotsSchema = pipe(array(ShotSchema), readonly())
const CleanroomsSchema = pipe(array(CleanroomSchema), readonly())
const ManifestSchema = object({
  $doc: string(),
  shots: ShotsSchema,
  cleanrooms: optional(CleanroomsSchema, []),
})

type Point = InferOutput<typeof PointSchema>
type Camera = InferOutput<typeof CameraSchema>
type Shot = InferOutput<typeof ShotSchema>
type CleanroomShot = InferOutput<typeof CleanroomSchema>
type Manifest = InferOutput<typeof ManifestSchema>

const CAMERAS_FILE = fileURLToPath(new URL('cameras.json', import.meta.url))
const SHOTS_DIR = fileURLToPath(
  new URL('../../site-next/public/media/shots/', import.meta.url),
)
const SHOTS_FILE = `${SHOTS_DIR}shots.json`
const INDENT = 2
const SHOTS_DOC =
  'Written by pnpm site:shots (src/tools/capture/shoot.ts): shots: one in-engine still and tile per zone on the grid, shot in the MMO on explore.wildshard.io (cleanroom: false). cleanrooms: one still per clean room game on showcase.wildshard.io (cleanroom: true), which the site captions as in development and never shows as the MMO. The cameras are in src/tools/capture/cameras.json and cleanroom-cameras.json.'

/** The two files a zone's shoot writes. */
function shotNames(slug: string): { wide: string; tile: string } {
  return { wide: `${slug}-wide.webp`, tile: `${slug}-tile.webp` }
}

/** The cameras by key: a zone slug, or `<slug>#<tag>` for a candidate camera in a scratch file. */
async function readCameras(
  file: string = CAMERAS_FILE,
): Promise<Map<string, Camera>> {
  const raw: unknown = JSON.parse(await readFile(file, 'utf8'))
  return new Map(Object.entries(parse(CamerasSchema, raw).zones))
}

async function readManifest(): Promise<Manifest> {
  const text = await readFile(SHOTS_FILE, 'utf8').catch((): string =>
    JSON.stringify({ $doc: SHOTS_DOC, shots: [], cleanrooms: [] }),
  )
  const raw: unknown = JSON.parse(text)
  return parse(ManifestSchema, raw)
}

async function writeManifest(manifest: Readonly<Manifest>): Promise<void> {
  const text = JSON.stringify(
    { ...manifest, $doc: SHOTS_DOC },
    undefined,
    INDENT,
  )
  await writeFile(SHOTS_FILE, `${text}\n`)
}

export type { Camera, CleanroomShot, Manifest, Point, Shot }
export {
  CAMERAS_FILE,
  SHOTS_DIR,
  SHOTS_DOC,
  SHOTS_FILE,
  readCameras,
  readManifest,
  writeManifest,
  shotNames,
}
