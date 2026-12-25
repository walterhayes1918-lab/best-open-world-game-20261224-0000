// Order effects: the order you light regions changes prices, quest rewards
// and which routes are open. Pure functions of state so Node can test them.
import { REGIONS, BEACONS, regionById } from './world-data.js';

export function litInRegion(state, regionId) {
  return BEACONS.filter((b) => b.regionId === regionId && state.lit.has(b.id)).length;
}
export function litRegionCount(state) {
  return REGIONS.filter((r) => litInRegion(state, r.id) >= 2).length;
}
export function dayOf(state) {
  return Math.min(7, Math.floor((36 - state.ap) / 5) + 1);
}
export function isNight(state) {
  return state.ap % 5 === 0 || state.ap % 5 === 1;
}

// Deterministic weather per (seed, day): clear / rain / snow / wind.
export function weatherForDay(seed, day) {
  let h = (seed * 2654435761 + day * 40503) >>> 0;
  h ^= h >> 13; h = (h * 1274126177) >>> 0; h ^= h >> 16;
  return ['clear', 'rain', 'clear', 'wind', 'snow', 'clear', 'rain'][h % 7];
}

// Oil price in money per unit. Base 1. Lit region (>=2 beacons) x0.6.
// A region you have never visited gets +20%/day, capped +100%.
// M3 lit: market a further -30%.
export function oilPrice(state, regionId) {
  let price = 1;
  if (litInRegion(state, regionId) >= 2) price *= 0.6;
  else if (!state.visited.has(regionId)) price *= 1 + Math.min(1, (dayOf(state) - 1) * 0.2);
  if (regionId === 'market' && state.lit.has('M3')) price *= 0.7;
  return Math.round(price * 100) / 100;
}
export function oilBundleCost(state, regionId, units = 10) {
  return Math.max(1, Math.round(oilPrice(state, regionId) * units));
}

// Quest cost/reward after order effects (design section 2, per quest).
export function questTerms(state, quest) {
  const cost = { ...quest.cost };
  const reward = { ...quest.reward };
  const day = dayOf(state);
  switch (quest.id) {
    case 'Q01': if (litInRegion(state, 'market') >= 1) reward.money = 35; break;
    case 'Q02': if (day >= 4) cost.oil = 8; break;
    case 'Q05': if (state.lit.has('M1')) reward.oil = 20; break;
    case 'Q06': if (litInRegion(state, 'bamboo') >= 1) reward.money = 30; break;
    case 'Q07': if (state.weather === 'rain') reward.money = 12; break;
    case 'Q08': cost.money = 30 + litRegionCount(state) * 10; break;
    case 'Q09': if (state.lit.has('S1')) cost.oil = 0; break;
    case 'Q11': if (day >= 5) cost.oil = 12; break;
    case 'Q13': reward.money = 15 * Math.max(1, Math.min(3, litRegionCount(state))); break;
    case 'Q14': if (state.lit.has('B3')) reward.oil = 10; break;
    case 'Q15': if (day >= 5) reward.money = 45; break;
    case 'Q18': if (state.weather === 'wind') reward.oil = 10; break;
    case 'Q21': if (day >= 6) cost.money = 30; break;
    case 'Q23': if (state.lit.has('W3')) reward.money = 52; break;
    default: break;
  }
  if (quest.regionId === 'windmill' && state.lit.has('W3') && quest.id !== 'Q23')
    reward.money = Math.round(reward.money * 1.5);
  return { cost, reward };
}

export function questAvailable(state, quest) {
  if (state.questsDone.has(quest.id)) return { ok: false, why: 'done' };
  if (quest.id === 'Q03' && !state.lit.has('F1')) return { ok: false, why: 'needs F1 lit' };
  if (quest.id === 'Q12' && !isNight(state)) return { ok: false, why: 'night only' };
  if (quest.id === 'Q20' && !state.lit.has('C2')) return { ok: false, why: 'needs C2 lit' };
  if (quest.id === 'Q23' && state.weather === 'rain') return { ok: false, why: 'rain: no bees' };
  if (quest.id === 'Q24' && state.lit.size < 15) return { ok: false, why: 'appears at 15 beacons' };
  return { ok: true, why: '' };
}

// Route open/closed after order + weather.
export function routeStatus(state, route) {
  const w = state.weather;
  if (route.mode === 'cliff' && w === 'rain') return { open: false, why: 'rain closes the cliff path' };
  if (route.mode === 'zipline' && !state.flags.zipline) return { open: false, why: 'carve the ice ladder first (Q11)' };
  if (route.mode === 'zipline' && (w === 'snow' || w === 'wind')) return { open: false, why: `${w} closes the zipline` };
  if (route.mode === 'glide' && !state.flags.glide) return { open: false, why: 'repair the windmill first (Q21)' };
  if (route.mode === 'glide' && w === 'rain') return { open: false, why: 'rain closes the glide' };
  if (route.mode === 'horse' && !state.lit.has('B1')) return { open: false, why: 'light B1 to open the horse line' };
  if (route.id === 'R13' && w === 'rain' && !state.flags['bridge-safe'])
    return { open: false, why: 'rain closes the rope bridge (Q19 fixes it)' };
  return { open: true, why: '' };
}

export function routeTerms(state, route) {
  const cost = { ...route.cost };
  if (route.mode === 'ferry') {
    if (litInRegion(state, 'fishing') >= 2) cost.money = 12;
    if (state.weather === 'rain') cost.money += 5;
  }
  if (route.mode === 'cart' && state.flags['cart-free'] > 0) cost.money = 0;
  if (route.mode === 'walk' && state.weather === 'snow' && (route.from === 'snow' || route.to === 'snow'))
    cost.oil = Math.ceil(cost.oil * 1.5) + 2;
  return cost;
}

export function beaconOilCost(state, beacon) {
  let cost = beacon.oilCost;
  if (state.flags.wick) cost -= 2;
  if (state.flags.firebrand > 0) cost = Math.ceil(cost / 2);
  if (beacon.id === 'S3' && state.weather === 'clear') cost -= 4;
  if (isNight(state)) cost += state.lit.has('C3') ? 0 : 1; // night road-lighting (C3 removes it)
  if (state.frost > 0) cost = Math.ceil(cost * (1 + 0.25 * Math.min(3, state.frost)));
  return Math.max(1, cost);
}

export function regionName(id) { return id === 'valley' ? 'Valley Fork' : regionById(id).name; }
