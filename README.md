# CARRY THE DAWN — 6 regions, 18 beacons, 24 quests, 72 waystones, 7 days

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/walterhayes1918-lab/best-open-world-game-20261224-0000/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/walterhayes1918-lab/best-open-world-game-20261224-0000/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

An open-world lantern-courier game. You carry a giant lantern through a valley of
6 regions — river fishing village, terraced market, snow onsen, bamboo relay
station, cliff shrine, windmill flower field — and must light all 18 beacons
before the seventh sunset.

## The choice

Every fork costs oil, money or time: **FERRY -20**, **MARKET +OIL**,
**CLIFF -1 DAY**. The order you light villages changes the world: lit villages
sell cheaper oil and open new routes, villages left dark raise prices, harden
quests and close paths in bad weather. There is no free optimal order.

## Contents

- 6 regions, each a hand-painted isometric scene with its own landmarks
- 18 beacons (oil costs sum to 200), 24 quests, 12 named NPCs, 72 waystones
- 16 routes: walk, ferry, cart, zipline, cliff path, glide, horse line
- 7 days = 36 action points; win at 18/18, half-dawn at 12–17
- Seeded weather, seed input, restart to try a different order

## Play

Open `game/index.html` through any static server. WASD/arrows move, **E**
interacts, click hotspots and signposts, **M** map, **Q** quest ledger,
**R** restart. Deterministic states: `?seed=7`, `?shot=cover|market|snow|field`.

## Layout

- `game/world-data.js` — region/beacon/quest/NPC/route/waystone tables + validation
- `game/economy-order.js` — oil price, quest terms, route open/close rules
- `game/quest-system.js` — lighting, quests, travel, win/half/lose
- `game/route-travel.js` — signpost placement and live board labels
- `game/render-scene.js` — canvas scene, lantern light, wooden props
- `game/hud-signposts.js` — HUD plaque, map, quest ledger, end screen
- `game/main-game.js` — state, input, loop, screenshot states

MIT licensed. Built for the make.fun bounty "Make the best open world game".
Screenshots in `screenshots/` are real in-browser frames (`?shot=` states).
