# Balance

A player made of rules (`tools/bot.mjs`) played every place, mode and one-tower-only plan: 800 battles in the last run (Dec 24, on the rules as they are now), about 15,000 while the numbers were being set. The same rules run the game on the phone, so a battle here is a battle there.

- **Plays very well:** acts twice a second, picks towers for what is coming, uses every hero skill, call and tap in time.
- **Plays all right:** acts every two seconds, loose choices, uses half of what it has.
- **Plays badly:** acts every four or five seconds, mostly guesses.

Share of battles won, how many were played, and lives left in the ones won (20 to start with, 5 on hard). For endless, the wave reached: the middle one, then the worst and best.

| | Larchfall | Rootwater | The Mine | Lantern Row | Storm Keep |
|---|---|---|---|---|---|
| Normal, plays very well | 100% of 20, 18 lives | 100% of 20, 20 lives | 95% of 20, 16 lives | 95% of 20, 17 lives | 100% of 20, 19 lives |
| Normal, plays all right | 95% of 20, 14 lives | 95% of 20, 18 lives | 85% of 20, 16 lives | 100% of 20, 17 lives | 85% of 20, 16 lives |
| Normal, plays badly | 95% of 20, 12 lives | 70% of 20, 15 lives | 55% of 20, 13 lives | 60% of 20, 12 lives | 50% of 20, 11 lives |
| Hard, plays very well | 100% of 20, 5 lives | 85% of 20, 5 lives | 75% of 20, 5 lives | 85% of 20, 5 lives | 85% of 20, 5 lives |
| Endless, plays very well | wave 21 (14 to 24) | wave 20 (19 to 22) | wave 20 (14 to 28) | wave 18 (14 to 23) | wave 20 (11 to 27) |
| Net Posts only | 30% of 10, 5 lives | 0% of 10 | 0% of 10 | 0% of 10 | 0% of 10 |
| Cog Towers only | 10% of 10, 10 lives | 0% of 10 | 0% of 10 | 0% of 10 | 0% of 10 |
| Ink Lanterns only | 40% of 10, 5 lives | 0% of 10 | 0% of 10 | 0% of 10 | 0% of 10 |
| Moss Shrines only | 0% of 10 | 0% of 10 | 0% of 10 | 0% of 10 | 0% of 10 |
| Trapper Camps only | 40% of 10, 6 lives | 0% of 10 | 0% of 10 | 0% of 10 | 0% of 10 |
| Barracks only | 40% of 10, 7 lives | 0% of 10 | 0% of 10 | 0% of 10 | 0% of 10 |

Upgrades bought before each battle: none at Larchfall, then 3, 6, 8 and 11 stars' worth, and 13 on hard and endless.

## What keeps one tower from winning alone

- A tower of a kind you already have costs 15% more for each one standing.
- From the third of a kind on they get in each other's way: every one of that kind works three tenths slower for each extra, barracks nearly half. The build ring says so before you buy.
- One kind alone never wins anywhere but Larchfall, the first and gentlest place, and there no more than four times in ten, for a player who never makes a mistake and uses both heroes, the villagers and the arrows on time.

## The dials (all in `src/data.js`)

- `POW` and `TRIM`: how hard all towers hit, and each kind.
- `MAPS[place].grow`: enemy health at the first wave, how much each wave adds, and the boss. `hard` on a place: enemy health on its hard challenge.
- `soft` on a place: enemy health in its normal game, so a first try is kinder than the hard challenge.
- `CLEAR` in `src/sim.js`: how soon the next wave comes once the road is empty.
- `DIFF`: health, gold and lives of normal, hard and endless.
- `price()` and `crowd()` in `src/sim.js`: the two rules above.

## Run it again

`node tools/bigrun.mjs 40 out.jsonl` (about 12 minutes on four cores), then `node tools/bigsum.mjs out.jsonl`. `node tools/rules.mjs` tries out 191 promises the game makes, one by one.
