// The scripts shoot.ts runs inside the game's page on explore.wildshard.io. They are strings: they run in the page,
// not here, against the engine's own probe (window.__wildshard, engine src/client/engine/debug/probe.ts).
import type { Camera } from './cameras.ts'

const SILENT = 0

/** Before the page's own script: the Developer gate on, the Debug picks (time, weather, no volume), native pixel
 * ratio with anti-aliasing, and the harness pins that let the probe pose the player (engine debug-settings.mjs). */
function initScript(camera: Readonly<Camera>): string {
  const settings = JSON.stringify({
    volume: SILENT,
    time: camera.time,
    weather: camera.weather,
  })
  return String.raw`(() => {
    const put = (scope, key, data) => { const name = 'wildshard.save.v2@2.' + scope;
      const doc = JSON.parse(localStorage.getItem(name) ?? '{"keys":{}}'); doc.keys ??= {};
      doc.keys[key] = { v: 1, data }; localStorage.setItem(name, JSON.stringify(doc)); };
    try {
      put('device', 'devMode', true);
      put('global', 'settings', ${settings});
      put('global', 'gfx', { dpr: 'native', aa: 'on' });
    } catch { /* storage blocked: the game's defaults */ }
    window.__wildshardHarness = { seed: 0x2545f491, capture: null, lane: 'local', sha: '', browser: 'chromium', errors: [],
      saves: { read: [], written: [] }, audioRequests: [],
      gpuBytes: () => ({ textures: 0, renderbuffers: 0, buffers: 0, total: 0 }) };
  })()`
}

/** Once the zone is up: hide everything but the canvas, calm the creatures, and pose the camera last in every frame
 * from window.__hv ({ pos, look, fov, center }); engine src/scripts/hero-shots.mjs's pose, unchanged. Returns the
 * build's version and the spawn as JSON. */
const POSE_HOOK = String.raw`(() => {
  const w = window.__wildshard.world, cam = w.game.camera;
  try { w.animals.calm = true; } catch { /* a zone without creatures */ }
  try { w.game.viewmodel.visible = false; } catch { /* no viewmodel */ }
  const build = /v\d+\.\d+\.\d+/.exec(document.body.innerText)?.[0] ?? String(window.__wildshard.version);
  const st = document.createElement('style');
  st.textContent = 'body *{visibility:hidden!important;cursor:none!important} canvas.__game{visibility:visible!important}';
  w.game.renderer.domElement.classList.add('__game'); document.head.append(st);
  window.__hv = null;
  w.game.onLate(() => {
    const v = window.__hv; if (!v) return;
    cam.position.set(v.pos[0], v.pos[1], v.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(v.look[0], v.look[1], v.look[2]);
    const c = v.center ?? 0.5, span = 2 * Math.tan((v.fov * Math.PI) / 360), a = innerWidth / innerHeight;
    const fh = 2 * Math.max(c, 1 - c), oy = c < 0.5 ? 1 - 2 * c : 0;
    cam.fov = (2 * Math.atan((fh / 2) * span) * 180) / Math.PI;
    cam.far = Math.max(cam.far, 6000);
    cam.setViewOffset(a, fh, 0, oy, a, 1);
    for (const ch of cam.children) ch.visible = false;
    cam.updateMatrixWorld(true);
  });
  const spawn = w.game.level.spawn;
  return JSON.stringify({ version: build, spawnX: spawn.x, spawnZ: spawn.z });
})()`

/** Stand the player at (px, pz) and return its feet's height: the ground there. */
function groundScript(px: number, pz: number): string {
  return `(async () => { await window.__wildshard.pose({ x: ${String(px)}, z: ${String(pz)}, yaw: 0, pitch: 0 });
    await new Promise((r) => { setTimeout(r, 1500); });
    return window.__wildshard.world.player.position.y; })()`
}

/** Point the posed camera: the hook reads window.__hv every frame. */
function aimScript(posed: unknown): string {
  return `window.__hv = ${JSON.stringify(posed)}`
}

const READY =
  "Boolean(window.__wildshard?.world?.game) && document.querySelector('.ws-load') === null"

export { POSE_HOOK, READY, aimScript, groundScript, initScript }
