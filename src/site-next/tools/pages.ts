// The new site's pages and shared parts (meta site-redo SR4). A page lane adds its template here and the build picks it
// up; every page pulls the shared parts in with <!--part:name-->, so no page carries its own copy of the bar or footer.
//   PAGES   every page template, as a path under src/site-next/
//   PARTS   the shared parts, each parts/<name>.html: head (meta, fonts, the stylesheet), bar, close (the closing band), foot
//   ZONES   the ten zones, by the slug the API serves, in the order home shows them

/** Every page of the new site, as a path under src/site-next/ */
const PAGES: readonly string[] = ['index.html']

/** The shared parts, by name: parts/<name>.html, pulled into a page with <!--part:name--> */
const PARTS: readonly string[] = ['head', 'bar', 'close', 'foot']

/** The ten zones in the order home shows them, by the slug the API serves; facts.json names each one */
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

export { PAGES, PARTS, ZONES }
