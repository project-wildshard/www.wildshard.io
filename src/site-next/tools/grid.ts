// The grid, drawn to scale from facts.json in gold line on the night ground (meta site-redo SR7). Any page puts
// <!--gen:grid--> where it wants it: the Build page beside "Upload your zone", and The MMO page (SR8) may reuse it.
//   gridHtml(cells, text)   the drawing: the cells and the roads as an SVG, to scale (cellSize, pitch and road from
//                           facts.json), with each zone's short name and each open plot's label laid over it as text
//   fillGrid(html, facts)   the page with <!--gen:grid--> drawn
// The labels are copy slots: a zone's is MAP_LABEL's heading ("Map · Driftwood", in copy/build.md), an open plot's is
// "Grid · open plot", and the drawing's description is "Build · grid description". The text sits in HTML over the
// SVG, so it wraps and stays readable at 402 wide; the drawing carries its own small stylesheet so any page can use it.
import { MAP_LABEL } from '../../site/tools/zones.ts'

import type { FactCell, SiteFacts } from '../../site/tools/facts.ts'

const GEN = '<!--gen:grid-->'
const DIGITS = /,/gu
const HALF = 2
const PERCENT = 100
const ROUND = 100
/** A measure must be more than nothing */
const NONE = 0

/** The grid's measures, in metres, from facts.json's grid, and the drawing's whole width */
interface Measures {
  readonly side: number
  readonly cell: number
  readonly pitch: number
  readonly road: number
  /** The gap round each cell: the road and its verges */
  readonly gap: number
  /** The drawing's side: the cells, the gaps between them and a gap round the outside */
  readonly size: number
}

/** A fact as a number ("562.5", "1,375"), or an error naming it */
function measure(text: Readonly<Record<string, string>>, name: string): number {
  const value = Number((text[name] ?? '').replaceAll(DIGITS, ''))
  if (!Number.isFinite(value) || value <= NONE) {
    throw new Error(`site-next: the grid fact ${name} is not a number`)
  }
  return value
}

function measures(text: Readonly<Record<string, string>>): Measures {
  const side = measure(text, 'side')
  const cell = measure(text, 'cellSize')
  const pitch = measure(text, 'pitch')
  const gap = pitch - cell
  return {
    side,
    cell,
    pitch,
    road: measure(text, 'road'),
    gap,
    size: side * pitch + gap,
  }
}

/** A length rounded for the page */
function rounded(value: number): string {
  return String(Math.round(value * ROUND) / ROUND)
}

/** A length as a share of the drawing's side, for the labels laid over it */
function share(value: number, grid: Measures): string {
  return `${rounded((value / grid.size) * PERCENT)}%`
}

/** A zone's label slot, or an error when MAP_LABEL has none */
function zoneLabel(cell: FactCell): string {
  const heading = MAP_LABEL[cell.slug]
  if (heading === undefined) {
    throw new Error(
      `site-next: no grid label for the zone ${cell.slug} (MAP_LABEL in src/site/tools/zones.ts)`,
    )
  }
  return heading
}

/** The drawing's own styles, scoped to .gridmap: gold line on the night ground, the type from style.css */
const STYLE =
  '<style>' +
  '.gridmap{position:relative;container-type:inline-size;background:var(--night-deep)}' +
  '.gridmap svg{display:block;width:100%;height:auto}' +
  '.gridmap .rd{fill:none;stroke:var(--gold);stroke-opacity:.42}' +
  '.gridmap rect.z{fill:rgba(210,169,78,.16);stroke:var(--gold);stroke-width:1.5px}' +
  '.gridmap rect.o{fill:none;stroke:var(--gold);stroke-opacity:.6;stroke-width:1px;stroke-dasharray:4 4}' +
  '.gridmap .t{position:absolute;display:flex;align-items:center;justify-content:center;padding:1cqw;' +
  'text-align:center;line-height:1.08}' +
  '.gridmap .t.z{font-family:var(--display);font-size:3.2cqw;color:var(--tan);text-shadow:0 1px 6px rgba(0,0,0,.6)}' +
  '.gridmap .t.o{font-family:var(--mono);font-size:2.1cqw;color:var(--mute);opacity:.85}' +
  '</style>'

/** The roads: one down the middle of every gap and round the outside, so every cell has a road on all four sides */
function roadPath(grid: Measures): string {
  const end = rounded(grid.size)
  const west = Array.from(
    { length: grid.side },
    (_cell: unknown, column: number): number =>
      grid.gap / HALF + column * grid.pitch,
  )
  const lines = [...west, grid.size - grid.gap / HALF].map(
    (line: number): string =>
      `M${rounded(line)} 0V${end}M0 ${rounded(line)}H${end}`,
  )
  return `<path class="rd" d="${lines.join('')}" stroke-width="${rounded(grid.road)}"/>`
}

/** One cell's top-left corner in the drawing: west to east, north at the top */
function corner(cell: FactCell, grid: Measures): [number, number] {
  // The middle cell is (0, 0): the grid's side is odd
  const mid = Math.floor(grid.side / HALF)
  return [
    grid.gap + (cell.x + mid) * grid.pitch,
    grid.gap + (mid - cell.z) * grid.pitch,
  ]
}

/** One cell's outline in the SVG */
function cellRect(cell: FactCell, grid: Measures): string {
  const [left, top] = corner(cell, grid)
  const size = rounded(grid.cell)
  return `<rect class="${cell.plot ? 'o' : 'z'}" x="${rounded(left)}" y="${rounded(top)}" width="${size}" height="${size}" vector-effect="non-scaling-stroke"/>`
}

/** One cell's label, laid over the SVG in the same place */
function cellLabel(cell: FactCell, grid: Measures): string {
  const [left, top] = corner(cell, grid)
  const size = share(grid.cell, grid)
  const slot = cell.plot ? 'Grid · open plot' : zoneLabel(cell)
  return `<span class="t ${cell.plot ? 'o' : 'z'}" style="left:${share(left, grid)};top:${share(top, grid)};width:${size};height:${size}">{{${slot}}}</span>`
}

/** The grid as a drawing to scale: the roads, the cells and their labels */
function gridHtml(
  cells: readonly FactCell[],
  text: Readonly<Record<string, string>>,
): string {
  const grid = measures(text)
  const rects = cells.map((cell: FactCell): string => cellRect(cell, grid))
  const labels = cells.map((cell: FactCell): string => cellLabel(cell, grid))
  const side = rounded(grid.size)
  return (
    `<div class="gridmap" role="img" aria-label="{{@Build · grid description}}">${STYLE}` +
    `<svg viewBox="0 0 ${side} ${side}" aria-hidden="true">${roadPath(grid)}${rects.join('')}</svg>` +
    `<div aria-hidden="true">${labels.join('')}</div></div>`
  )
}

/** The page with <!--gen:grid--> drawn, or the page as it was when it has none */
function fillGrid(html: string, facts: SiteFacts): string {
  return html.includes(GEN)
    ? html.replaceAll(GEN, gridHtml(facts.cells, facts.text))
    : html
}

export { fillGrid, gridHtml }
