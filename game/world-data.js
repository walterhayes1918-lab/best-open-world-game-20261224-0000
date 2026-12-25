// CARRY THE DAWN — world tables. Every headline number is a real row here:
// 6 regions x (3 beacons + 4 quests + 2 NPCs + 12 waystones).
export const REGION_COUNT = 6;
export const BEACON_COUNT = 18;
export const QUEST_COUNT = 24;
export const NPC_COUNT = 12;
export const WAYSTONE_COUNT = 72;
export const DAY_LIMIT = 7;
export const ACTION_POINTS = 36;
export const BEACON_OIL_TOTAL = 200;

export const REGIONS = [
  { id: 'fishing', name: 'River Fishing Village', short: 'FISHING', scene: 'scene-fishing.jpg',
    landmarks: ['pier market', 'ferry boats', 'river-mouth beacon', 'bamboo waterwheel'],
    beaconIds: ['F1', 'F2', 'F3'], questIds: ['Q01', 'Q02', 'Q03', 'Q04'], npcIds: ['N01', 'N02'], waystoneCount: 12,
    mapX: 0.16, mapY: 0.62, tint: '#2e6f73' },
  { id: 'market', name: 'Terraced Market', short: 'MARKET', scene: 'scene-market.jpg',
    landmarks: ['terrace mirrors', 'market street', 'oil-press chimney', 'clock tower'],
    beaconIds: ['M1', 'M2', 'M3'], questIds: ['Q05', 'Q06', 'Q07', 'Q08'], npcIds: ['N03', 'N04'], waystoneCount: 12,
    mapX: 0.42, mapY: 0.38, tint: '#b26a2b' },
  { id: 'snow', name: 'Snow Onsen', short: 'ONSEN', scene: 'scene-snow.jpg',
    landmarks: ['steam pools', 'snow cedars', 'stone lantern path', 'frozen waterfall'],
    beaconIds: ['S1', 'S2', 'S3'], questIds: ['Q09', 'Q10', 'Q11', 'Q12'], npcIds: ['N05', 'N06'], waystoneCount: 12,
    mapX: 0.82, mapY: 0.30, tint: '#5b7fa6' },
  { id: 'bamboo', name: 'Bamboo Relay Station', short: 'BAMBOO', scene: 'scene-bamboo.jpg',
    landmarks: ['relay inn stable', 'bamboo boardwalk', 'pigeon tower', 'stream bridge'],
    beaconIds: ['B1', 'B2', 'B3'], questIds: ['Q13', 'Q14', 'Q15', 'Q16'], npcIds: ['N07', 'N08'], waystoneCount: 12,
    mapX: 0.24, mapY: 0.30, tint: '#4d7c4a' },
  { id: 'shrine', name: 'Cliff Shrine', short: 'SHRINE', scene: 'scene-shrine.jpg',
    landmarks: ['vermilion torii', 'rope bridge', 'shrine steps', 'wind-chime corridor'],
    beaconIds: ['C1', 'C2', 'C3'], questIds: ['Q17', 'Q18', 'Q19', 'Q20'], npcIds: ['N09', 'N10'], waystoneCount: 12,
    mapX: 0.62, mapY: 0.22, tint: '#a03d2d' },
  { id: 'windmill', name: 'Windmill Flower Field', short: 'FIELD', scene: 'scene-windmill.jpg',
    landmarks: ['great windmill', 'flower fields', 'barn', 'scarecrow rows'],
    beaconIds: ['W1', 'W2', 'W3'], questIds: ['Q21', 'Q22', 'Q23', 'Q24'], npcIds: ['N11', 'N12'], waystoneCount: 12,
    mapX: 0.55, mapY: 0.66, tint: '#c98a2d' },
];

