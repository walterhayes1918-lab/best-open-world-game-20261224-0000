// Canvas rendering: painted scene, quadratic-falloff lantern light,
// wooden signpost props, hotspot markers, hero + NPC sprites with shadows.
export const W = 1280, H = 720;
const PAPER = '#FFFCF0', INK = '#100F0F';

export function loadImages(names) {
  const imgs = {};
  return Promise.all(names.map((n) => new Promise((res) => {
    const im = new Image();
    im.onload = () => { imgs[n] = im; res(); };
    im.onerror = () => res();
    im.src = `assets/${n}`;
  }))).then(() => imgs);
}

// Lantern glow: brightness = (1 - d/r)^2, feathered to zero, screen blend.
// No hard-edged disc: 28 concentric steps each alpha <= 0.02.
export function lanternGlow(ctx, x, y, r, strength = 1) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const steps = 28;
  for (let i = steps; i >= 1; i--) {
    const t = i / steps;
    const alpha = Math.pow(1 - t, 2) * 0.16 * strength;
    ctx.fillStyle = `rgba(255,176,84,${alpha.toFixed(4)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * t, r * t * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function contactShadow(ctx, x, y, w) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,15,15,0.34)';
  ctx.beginPath();
  ctx.ellipse(x, y, w * 0.42, w * 0.11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSprite(ctx, img, x, yFeet, height, flip = false) {
  if (!img) return;
  const w = height * (img.width / img.height);
  contactShadow(ctx, x, yFeet, w);
  ctx.save();
  if (flip) { ctx.translate(x, 0); ctx.scale(-1, 1); ctx.translate(-x, 0); }
  ctx.drawImage(img, x - w / 2, yFeet - height, w, height);
  ctx.restore();
}

// Wooden board on a post: the choice cost is carved into a world prop,
// never a floating UI label. Grain lines give the fill material variance.
export function drawSignpost(ctx, x, y, label, opts = {}) {
  const scale = opts.scale || 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (opts.tilt) ctx.rotate(opts.tilt);
  contactShadow(ctx, 0, 34, 90);
  // post
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(-5, -6, 10, 42);
  ctx.fillStyle = 'rgba(255,230,190,0.18)';
  ctx.fillRect(-5, -6, 3, 42);
  // board
  const bw = Math.max(118, label.length * 11.5 + 26), bh = 40;
  const grad = ctx.createLinearGradient(0, -bh, 0, 0);
  grad.addColorStop(0, opts.closed ? '#6e5a44' : '#8a6238');
  grad.addColorStop(0.5, opts.closed ? '#5f4c38' : '#7a552e');
  grad.addColorStop(1, opts.closed ? '#4e3d2c' : '#684625');
  ctx.fillStyle = grad;
  roundRect(ctx, -bw / 2, -bh - 4, bw, bh, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,14,0.85)'; ctx.lineWidth = 2.5; ctx.stroke();
  // grain
  ctx.strokeStyle = 'rgba(46,30,16,0.35)'; ctx.lineWidth = 1.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const gy = -bh + 4 + i * 9;
    ctx.moveTo(-bw / 2 + 8, gy);
    ctx.bezierCurveTo(-bw / 4, gy + 3, bw / 4, gy - 3, bw / 2 - 8, gy + 1);
    ctx.stroke();
  }
  // nails
  ctx.fillStyle = '#2c2016';
  for (const nx of [-bw / 2 + 10, bw / 2 - 10]) { ctx.beginPath(); ctx.arc(nx, -bh / 2 - 4, 2.6, 0, 7); ctx.fill(); }
  // carved text
  ctx.font = '700 19px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(30,19,10,0.9)';
  ctx.fillText(label, 0, -bh / 2 - 3);
  ctx.fillStyle = opts.closed ? '#cbb99b' : PAPER;
  ctx.fillText(label, 0, -bh / 2 - 5);
  ctx.restore();
  return { w: bw * scale, h: (bh + 40) * scale };
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Beacon hotspot: stone lantern post; lit = warm flame + glow, unlit = cold.
export function drawBeacon(ctx, x, y, lit, pulse = 0) {
  ctx.save();
  contactShadow(ctx, x, y, 64);
  ctx.fillStyle = '#4a4238'; ctx.fillRect(x - 5, y - 52, 10, 52);
  ctx.fillStyle = '#5d5346'; ctx.fillRect(x - 17, y - 92, 34, 42);
  ctx.strokeStyle = 'rgba(16,15,15,0.6)'; ctx.lineWidth = 2;
  ctx.strokeRect(x - 17, y - 92, 34, 42);
  ctx.fillStyle = '#3d362e';
  ctx.beginPath(); ctx.moveTo(x - 24, y - 92); ctx.lineTo(x, y - 112); ctx.lineTo(x + 24, y - 92); ctx.closePath(); ctx.fill();
  if (lit) {
    lanternGlow(ctx, x, y - 71, 118 + pulse * 14, 0.9);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.ellipse(x, y - 71, 9, 13 + pulse * 2, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath(); ctx.ellipse(x, y - 68, 4.5, 7, 0, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(20,26,34,0.85)';
    ctx.fillRect(x - 10, y - 84, 20, 26);
    ctx.fillStyle = `rgba(255,190,100,${0.35 + pulse * 0.3})`;
    ctx.beginPath(); ctx.arc(x, y - 71, 3, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// Quest marker: small hanging wooden tag with "!" (world prop, not UI chip).
export function drawQuestTag(ctx, x, y, done, bob = 0) {
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.strokeStyle = 'rgba(40,26,14,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, -10); ctx.stroke();
  ctx.fillStyle = done ? '#6e5a44' : '#b26a2b';
  roundRect(ctx, -13, -10, 26, 30, 5); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,14,0.85)'; ctx.stroke();
  ctx.font = '700 19px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = PAPER;
  ctx.fillText(done ? '✓' : '!', 0, 6);
  ctx.restore();
}

// Waystone: small carved stone; lit ones chain-glow along the path.
export function drawWaystone(ctx, x, y, lit) {
  ctx.save();
  contactShadow(ctx, x, y, 30);
  ctx.fillStyle = lit ? '#7a6a52' : '#57504a';
  ctx.beginPath();
  ctx.moveTo(x - 9, y); ctx.lineTo(x - 6, y - 26); ctx.quadraticCurveTo(x, y - 32, x + 6, y - 26);
  ctx.lineTo(x + 9, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(16,15,15,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
  if (lit) {
    lanternGlow(ctx, x, y - 18, 44, 0.8);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.arc(x, y - 18, 3.4, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(255,252,240,0.35)';
    ctx.beginPath(); ctx.arc(x, y - 18, 2.4, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// Dawn fill: as beacons light, dawn literally arrives in the valley —
// a warm sky gradient in screen blend lifts the shadows (fill light),
// strongest at the horizon top, feathered so no band edge shows.
export function dawnFill(ctx, strength) {
  if (strength <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, `rgba(255,214,160,${(0.44 * strength).toFixed(3)})`);
  grad.addColorStop(0.55, `rgba(255,196,140,${(0.28 * strength).toFixed(3)})`);
  grad.addColorStop(1, `rgba(255,186,128,${(0.16 * strength).toFixed(3)})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function nightVeil(ctx, alpha) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.fillStyle = `rgba(18,28,52,${alpha})`;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function particles(ctx, seed, t, kind) {
  // Deterministic drifting motes / snow / fireflies (seeded, shot-safe).
  let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const bx = rnd() * W, by = rnd() * H, sp = 6 + rnd() * 16, ph = rnd() * 7;
    const x = (bx + Math.sin(t * 0.4 + ph) * 14 + W) % W;
    const y = kind === 'snow' ? (by + t * sp) % H : by + Math.sin(t * 0.7 + ph) * 9;
    ctx.fillStyle = kind === 'snow' ? 'rgba(255,252,240,0.75)'
      : kind === 'firefly' ? `rgba(255,214,120,${0.35 + 0.4 * Math.abs(Math.sin(t + ph))})`
      : 'rgba(255,220,160,0.4)';
    ctx.beginPath(); ctx.arc(x, y, kind === 'snow' ? 2.2 : 1.8, 0, 7); ctx.fill();
  }
  ctx.restore();
}

export { PAPER, INK };
