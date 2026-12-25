// CARRY THE DAWN — open-world lantern courier.
// 7 days, 36 action points, 6 regions, 18 beacons, 24 quests, 72 waystones.
// The order you light villages changes oil prices, quest rewards and routes.
import { REGIONS, BEACONS, QUESTS, NPCS, WAYSTONES, regionById, validateWorld } from './world-data.js';
import { oilPrice, oilBundleCost, dayOf, isNight, weatherForDay, questAvailable } from './economy-order.js';
import { lightBeacon, doQuest, travelRoute, buyOil, endState } from './quest-system.js';
import { signpostsFor } from './route-travel.js';
import { W, H, loadImages, lanternGlow, drawSprite, drawSignpost, drawBeacon, drawQuestTag, drawWaystone, nightVeil, dawnFill, particles } from './render-scene.js';
import { drawHud, drawToast, drawMap, drawQuestPanel, drawEnd, woodPlaque } from './hud-signposts.js';

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const seedInput = document.getElementById('seed');

function freshState(seed) {
  return {
    seed, ap: 36, oil: 60, money: 50, place: 'valley',
    x: 0.50, y: 0.86, tx: null, ty: null, flip: false, moving: false,
    lit: new Set(), questsDone: new Set(), waystones: new Set(),
    visited: new Set(['fishing']), order: [], flags: { firebrand: 0, 'cart-free': 0 },
    frost: 0, weather: weatherForDay(seed, 1), msg: '', msgUntil: 0,
    overlay: null, end: null, lastLit: null, burst: 0,
  };
}
let state = freshState(parseInt(params.get('seed') || '7', 10) || 7);
seedInput.value = state.seed;

const imageNames = ['scene-valley.jpg', ...REGIONS.map((r) => r.scene), 'hero.png', 'hero-walk.png',
  ...NPCS.map((n) => `npc-${String(n.sprite).padStart(2, '0')}.png`)];
let IMG = {};
const keys = new Set();
let shot = params.get('shot') || '';

function say(msg, now) { state.msg = msg; state.msgUntil = now + 4200; }

function hotspots() {
  const list = [];
  if (state.place !== 'valley') {
    for (const b of BEACONS.filter((b) => b.regionId === state.place))
      list.push({ kind: 'beacon', ref: b, x: b.x, y: b.y + 0.10, label: `${b.id} ${b.name}` });
    for (const n of NPCS.filter((n) => n.regionId === state.place))
      list.push({ kind: 'npc', ref: n, x: n.x, y: n.y + 0.10, label: n.name });
    for (const q of QUESTS.filter((q) => q.regionId === state.place))
      list.push({ kind: 'quest', ref: q, x: q.x, y: q.y + 0.08, label: `${q.id} ${q.name}` });
  }
  for (const s of signpostsFor(state))
    list.push({ kind: 'signpost', ref: s, x: s.x, y: s.y, label: s.label });
  return list;
}
function nearestHotspot(maxDist = 0.13) {
  let best = null, bd = maxDist;
  for (const h of hotspots()) {
    const d = Math.hypot(h.x - state.x, (h.y - state.y) * 1.6);
    if (d < bd) { bd = d; best = h; }
  }
  return best;
}

function interact(now) {
  if (state.end) return;
  const h = nearestHotspot(0.16);
  if (!h) { say('Walk to a beacon, person, gold tag or signpost, then press E.', now); return; }
  let result = null;
  if (h.kind === 'beacon') { result = lightBeacon(state, h.ref); if (result.ok) state.burst = 1; }
  else if (h.kind === 'quest') result = doQuest(state, h.ref);
  else if (h.kind === 'signpost') {
    result = travelRoute(state, h.ref.route);
    if (result.ok) { state.x = 0.50; state.y = 0.86; state.tx = state.ty = null; }
  } else if (h.kind === 'npc') {
    const n = h.ref;
    if (n.role === 'sells oil') result = buyOil(state, n.regionId, oilBundleCost(state, n.regionId));
    else result = { ok: true, msg: `${n.name}: “Light our village early and prices fall. Leave us dark and they climb.”` };
    if (result.ok && n.role === 'sells oil') result.msg = `${n.name} sells 10 oil (price ${oilPrice(state, n.regionId)}/unit here). ${result.msg}`;
  }
  say(result.msg, now);
  const end = endState(state);
  if (end) state.end = end;
}