// Beacon oil costs sum to exactly 200 (24+30+42+30+40+34).
export const BEACONS = [
  ['F1', 'fishing', 'River-Mouth Beacon', 6, 0.30, 0.66, 'routeOpen:ferry-cheap'],
  ['F2', 'fishing', 'Fish-Market High Beacon', 8, 0.18, 0.52, 'oilPrice:fishing'],
  ['F3', 'fishing', 'Far-Bank Watchtower', 10, 0.78, 0.34, 'questReward:fishing'],
  ['M1', 'market', 'Oil-Press Tower', 8, 0.80, 0.40, 'oilPrice:market'],
  ['M2', 'market', 'Market Clock Tower', 10, 0.86, 0.26, 'questReward:market'],
  ['M3', 'market', 'Terrace-Top Beacon', 12, 0.30, 0.34, 'oilPrice:market-30'],
  ['S1', 'snow', 'Onsen Roof Beacon', 12, 0.62, 0.40, 'routeOpen:snow-path'],
  ['S2', 'snow', 'Snow-Cedar Watchtower', 14, 0.40, 0.30, 'questReward:snow'],
  ['S3', 'snow', 'Icefall Top Beacon', 16, 0.16, 0.24, 'routeOpen:snow-all'],
  ['B1', 'bamboo', 'Relay Gate Beacon', 8, 0.38, 0.50, 'routeOpen:horse'],
  ['B2', 'bamboo', 'Pigeon Tower Beacon', 10, 0.56, 0.34, 'questReward:bamboo'],
  ['B3', 'bamboo', 'Bamboo Altar Beacon', 12, 0.78, 0.56, 'oilPrice:bamboo'],
  ['C1', 'shrine', 'Torii Gate Beacon', 10, 0.20, 0.62, 'routeOpen:cliff'],
  ['C2', 'shrine', 'Shrine Hall Beacon', 14, 0.50, 0.34, 'questReward:shrine'],
  ['C3', 'shrine', 'Cliff-Top Fire Beacon', 16, 0.68, 0.20, 'nightOil:-20'],
  ['W1', 'windmill', 'Barn Tower Beacon', 8, 0.62, 0.52, 'oilPrice:windmill'],
  ['W2', 'windmill', 'Windmill-Top Beacon', 12, 0.34, 0.30, 'routeOpen:glide'],
  ['W3', 'windmill', 'Flower Altar Beacon', 14, 0.80, 0.36, 'questReward:windmill+50'],
].map(([id, regionId, name, oilCost, x, y, litEffect]) => ({ id, regionId, name, oilCost, x, y, litEffect }));

// cost {oil,money,ap} reward {oil,money,unlock} orderEffect text is the rule the
// economy module actually applies (see questReward in economy-order.js).
export const QUESTS = [
  ['Q01', 'fishing', 'Deliver the Fish Basket', 'N01', 0, 0, 1, 0, 25, '', 'market lit: money 35', 0.36, 0.58],
  ['Q02', 'fishing', 'Mend the Pier Bridge', 'N02', 4, 0, 1, 0, 0, 'bridge', 'day 4+: oil cost 8', 0.52, 0.70],
  ['Q03', 'fishing', 'Guide the Night Boats', 'N02', 0, 0, 1, 20, 0, '', 'needs F1 lit', 0.22, 0.74],
  ['Q04', 'fishing', 'Find the Lost Cat', 'N01', 0, 0, 1, 0, 15, 'waystone-hints', 'none', 0.44, 0.46],
  ['Q05', 'market', 'Oil-Press Night Shift', 'N03', 0, 0, 1, 30, 0, '', 'M1 lit: oil 20', 0.70, 0.56],
  ['Q06', 'market', 'Escort the Cart', 'N04', 0, 0, 1, 0, 40, 'cart-bamboo', 'bamboo lit: money 30', 0.50, 0.66],
  ['Q07', 'market', 'Open the Terrace Gates', 'N03', 0, 0, 1, 0, 20, 'waystones-shown', 'rain: money 12', 0.24, 0.52],
  ['Q08', 'market', 'Bid for the Rare Wick', 'N03', 0, 30, 1, 0, 0, 'wick', 'price +10 per lit region', 0.62, 0.44],
  ['Q09', 'snow', 'Carry Charcoal Uphill', 'N05', 6, 0, 1, 0, 45, '', 'S1 lit: no oil cost', 0.48, 0.58],
  ['Q10', 'snow', 'Soak Away the Frost', 'N05', 0, 20, 1, 0, 0, 'cure-frost', 'clears frost stacks', 0.70, 0.62],
  ['Q11', 'snow', 'Carve the Ice Ladder', 'N06', 8, 0, 1, 0, 0, 'zipline', 'day 5+: oil cost 12', 0.26, 0.44],
  ['Q12', 'snow', 'Find the Herb Gatherer', 'N06', 0, 0, 1, 25, 20, '', 'night only', 0.36, 0.66],
  ['Q13', 'bamboo', 'Deliver Three Letters', 'N08', 0, 0, 1, 0, 15, '', 'money 15 per lit region (max 45)', 0.48, 0.62],
  ['Q14', 'bamboo', 'Lost in the Bamboo Sea', 'N07', 0, 0, 1, 18, 0, '', 'B3 lit: oil 10', 0.68, 0.44],
  ['Q15', 'bamboo', 'Guard the Stable at Night', 'N07', 0, 0, 1, 0, 30, 'cart-free', 'day 5+: money 45', 0.30, 0.62],
  ['Q16', 'bamboo', 'Mend the Pigeon Tower', 'N08', 6, 10, 1, 0, 0, 'quest-markers', 'earlier is worth more', 0.58, 0.48],
  ['Q17', 'shrine', 'Fetch the Cliff Firebrand', 'N09', 0, 0, 2, 0, 0, 'firebrand', 'next 2 beacons half oil', 0.36, 0.44],
  ['Q18', 'shrine', 'Hang Five Wind Chimes', 'N09', 0, 0, 1, 0, 20, '', 'windy day: +10 oil', 0.58, 0.52],
  ['Q19', 'shrine', 'Inspect the Rope Bridge', 'N10', 5, 0, 1, 0, 0, 'bridge-safe', 'bridge open in rain', 0.76, 0.48],
  ['Q20', 'shrine', 'Night Festival Lanterns', 'N09', 0, 0, 1, 35, 0, '', 'needs C2 lit', 0.44, 0.62],
  ['Q21', 'windmill', 'Repair the Windmill', 'N11', 6, 15, 1, 0, 0, 'glide', 'day 6+: money cost 30', 0.42, 0.48],
  ['Q22', 'windmill', 'Hats for the Scarecrows', 'N11', 0, 0, 1, 0, 25, '', 'none', 0.24, 0.62],
  ['Q23', 'windmill', 'Gather Flower Honey', 'N12', 0, 0, 1, 0, 35, '', 'W3 lit: money 52; rain closed', 0.68, 0.64],
  ['Q24', 'windmill', 'The Last Letter Home', 'N12', 0, 0, 1, 40, 0, '', 'appears at 15+ beacons', 0.52, 0.72],
].map(([id, regionId, name, giverNpcId, co, cm, ap, ro, rm, unlock, orderEffect, x, y]) => ({
  id, regionId, name, giverNpcId, cost: { oil: co, money: cm, ap },
  reward: { oil: ro, money: rm, unlock }, orderEffect, x, y,
}));

