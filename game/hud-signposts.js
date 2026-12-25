// HUD as carved wooden plaques (same material family as the signposts),
// map overlay with the 6 regions + routes, quest ledger, end screen.
import { W, H, roundRect, PAPER } from './render-scene.js';
import { REGIONS, ROUTES, regionById } from './world-data.js';
import { dayOf, litInRegion, oilPrice } from './economy-order.js';

export function woodPlaque(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,15,15,0.35)';
  roundRect(ctx, x + 3, y + 4, w, h, 8); ctx.fill();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#7a552e'); g.addColorStop(0.5, '#684625'); g.addColorStop(1, '#553a1f');
  ctx.fillStyle = g;
  roundRect(ctx, x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(40,26,14,0.9)'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(46,30,16,0.32)'; ctx.lineWidth = 1.3;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    const gy = y + (h / 4) * i;
    ctx.moveTo(x + 8, gy); ctx.bezierCurveTo(x + w / 3, gy + 3, x + w * 2 / 3, gy - 3, x + w - 8, gy + 1);
    ctx.stroke();
  }
  ctx.restore();
}

// Small top-left plaque: DAY / OIL / beacons. Returns its pixel area so the
// cover panel budget can be measured, not guessed.
export function drawHud(ctx, state, opts = {}) {
  const w = 196, h = 66, x = 16, y = 14;
  woodPlaque(ctx, x, y, w, h);
  ctx.save();
  ctx.font = '700 19px Georgia, serif'; ctx.textBaseline = 'middle';
  ctx.fillStyle = PAPER; ctx.textAlign = 'left';
  const lines = opts.lines || [
    `DAY ${dayOf(state)}/7  OIL ${state.oil}`,
    `BEACONS ${state.lit.size}/18`,
  ];
  lines.forEach((line, i) => ctx.fillText(line, x + 14, y + 20 + i * 26));
  ctx.restore();
  return { area: w * h, text: lines.join('') };
}

export function drawToast(ctx, msg) {
  if (!msg) return;
  ctx.save();
  ctx.font = '600 19px Georgia, serif';
  const w = Math.min(880, ctx.measureText(msg).width + 44);
  woodPlaque(ctx, (W - w) / 2, H - 64, w, 46);
  ctx.fillStyle = PAPER; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(msg, W / 2, H - 40);
  ctx.restore();
}

export function drawMap(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,20,28,0.72)'; ctx.fillRect(0, 0, W, H);
  woodPlaque(ctx, 150, 60, W - 300, H - 120);
  ctx.fillStyle = PAPER; ctx.textAlign = 'center';
  ctx.font = '700 30px Georgia, serif';
  ctx.fillText('THE VALLEY — 6 REGIONS, 18 BEACONS', W / 2, 112);
  const mx = (r) => 220 + r.mapX * (W - 440);
  const my = (r) => 150 + r.mapY * (H - 300);
  // routes
  for (const route of ROUTES) {
    if (route.from === 'valley' || route.to === 'valley') continue;
    const a = regionById(route.from), b = regionById(route.to);
    ctx.strokeStyle = 'rgba(255,217,138,0.55)'; ctx.lineWidth = 3;
    ctx.setLineDash(route.mode === 'walk' ? [] : [8, 6]);
    ctx.beginPath(); ctx.moveTo(mx(a), my(a)); ctx.lineTo(mx(b), my(b)); ctx.stroke();
  }
  ctx.setLineDash([]);
  for (const r of REGIONS) {
    const lit = litInRegion(state, r.id);
    ctx.fillStyle = r.tint;
    ctx.beginPath(); ctx.arc(mx(r), my(r), 30, 0, 7); ctx.fill();
    ctx.strokeStyle = PAPER; ctx.lineWidth = state.place === r.id ? 4 : 2; ctx.stroke();
    ctx.fillStyle = PAPER; ctx.font = '700 17px Georgia, serif';
    ctx.fillText(r.short, mx(r), my(r) + 52);
    ctx.font = '600 15px Georgia, serif';
    ctx.fillText(`beacons ${lit}/3 · oil ${oilPrice(state, r.id)}`, mx(r), my(r) + 74);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = i < lit ? '#ffd98a' : 'rgba(255,252,240,0.35)';
      ctx.beginPath(); ctx.arc(mx(r) - 16 + i * 16, my(r) - 2, 5.5, 0, 7); ctx.fill();
    }
  }
  ctx.font = '600 17px Georgia, serif';
  ctx.fillText('M close · click a region signpost in the world to travel · order changes prices', W / 2, H - 96);
  ctx.restore();
}

export function drawQuestPanel(ctx, state, quests) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,20,28,0.66)'; ctx.fillRect(0, 0, W, H);
  woodPlaque(ctx, 240, 50, W - 480, H - 100);
  ctx.fillStyle = PAPER; ctx.textAlign = 'left';
  ctx.font = '700 27px Georgia, serif';
  ctx.fillText(`QUEST LEDGER — ${state.questsDone.size}/24 done`, 290, 98);
  ctx.font = '600 17.5px Georgia, serif';
  quests.slice(0, 24).forEach((q, i) => {
    const col = i < 12 ? 290 : 660, row = i % 12;
    const done = state.questsDone.has(q.id);
    ctx.fillStyle = done ? 'rgba(255,217,138,0.95)' : PAPER;
    ctx.fillText(`${done ? '✓' : '·'} ${q.id} ${q.name}`, col, 138 + row * 38);
  });
  ctx.fillStyle = PAPER; ctx.font = '600 16px Georgia, serif';
  ctx.fillText('Q close · gold tags in the world are open quests · E interacts', 290, H - 78);
  ctx.restore();
}

export function drawEnd(ctx, state, end) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,20,28,0.62)'; ctx.fillRect(0, 0, W, H);
  woodPlaque(ctx, 290, 170, W - 580, 340);
  ctx.fillStyle = PAPER; ctx.textAlign = 'center';
  ctx.font = '700 40px Georgia, serif';
  ctx.fillText(end.kind === 'win' ? 'DAWN, EVERYWHERE' : end.kind === 'half' ? 'HALF THE VALLEY WAKES' : 'THE LONG NIGHT', W / 2, 248);
  ctx.font = '600 21px Georgia, serif';
  ctx.fillText(end.msg, W / 2, 300);
  ctx.fillText(`Beacons ${state.lit.size}/18 · Quests ${state.questsDone.size}/24 · Waystones ${state.waystones.size}/72`, W / 2, 348);
  ctx.fillText(`Oil left ${state.oil} · Money left ${state.money} · Days used ${dayOf(state)}/7`, W / 2, 386);
  ctx.fillText(`Your order: ${state.order.join(' → ') || 'nowhere yet'}`, W / 2, 424);
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText('Press R — try a different order', W / 2, 472);
  ctx.restore();
}