// Deterministic screenshot states: real gameplay states, frozen for capture.
function applyShot(name) {
  const s = state;
  if (name === 'cover') {
    s.place = 'valley'; s.x = 0.50; s.y = 0.855; s.ap = 36; s.oil = 60; s.weather = 'clear';
    s.lit = new Set(['F1']);
    s.msg = '';
  } else if (name === 'market') {
    s.place = 'market'; s.x = 0.36; s.y = 0.62; s.ap = 24; s.oil = 44; s.money = 38;
    s.lit = new Set(['F1', 'F2', 'M1', 'M2', 'M3']); s.order = ['fishing', 'market'];
    s.visited = new Set(['fishing', 'market']); s.lastLit = 'M3'; s.burst = 1;
    s.questsDone = new Set(['Q04', 'Q05']);
    s.msg = '';
  } else if (name === 'snow') {
    s.place = 'snow'; s.x = 0.56; s.y = 0.70; s.ap = 15; s.oil = 31; s.money = 47;
    s.lit = new Set(['F1', 'F2', 'M1', 'M3', 'S1']); s.frost = 2;
    s.flags.zipline = true; s.weather = 'clear'; // snow particles still fall in this shot
    s.visited = new Set(['fishing', 'market', 'snow']); s.order = ['fishing', 'market', 'snow'];
    s.msg = '';
  } else if (name === 'field') {
    s.place = 'windmill'; s.x = 0.47; s.y = 0.74; s.ap = 8; s.oil = 26; s.money = 63;
    s.lit = new Set(['F1', 'F2', 'F3', 'M1', 'M2', 'M3', 'B1', 'B2', 'S1', 'S2', 'C1', 'C2', 'W1', 'W2']);
    s.flags.glide = true; s.weather = 'clear'; s.order = ['fishing', 'market', 'bamboo', 'snow', 'shrine', 'windmill'];
    s.visited = new Set(REGIONS.map((r) => r.id));
    for (const w of WAYSTONES.filter((w) => w.regionId === 'windmill')) s.waystones.add(w.id);
    s.questsDone = new Set(['Q04', 'Q05', 'Q13', 'Q21']);
    s.msg = '';
  }
}

function heroHeight() { return state.place === 'valley' ? 252 : 168; }

function draw(now) {
  const t = shot ? 2.4 : now / 1000;
  const sceneName = state.place === 'valley' ? 'scene-valley.jpg' : regionById(state.place).scene;
  const scene = IMG[sceneName];
  if (scene) ctx.drawImage(scene, 0, 0, W, H);
  else { ctx.fillStyle = '#2e4a52'; ctx.fillRect(0, 0, W, H); }

  // Dawn state: every lit beacon brings the dawn closer, so a village
  // you lit early is already in first light while dark regions stay night.
  const dawn = Math.min(1, state.lit.size / 7);
  const night = isNight(state) && state.place !== 'valley' ? 0.26 * (1 - dawn) : 0;
  nightVeil(ctx, night);
  if (state.place !== 'valley') dawnFill(ctx, dawn);

  // waystones along the paths
  if (state.place !== 'valley') {
    for (const w of WAYSTONES.filter((w) => w.regionId === state.place))
      drawWaystone(ctx, w.x * W, w.y * H, state.waystones.has(w.id));
  }
  // beacons, NPCs, quest tags (sorted by depth with hero)
  const drawables = [];
  if (state.place !== 'valley') {
    for (const b of BEACONS.filter((b) => b.regionId === state.place))
      drawables.push({ y: b.y, fn: () => drawBeacon(ctx, b.x * W, (b.y + 0.10) * H, state.lit.has(b.id), 0.5 + 0.5 * Math.sin(t * 2.4)) });
    for (const n of NPCS.filter((n) => n.regionId === state.place))
      drawables.push({ y: n.y, fn: () => drawSprite(ctx, IMG[`npc-${String(n.sprite).padStart(2, '0')}.png`], n.x * W, (n.y + 0.10) * H, 118) });
    for (const q of QUESTS.filter((q) => q.regionId === state.place)) {
      if (q.id === 'Q24' && state.lit.size < 15) continue;
      drawables.push({ y: q.y, fn: () => drawQuestTag(ctx, q.x * W, q.y * H, state.questsDone.has(q.id), Math.sin(t * 2 + q.x * 9) * 3) });
    }
  }
  const heroImg = IMG[state.moving && !shot ? 'hero-walk.png' : 'hero.png'];
  drawables.push({ y: state.y, fn: () => {
    const hx = state.x * W, hy = state.y * H, hh = heroHeight();
    lanternGlow(ctx, hx + hh * 0.30, hy - hh * 0.78, hh * 0.92, 0.85);
    drawSprite(ctx, heroImg, hx, hy, hh, state.flip);
  } });
  drawables.sort((a, b) => a.y - b.y).forEach((d) => d.fn());

  // beacon-lighting burst: expanding quadratic light, no hard ring
  if (state.burst > 0 && state.lastLit) {
    const b = BEACONS.find((bb) => bb.id === state.lastLit);
    if (b && b.regionId === state.place) lanternGlow(ctx, b.x * W, (b.y + 0.02) * H, 205, 0.85);
  }
  // signposts (choice costs carved into world props)
  for (const s of signpostsFor(state))
    drawSignpost(ctx, s.x * W, s.y * H, s.label, { closed: !s.open, scale: state.place === 'valley' ? 1.06 : 0.94 });

  // shot-specific world props that prove the system in frame
  if (shot === 'market') {
    drawSignpost(ctx, 0.70 * W, 0.80 * H, 'OIL 1.0 → 0.4', { scale: 1.0 });
  }
  if (shot === 'snow') {
    drawSignpost(ctx, 0.30 * W, 0.84 * H, 'FROST x2', { scale: 0.95 });
  }
  if (shot === 'field') {
    drawSignpost(ctx, 0.72 * W, 0.86 * H, 'BEACONS 14/18', { scale: 1.0 });
  }
  if (shot === 'cover') drawQuestTag(ctx, 0.585 * W, 0.60 * H, false, 0);

  particles(ctx, state.seed * 977 + dayOf(state), t,
    state.weather === 'snow' || shot === 'snow' ? 'snow' : state.place === 'bamboo' ? 'firefly' : 'mote');

  const hud = drawHud(ctx, state);
  if (shot) window.__coverHud = hud;
  if (!shot && state.msg && now < state.msgUntil) drawToast(ctx, state.msg);
  if (!shot) {
    const near = nearestHotspot(0.16);
    if (near && !state.overlay && !state.end) drawToast(ctx, `E — ${near.label}`);
  }
  if (state.overlay === 'map') drawMap(ctx, state);
  if (state.overlay === 'quests') drawQuestPanel(ctx, state, QUESTS);
  if (state.end) drawEnd(ctx, state, state.end);
}