export const NPCS = [
  ['N01', 'fishing', 'Granny Lan the Fisher', 'sells oil', 0, 0.30, 0.54],
  ['N02', 'fishing', 'Old Ferry the Boatman', 'ferry -20', 1, 0.40, 0.70],
  ['N03', 'market', 'Jinniang the Oil-Press Lady', 'sells oil', 2, 0.66, 0.52],
  ['N04', 'market', 'Shituo the Cart Driver', 'cart -15', 3, 0.54, 0.62],
  ['N05', 'snow', 'Aunt Xue the Innkeeper', 'sells oil', 4, 0.66, 0.58],
  ['N06', 'snow', 'Qingnang the Herb Gatherer', 'anti-frost', 5, 0.44, 0.54],
  ['N07', 'bamboo', 'Old Ma the Relay Master', 'horse line', 6, 0.34, 0.58],
  ['N08', 'bamboo', 'Xiaoge the Courier', 'letters', 7, 0.52, 0.58],
  ['N09', 'shrine', 'Suzune the Shrine Maiden', 'firebrand', 8, 0.54, 0.48],
  ['N10', 'shrine', 'Tiesuo the Bridge Keeper', 'rope bridge', 9, 0.72, 0.52],
  ['N11', 'windmill', 'Uncle Mai the Miller', 'glider', 10, 0.38, 0.54],
  ['N12', 'windmill', 'Mitao the Beekeeper', 'sells oil', 11, 0.64, 0.60],
].map(([id, regionId, name, role, sprite, x, y]) => ({ id, regionId, name, role, sprite, x, y }));

