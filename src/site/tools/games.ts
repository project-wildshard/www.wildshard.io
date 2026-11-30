// The three games the site links to (J209, J212; meta WWW-REFRESH WW3): one place for every game address on every page.
//   %PLAY_URL%          the production MMO; every "Play now" button and zone link on the site
//   %EXPLORE_URL%, %STAGING_URL%   the other two, filled by assemble.ts's fillLinks
// The singleplayer shell's vercel.app address is retired (J210): no page may name it.

/** The three shared links: the prod MMO, the solo Explore app (J463), the staging MMO */
export const GAMES = Object.freeze({
  play: 'https://play.wildshard.io/',
  explore: 'https://explore.wildshard.io/',
  staging: 'https://staging.wildshard.io/',
})

/** Fills %PLAY_URL% in a page or a part */
export function fillGames(template: string): string {
  return template.replaceAll('%PLAY_URL%', GAMES.play)
}
