// Route signposts: where each departure board stands in each scene, and
// which routes leave the current place. Costs are read live from the
// economy module so the boards always show today's price.
import { ROUTES } from './world-data.js';
import { routeStatus, routeTerms } from './economy-order.js';

// Signpost anchor points (fraction of frame) per place, in route order.
export const SIGNPOST_SPOTS = {
  valley: [[0.335, 0.755], [0.545, 0.885], [0.635, 0.775]],
  fishing: [[0.86, 0.72], [0.66, 0.80], [0.14, 0.80]],
  market: [[0.14, 0.78], [0.84, 0.78], [0.50, 0.86]],
  snow: [[0.86, 0.72], [0.14, 0.78]],
  bamboo: [[0.86, 0.76], [0.14, 0.80]],
  shrine: [[0.86, 0.70], [0.14, 0.80]],
  windmill: [[0.14, 0.80]],
};

export function routesFrom(place) {
  return ROUTES.filter((r) => r.from === place);
}

export function signpostsFor(state) {
  const routes = routesFrom(state.place);
  const spots = SIGNPOST_SPOTS[state.place] || [];
  return routes.map((route, i) => {
    const spot = spots[i % spots.length] || [0.5, 0.8];
    const status = routeStatus(state, route);
    const cost = routeTerms(state, route);
    return { route, x: spot[0], y: spot[1], open: status.open, why: status.why, cost,
      label: boardLabel(route, cost, status) };
  });
}

function boardLabel(route, cost, status) {
  if (!status.open) return `${route.mode.toUpperCase()} CLOSED`;
  const parts = [route.mode.toUpperCase()];
  if (cost.money) parts.push(`-${cost.money}`);
  if (cost.oil) parts.push(`-${cost.oil} OIL`);
  if (route.mode === 'cliff') parts.push('-1 DAY');
  if (route.to === 'market' && route.from === 'valley') return 'MARKET +OIL';
  if (!cost.money && !cost.oil && route.mode !== 'cliff') parts.push('FREE');
  return parts.join(' ');
}
