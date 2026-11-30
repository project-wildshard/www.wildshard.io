// The names of the grid's cells, from facts.json's grid, so a page never has its own idea of who sits where.
// Home's waitlist radios went with the waitlist (meta OPEN-UPLOADS OU5, J540): a new zone takes the nearest open plot.
// api-server's src/server/routes/waitlist-grid.json is still a copy of `cells`, and CI compares the two.
//   cellName(c)                  'C3' from (0, 0): columns A–E run west to east, rows 1–5 north to south
//   takenCells(cells)            the names the zones hold, in reading order
import type { FactCell } from './facts.ts'

const COLUMNS = 'ABCDE'
const MID = (COLUMNS.length - 1) / 2

type Place = Pick<FactCell, 'x' | 'z'>

const column = (c: Place): number => c.x + MID
const row = (c: Place): number => MID - c.z

export function cellName(c: Place): string {
  const letter = COLUMNS[column(c)]
  if (letter === undefined || row(c) < 0 || row(c) >= COLUMNS.length) {
    throw new Error(`site: grid cell (${c.x}, ${c.z}) is off the 5 × 5`)
  }
  return `${letter}${row(c) + 1}`
}

function readingOrder(cells: readonly FactCell[]): readonly FactCell[] {
  return cells.toSorted((a, b) => row(a) - row(b) || column(a) - column(b))
}

export function takenCells(cells: readonly FactCell[]): readonly string[] {
  return readingOrder(cells)
    .filter(c => !c.plot)
    .map(c => cellName(c))
}
