// The scripts cleanroom.ts runs inside a clean room game on showcase.wildshard.io. Each game is its own three.js build
// with no shared debug handle, so the camera is reached the way three.js's own devtools reach it: three.js announces
// every WebGLRenderer it makes to window.__THREE_DEVTOOLS__ ('observe'), and the hook wraps that renderer's render().
// The main camera is the perspective camera drawn most often by top-level render calls on the biggest canvas (a
// minimap draws on a small canvas, a mirror's virtual camera renders nested inside the main render, a cube camera is
// square at 90 degrees); just before each of its renders it is posed, at the canvas's aspect, from window.__hv as page.ts poses the MMO's, lens shift included. Frames are capped at 30 a second.

/** Before the game's script: the 30 fps cap, the devtools hook and the pose. */
const CLEANROOM_INIT = String.raw`(() => {
  const raf = window.requestAnimationFrame.bind(window);
  let last = 0;
  // Every callback of an admitted frame runs (a game may chain several), the frames between are skipped.
  window.requestAnimationFrame = (cb) => raf(function tick(t) { if (t !== last && t - last < 32) { raf(tick); return; } last = t; cb(t); });
  window.__hv = null;
  window.__cr = { renderers: 0, main: null, seen: new Map(), biggest: 0 };
  const pose = (cam, v, a) => {
    cam.position.set(v.pos[0], v.pos[1], v.pos[2]); cam.up.set(0, 1, 0); cam.lookAt(v.look[0], v.look[1], v.look[2]);
    const c = v.center ?? 0.5, span = 2 * Math.tan((v.fov * Math.PI) / 360);
    const fh = 2 * Math.max(c, 1 - c), oy = c < 0.5 ? 1 - 2 * c : 0;
    cam.fov = (2 * Math.atan((fh / 2) * span) * 180) / Math.PI;
    cam.far = Math.max(cam.far, 4000);
    cam.aspect = a;
    cam.setViewOffset(a, fh, 0, oy, a, 1);
    cam.updateMatrixWorld(true);
  };
  const wrap = (renderer) => {
    window.__cr.renderers += 1;
    const render = renderer.render.bind(renderer);
    let depth = 0;
    renderer.render = (scene, camera) => {
      const cr = window.__cr, el = renderer.domElement, area = el.width * el.height;
      if (area > cr.biggest) { cr.biggest = area; cr.canvas = el; cr.main = null; cr.seen.clear(); }
      if (depth === 0 && el === cr.canvas && camera && camera.isPerspectiveCamera && !(camera.fov === 90 && camera.aspect === 1)) {
        cr.seen.set(camera, (cr.seen.get(camera) ?? 0) + 1);
        if (cr.main === null || cr.seen.get(camera) > (cr.seen.get(cr.main) ?? 0) + 30) cr.main = camera;
        if (camera === cr.main && window.__hv) pose(camera, window.__hv, el.width / el.height);
      }
      depth += 1;
      try { return render(scene, camera); } finally { depth -= 1; }
    };
  };
  const hub = new EventTarget();
  // A WebGLRenderer, or a WebGPURenderer on either backend: anything announced with a render() and a canvas.
  hub.addEventListener('observe', (e) => { const r = e.detail; if (r && typeof r.render === 'function' && r.domElement) wrap(r); });
  window.__THREE_DEVTOOLS__ = hub;
})()`

/** Once the game is up: hide everything but its canvas. Returns where the game's own camera is and looks, as JSON. */
const CLEANROOM_HOOK = String.raw`(() => {
  const cr = window.__cr, cam = cr.main;
  const area = (c) => c.width * c.height;
  cr.canvas ??= [...document.querySelectorAll('canvas')].sort((a, b) => area(b) - area(a))[0];
  if (!cam || !cr.canvas) return null;
  cr.canvas.classList.add('__game');
  const st = document.createElement('style');
  st.textContent = 'body *{visibility:hidden!important;cursor:none!important} canvas.__game{visibility:visible!important}';
  document.head.append(st);
  const e = cam.matrixWorld.elements;
  return JSON.stringify({ pos: [e[12], e[13], e[14]], dir: [-e[8], -e[9], -e[10]], fov: cam.fov });
})()`

const CLEANROOM_READY = 'Boolean(window.__cr && window.__cr.main)'

export { CLEANROOM_HOOK, CLEANROOM_INIT, CLEANROOM_READY }