// mode: walk | ferry | cart | zipline | cliff | glide | horse
export const ROUTES = [
  ['R01', 'valley', 'fishing', 'ferry', 0, 20, 2, 'FERRY -20'],
  ['R02', 'valley', 'market', 'walk', 0, 0, 2, 'MARKET +OIL'],
  ['R03', 'valley', 'shrine', 'cliff', 0, 0, 3, 'CLIFF -1 DAY'],
  ['R04', 'fishing', 'market', 'walk', 0, 0, 2, 'MARKET'],
  ['R05', 'fishing', 'snow', 'ferry', 0, 20, 2, 'FERRY -20'],
  ['R06', 'fishing', 'bamboo', 'walk', 0, 0, 2, 'BAMBOO'],
  ['R07', 'market', 'bamboo', 'cart', 0, 15, 2, 'CART -15'],
  ['R08', 'market', 'windmill', 'cart', 0, 15, 2, 'CART -15'],
  ['R09', 'market', 'shrine', 'walk', 5, 0, 2, 'SHRINE -5 OIL'],
  ['R10', 'snow', 'shrine', 'zipline', 0, 0, 1, 'ZIPLINE'],
  ['R11', 'snow', 'fishing', 'ferry', 0, 20, 2, 'FERRY -20'],
  ['R12', 'bamboo', 'windmill', 'cart', 0, 15, 2, 'CART -15'],
  ['R13', 'shrine', 'snow', 'walk', 0, 0, 2, 'ROPE BRIDGE'],
  ['R14', 'windmill', 'fishing', 'glide', 0, 0, 1, 'GLIDE'],
  ['R15', 'bamboo', 'market', 'horse', 0, 10, 1, 'HORSE -10'],
  ['R16', 'market', 'fishing', 'walk', 0, 0, 2, 'FISHING'],
].map(([id, from, to, mode, oil, money, ap, label]) => ({ id, from, to, mode, cost: { oil, money, ap }, label }));

// 72 waystones: 12 per region along two path arcs, deterministic positions.
export const WAYSTONES = [];
for (const region of REGIONS) {
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const arc = i % 2 === 0 ? 0 : 1;
    WAYSTONES.push({
      id: `WS-${region.id}-${String(i + 1).padStart(2, '0')}`, regionId: region.id,
      x: 0.10 + t * 0.80,
      y: arc === 0 ? 0.78 - Math.sin(t * Math.PI) * 0.16 : 0.86 - Math.sin(t * Math.PI) * 0.10,
    });
  }
}

export const regionById = (id) => REGIONS.find((r) => r.id === id);
export const beaconById = (id) => BEACONS.find((b) => b.id === id);
export const questById = (id) => QUESTS.find((q) => q.id === id);
export const npcById = (id) => NPCS.find((n) => n.id === id);

export function validateWorld() {
  const errors = [];
  const uniq = (arr, label) => { if (new Set(arr.map((a) => a.id)).size !== arr.length) errors.push(`${label} ids not unique`); };
  if (REGIONS.length !== REGION_COUNT) errors.push('region count');
  if (BEACONS.length !== BEACON_COUNT) errors.push('beacon count');
  if (QUESTS.length !== QUEST_COUNT) errors.push('quest count');
  if (NPCS.length !== NPC_COUNT) errors.push('npc count');
  if (WAYSTONES.length !== WAYSTONE_COUNT) errors.push('waystone count');
  for (const r of REGIONS) {
    if (r.beaconIds.length !== 3 || r.questIds.length !== 4 || r.npcIds.length !== 2 || r.waystoneCount !== 12)
      errors.push(`${r.id} per-region counts`);
    for (const id of r.beaconIds) if (!beaconById(id) || beaconById(id).regionId !== r.id) errors.push(`beacon ref ${id}`);
    for (const id of r.questIds) if (!questById(id) || questById(id).regionId !== r.id) errors.push(`quest ref ${id}`);
    for (const id of r.npcIds) if (!npcById(id) || npcById(id).regionId !== r.id) errors.push(`npc ref ${id}`);
    if (WAYSTONES.filter((w) => w.regionId === r.id).length !== 12) errors.push(`${r.id} waystones`);
  }
  for (const q of QUESTS) if (!npcById(q.giverNpcId)) errors.push(`quest giver ${q.id}`);
  const places = new Set([...REGIONS.map((r) => r.id), 'valley']);
  for (const r of ROUTES) if (!places.has(r.from) || !places.has(r.to)) errors.push(`route ref ${r.id}`);
  const oil = BEACONS.reduce((s, b) => s + b.oilCost, 0);
  if (oil !== BEACON_OIL_TOTAL) errors.push(`beacon oil sum ${oil}`);
  uniq(BEACONS, 'beacon'); uniq(QUESTS, 'quest'); uniq(NPCS, 'npc'); uniq(WAYSTONES, 'waystone'); uniq(ROUTES, 'route');
  return { ok: errors.length === 0, errors, counts: {
    regions: REGIONS.length, beacons: BEACONS.length, quests: QUESTS.length,
    npcs: NPCS.length, waystones: WAYSTONES.length, routes: ROUTES.length, beaconOil: oil } };
}
