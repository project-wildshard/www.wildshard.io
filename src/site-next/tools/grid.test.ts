import assert from 'node:assert/strict'
import path from 'node:path'
import { test } from 'node:test'

import { readFacts } from '../../site/tools/facts.ts'
import { fillBlocks } from './blocks.ts'
import { gridHtml } from './grid.ts'
import { shardfileHtml } from './shardfile.ts'

// Meta site-redo SR7: the grid is drawn from facts.json, every zone with its label and every open plot as one, to
// scale; the shardfile excerpt shows the template's live fields. A page without either block comes back unchanged.
const FACTS = readFacts(path.join(import.meta.dirname, '../../site/facts.json'))
const ZONE_LABEL = /\{\{Map · [^}]+\}\}/gu
const PLOT_LABEL = /\{\{Grid · open plot\}\}/gu
const VIEW_BOX = /viewBox="0 0 (?<side>[\d.]+) [\d.]+"/u

test('the grid draws every zone and every open plot facts.json has', (): void => {
  const html = gridHtml(FACTS.cells, FACTS.text)
  const plots = FACTS.cells.filter((cell): boolean => cell.plot).length
  assert.equal(html.match(ZONE_LABEL)?.length, FACTS.cells.length - plots)
  assert.equal(html.match(PLOT_LABEL)?.length, plots)
  assert.equal(html.match(/<rect /gu)?.length, FACTS.cells.length)
})

test('the grid is to scale: five pitches and one gap across', (): void => {
  const html = gridHtml(FACTS.cells, FACTS.text)
  const side = Number(VIEW_BOX.exec(html)?.groups?.side)
  const pitch = Number(FACTS.text.pitch)
  const gap = pitch - Number(FACTS.text.cellSize)
  assert.equal(side, Number(FACTS.text.side) * pitch + gap)
})

test('a zone the grid has no label for stops the build', (): void => {
  const [first] = FACTS.cells
  assert.ok(first !== undefined)
  const stray = [{ ...first, slug: 'nowhere', plot: false }]
  assert.throws(
    (): string => gridHtml(stray, FACTS.text),
    /no grid label for the zone nowhere/u,
  )
})

test('the shardfile excerpt shows the template zone by name', (): void => {
  const html = shardfileHtml(FACTS.shardfile)
  assert.match(html, /<span class="k">"identity"<\/span>/u)
  assert.match(html, /"Mossgate Hollow"/u)
})

test('a page without the blocks comes back unchanged', (): void => {
  const page = '<main><p>no blocks</p></main>'
  assert.equal(fillBlocks(page, FACTS), page)
  const filled = fillBlocks('<!--gen:grid--><!--gen:shardfile-->', FACTS)
  assert.doesNotMatch(filled, /<!--gen:/u)
})
