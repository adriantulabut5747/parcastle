# Balance

A player made of rules (`tools/bot.mjs`) played every place, mode and one-tower-only plan: 1,600 battles in the last run (Dec 24, on the finished rules), about 11,000 through the night while the numbers were being set. The same rules run the game on the phone, so a battle here is a battle there.

- **Plays very well:** acts twice a second, picks towers for what is coming, uses every hero skill, call and tap in time.
- **Plays all right:** acts every two seconds, loose choices, uses half of what it has.
- **Plays badly:** acts every four or five seconds, mostly guesses.

Share of battles won, how many were played, and lives left in the ones won (20 to start with, 5 on hard). For endless, the wave reached: the middle one, then the worst and best.

| | Larchfall | Rootwater | The Mine | Lantern Row | Storm Keep |
|---|---|---|---|---|---|
| Normal, plays very well | 100% of 40, 18 lives | 100% of 40, 18 lives | 85% of 40, 14 lives | 90% of 40, 15 lives | 85% of 40, 18 lives |
| Normal, plays all right | 78% of 40, 13 lives | 78% of 40, 14 lives | 80% of 40, 14 lives | 70% of 40, 16 lives | 57% of 40, 9 lives |
| Normal, plays badly | 65% of 40, 13 lives | 15% of 40, 12 lives | 35% of 40, 10 lives | 18% of 40, 11 lives | 8% of 40, 4 lives |
| Hard, plays very well | 83% of 40, 4 lives | 85% of 40, 5 lives | 70% of 40, 4 lives | 80% of 40, 5 lives | 78% of 40, 5 lives |
| Endless, plays very well | wave 22 (15 to 26) | wave 19 (18 to 21) | wave 20 (14 to 29) | wave 19 (9 to 29) | wave 21 (14 to 30) |
| Net Posts only | 5% of 20, 5 lives | 0% of 20 | 0% of 20 | 0% of 20 | 0% of 20 |
| Cog Towers only | 10% of 20, 3 lives | 0% of 20 | 0% of 20 | 0% of 20 | 0% of 20 |
| Ink Lanterns only | 25% of 20, 13 lives | 0% of 20 | 0% of 20 | 0% of 20 | 0% of 20 |
| Moss Shrines only | 15% of 20, 3 lives | 0% of 20 | 0% of 20 | 0% of 20 | 0% of 20 |
| Trapper Camps only | 30% of 20, 2 lives | 0% of 20 | 0% of 20 | 0% of 20 | 0% of 20 |
| Barracks only | 25% of 20, 6 lives | 0% of 20 | 0% of 20 | 0% of 20 | 0% of 20 |

Upgrades bought before each battle: none at Larchfall, then 3, 6, 8 and 11 stars' worth, and 13 on hard and endless.

## What keeps one tower from winning alone

- A tower of a kind you already have costs 15% more for each one standing.
- From the third of a kind on they get in each other's way: every one of that kind works a fifth slower for each extra, barracks a third. The build ring says so before you buy.
- One kind alone now holds only Larchfall, the first and gentlest place, and no more than three times in ten, for a player who never makes a mistake and uses both heroes, the villagers and the arrows on time. Everywhere else it always loses.

## The dials (all in `src/data.js`)

- `POW` and `TRIM`: how hard all towers hit, and each kind.
- `MAPS[place].grow`: enemy health at the first wave, how much each wave adds, and the boss. `hard` on a place: enemy health on its hard challenge.
- `DIFF`: health, gold and lives of normal, hard and endless.
- `price()` and `crowd()` in `src/sim.js`: the two rules above.

## Run it again

`node tools/bigrun.mjs 40 out.jsonl` (about 25 minutes on four cores), then `node tools/bigsum.mjs out.jsonl`. `node tools/rules.mjs` tries out 189 promises the game makes, one by one.
