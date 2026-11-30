# New zone pictures (site-redo SR3)

Jake wants the new site's pictures shot in the MMO, sharper than the
old ones and from cameras anyone can reshoot. `pnpm site:shots` does
it; `pnpm site:shots:cleanroom` adds the clean room set he asked for
("use the cleanrooms they are cool").

- Each zone loads alone on explore.wildshard.io in one headless
  Chromium (muted, mock keychain, Metal), 30 fps, closed before the
  next. The camera is posed last in every frame with the lens shifted
  so the horizon stays level; every page element but the canvas is
  hidden. Frames are rendered at 3x and cut down to 2560 x 1440 WebP.
- Six of the ten grid zones are shot. Mirror Salt, Glowfen and
  Mossgate stall on explore (engine v0.1.107) at "Application modules,
  Reading build files" (`[boot] stalled`, step `admission.assets`);
  Pine Hollow never finishes loading. Their cameras carry a `blocked`
  reason; the test lets only a marked zone lack its still and fails
  once one is shot but still marked.
- The clean room games have no shared debug handle, so the tool goes
  in the way three.js's devtools do: it catches the renderer three.js
  announces and poses the camera it draws most. All nine showcase
  games are shot; their files say `cleanroom: true` so the site can
  caption them "in development".
- The 30 fps cap first starved Brasscap's second animation callback
  (one shared timestamp); every callback of an admitted frame now
  runs.
- No loops: the stills and the blocked zones took the time.
- The pictures themselves: six in-engine stills and tiles, nine clean
  room stills, all from the stored cameras, each looked at before it
  was kept.
