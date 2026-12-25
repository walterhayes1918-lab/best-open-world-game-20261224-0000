// Applying quests, beacons and travel to state. Shared by browser + Node tests.
import { questTerms, questAvailable, routeStatus, routeTerms, beaconOilCost, dayOf, weatherForDay } from './economy-order.js';

export function spendAp(state, ap) {
  state.ap = Math.max(0, state.ap - ap);
  state.weather = weatherForDay(state.seed, dayOf(state));
}

export function lightBeacon(state, beacon) {
  if (state.lit.has(beacon.id)) return { ok: false, msg: `${beacon.name} already burns.` };
  const cost = beaconOilCost(state, beacon);
  if (state.oil < cost) return { ok: false, msg: `Need ${cost} oil to light ${beacon.id}. You have ${state.oil}.` };
  if (state.ap < 1) return { ok: false, msg: 'No time left today.' };
  state.oil -= cost;
  if (state.flags.firebrand > 0) state.flags.firebrand -= 1;
  state.lit.add(beacon.id);
  state.visited.add(beacon.regionId);
  if (!state.order.includes(beacon.regionId)) state.order.push(beacon.regionId);
  spendAp(state, 1);
  state.lastLit = beacon.id;
  return { ok: true, msg: `${beacon.name} lit (-${cost} oil). ${state.lit.size}/18 beacons burn.` };
}

export function doQuest(state, quest) {
  const avail = questAvailable(state, quest);
  if (!avail.ok) return { ok: false, msg: `${quest.name}: ${avail.why}.` };
  const { cost, reward } = questTerms(state, quest);
  if (state.oil < cost.oil) return { ok: false, msg: `${quest.name} needs ${cost.oil} oil.` };
  if (state.money < cost.money) return { ok: false, msg: `${quest.name} needs ${cost.money} money.` };
  if (state.ap < cost.ap) return { ok: false, msg: 'Not enough time left.' };
  state.oil -= cost.oil; state.money -= cost.money;
  state.oil = Math.min(120, state.oil + reward.oil);
  state.money += reward.money;
  if (reward.unlock === 'wick') state.flags.wick = true;
  else if (reward.unlock === 'firebrand') state.flags.firebrand = 2;
  else if (reward.unlock === 'cure-frost') state.frost = 0;
  else if (reward.unlock === 'cart-free') state.flags['cart-free'] = 2;
  else if (reward.unlock) state.flags[reward.unlock] = true;
  state.questsDone.add(quest.id);
  spendAp(state, cost.ap);
  const gains = [reward.oil ? `+${reward.oil} oil` : '', reward.money ? `+${reward.money} money` : '',
    reward.unlock ? `unlock: ${reward.unlock}` : ''].filter(Boolean).join(', ');
  return { ok: true, msg: `${quest.name} done. ${gains || 'The valley remembers.'}` };
}

export function travelRoute(state, route) {
  const status = routeStatus(state, route);
  if (!status.open) return { ok: false, msg: `Route closed: ${status.why}.` };
  const cost = routeTerms(state, route);
  if (state.money < cost.money) return { ok: false, msg: `Need ${cost.money} money for the ${route.mode}.` };
  if (state.oil < cost.oil) return { ok: false, msg: `Need ${cost.oil} oil for this path.` };
  if (state.ap < cost.ap) return { ok: false, msg: 'Not enough time left.' };
  state.money -= cost.money; state.oil -= cost.oil;
  if (route.mode === 'cart' && state.flags['cart-free'] > 0) state.flags['cart-free'] -= 1;
  state.place = route.to;
  if (route.to !== 'valley') state.visited.add(route.to);
  if (route.to === 'snow') state.frost = Math.min(3, state.frost + 1);
  spendAp(state, cost.ap);
  return { ok: true, msg: `Travelled by ${route.mode} to ${route.to}.` };
}

export function buyOil(state, regionId, bundleCost, units = 10) {
  if (state.money < bundleCost) return { ok: false, msg: `Need ${bundleCost} money for ${units} oil here.` };
  state.money -= bundleCost;
  state.oil = Math.min(120, state.oil + units);
  return { ok: true, msg: `Bought ${units} oil for ${bundleCost} money.` };
}

// win 18/18, half-win 12-17 at time end, lose on time or oil+money dead end.
export function endState(state) {
  if (state.lit.size >= 18) return { kind: 'win', msg: 'All 18 beacons burn. Dawn reaches every village.' };
  if (state.ap <= 0) {
    if (state.lit.size >= 12) return { kind: 'half', msg: `Half the valley wakes: ${state.lit.size}/18 beacons lit.` };
    return { kind: 'lose-time', msg: `The seventh sunset falls at ${state.lit.size}/18 beacons.` };
  }
  if (state.oil <= 0 && state.money < 5 && state.questsDone.size >= 24)
    return { kind: 'lose-oil', msg: 'The giant lantern gutters out: no oil, no money, no work left.' };
  return null;
}