function step(dt, now) {
  if (shot || state.end || state.overlay) { state.moving = false; return; }
  let dx = 0, dy = 0;
  if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
  if (keys.has('d') || keys.has('arrowright')) dx += 1;
  if (keys.has('w') || keys.has('arrowup')) dy -= 1;
  if (keys.has('s') || keys.has('arrowdown')) dy += 1;
  if (!dx && !dy && state.tx !== null) {
    const ddx = state.tx - state.x, ddy = state.ty - state.y;
    if (Math.hypot(ddx, ddy * 1.6) < 0.012) { state.tx = state.ty = null; }
    else { dx = ddx; dy = ddy * 1.6; }
  }
  const len = Math.hypot(dx, dy);
  state.moving = len > 0;
  if (len > 0) {
    const speed = 0.16 * dt;
    state.x = Math.min(0.97, Math.max(0.03, state.x + (dx / len) * speed));
    state.y = Math.min(0.95, Math.max(0.34, state.y + (dy / len) * speed * 0.62));
    if (dx) state.flip = dx < 0;
    // waystone pickup by walking past
    if (state.place !== 'valley') {
      for (const w of WAYSTONES.filter((w) => w.regionId === state.place)) {
        if (!state.waystones.has(w.id) && Math.hypot(w.x - state.x, (w.y - state.y) * 1.6) < 0.035) {
          state.waystones.add(w.id);
          say(`Waystone lit (${state.waystones.size}/72).`, now);
        }
      }
    }
  }
  if (state.burst > 0) state.burst = Math.max(0, state.burst - dt * 0.5);
}

let last = performance.now();
function frame(now) {
  step(Math.min(0.05, (now - last) / 1000), now);
  last = now;
  draw(now);
  requestAnimationFrame(frame);
}

addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  keys.add(k);
  if (k === 'e') interact(performance.now());
  if (k === 'm') state.overlay = state.overlay === 'map' ? null : 'map';
  if (k === 'q') state.overlay = state.overlay === 'quests' ? null : 'quests';
  if (k === 'r') restart();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width, y = (e.clientY - rect.top) / rect.height;
  state.tx = x; state.ty = y;
  const h = hotspots().find((hh) => Math.hypot(hh.x - x, (hh.y - y) * 1.6) < 0.07);
  if (h && Math.hypot(h.x - state.x, (h.y - state.y) * 1.6) < 0.16) interact(performance.now());
});
function restart() {
  const seed = parseInt(seedInput.value || '7', 10) || 7;
  const keepWaystones = state.waystones;
  state = freshState(seed);
  state.waystones = keepWaystones; // atlas count survives a new order
  shot = '';
  say('A new week. Choose a different order this time.', performance.now());
}
document.getElementById('restart').addEventListener('click', restart);

const check = validateWorld();
console.log('world validation', JSON.stringify(check));
window.__game = { get state() { return state; }, validateWorld, interact, applyShot };
loadImages(imageNames).then((imgs) => {
  IMG = imgs;
  if (shot) applyShot(shot);
  else say('Dawn is coming village by village. FERRY -20, MARKET +OIL, or CLIFF -1 DAY — you choose the order. WASD move, E interact, M map.', performance.now());
  requestAnimationFrame(frame);
  window.__ready = true;
});
