// Home's two zone blocks (meta site-redo SR5), drawn for each of the ten zones so the template holds one line each:
//   <!--gen:zone-picker-->   the hero's ten thumbnails; each carries its zone's still, name, sentence and play link, and
//                            the page's script swaps the hero to it (a plain link to the zone's card without script)
//   <!--gen:zone-cards-->    the wall of ten: each zone's still, its name and its sentence, always shown
// A zone's words are copy/shared.md's "<Name> · name" and "<Name> · still description", where <Name> is facts.json's
// name for the slug; its pictures are still/<slug> and tile/<slug>; its sentence is prompts.json's.

/** The ten zones in the order home shows them, by the slug the API serves */
const ZONES: readonly string[] = [
  'nalati-grasslands',
  'nine-dragon-stack',
  'far-reach',
  'driftwood-isle',
  'pine-hollow',
  'sunscar-dunes',
  'brasscap-mesa',
  'mirror-salt',
  'glowfen',
  'mossgate',
]

/** The template zone: its card sends you to build, the other nine to play */
const TEMPLATE_ZONE = 'mossgate'

/** A zone's name in facts.json, which is also the start of its copy headings */
function zoneName(
  names: Readonly<Record<string, string>>,
  slug: string,
): string {
  const name = names[slug]
  if (name === undefined) {
    throw new Error(`site-next: facts.json has no name for the zone ${slug}`)
  }
  return name
}

/** One thumbnail in the hero's picker */
function thumb(slug: string, name: string, picked: boolean): string {
  const current = picked ? ' aria-current="true"' : ''
  return (
    `<a class="pk" href="#zone-${slug}" data-zone="${slug}" data-still="%pic:still/${slug}%" ` +
    `data-alt="{{@${name} · still description}}" data-name="{{@${name} · name}}" data-prompt="%prompt:${slug}%" data-kind="%promptkind:${slug}%" ` +
    `data-play="%PLAY_URL%slug/${slug}" data-note="%cleanroom:still/${slug}%"${current}>` +
    `<img src="%pic:tile/${slug}%" alt="" width="108" height="68" decoding="async"><span>{{${name} · name}}</span></a>`
  )
}

/** One card in the wall of ten */
function card(slug: string, name: string): string {
  const href = slug === TEMPLATE_ZONE ? '/build/' : `%PLAY_URL%slug/${slug}`
  return (
    `<div class="card" id="zone-${slug}"><img src="%pic:still/${slug}%" alt="{{@${name} · still description}}" ` +
    `loading="lazy" decoding="async"><a class="go" href="${href}"><span class="cn disp">{{${name} · name}}</span>` +
    `<span class="cs">%prompt:${slug}%</span></a>%picnote:still/${slug}%</div>`
  )
}

/** The page with home's zone blocks drawn */
function fillZones(
  html: string,
  names: Readonly<Record<string, string>>,
): string {
  const [first] = ZONES
  const thumbs = ZONES.map((slug: string): string =>
    thumb(slug, zoneName(names, slug), slug === first),
  )
  const cards = ZONES.map((slug: string): string =>
    card(slug, zoneName(names, slug)),
  )
  return html
    .replace('<!--gen:zone-picker-->', thumbs.join('\n'))
    .replace('<!--gen:zone-cards-->', cards.join('\n'))
}

export { ZONES, fillZones }
