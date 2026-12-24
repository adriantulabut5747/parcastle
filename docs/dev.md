# How it is built

- `src/` is the game, `art/` makes everything you see and hear, `tools/` tests and builds, `assets/` is what the art writes. `game.js`, `game.css` and `index.html` at the top are built: `node tools/build.mjs`, then push. Pages serves main at the root.
- `npm install` once. The art needs Python with numpy, scipy, pillow, embreex, contourpy and lameenc; run the scripts from `art/`.

## The rules and the picture are apart

- `src/sim.js` is the whole battle: 30 steps a second, no pictures, the same result every time for the same seed and orders. Co-op sends only orders, so nothing in it may use `Math.random`, `sin`, `cos` or the clock. Use `this.rnd()`, square roots and plain sums.
- `src/battle.js` watches it and draws: people, towers, things in the air, camera. `places.js` holds what each place does on its own, `pets.js` its animals, `fx.js` the smoke and sparks, `moves.js` every movement.
- `src/gfx.js` and `shaders.js` draw: many copies of one model at a time, bones in a texture, one map for lamp light, one for still shadows and one for moving ones. `world.js` puts a place together from its two packs.
- `src/surge.js` is water and ink that run along a road as one body (Harry's tide, King Henry's cataract, Calli's ink, the dam).
- `src/turn.js` lays the whole page on its side when a phone is held upright, and turns every touch with it, so the game always gets a wide screen.
- `src/hud.js` is the battle's buttons, `screens.js` every other screen, `lesson.js` the first battle, `net.js` co-op, `audio.js` sound and music, `save.js` what is kept on the device.

## Art

- `kit.py` holds the shapes, materials and baked shade. `people`, `folk`, `beasts`, `bosses`, `heroes`, `towers`, `bits`, `props` make models; `maps.py` and `maps2.py` the places; `textures.py` the 36 surfaces; `sprites.py` the effect pictures; `sfx.py` and `music.py` the sound; `glyphs.mjs` and `ui.py` the signs and frames.
- After building any model: `node tools/repack.mjs` (squeezes it, puts full detail in its own `.hi.pc` that phones never fetch, adds the coarse copy for crowds). After changing a tower, hero or enemy: `node tools/pics.mjs`, then `python pack_pics.py` in `art/`.
- Rebuild a place with `python maps2.py keep` (or `maps.py larchfall`). With `KEEP` set, to anything at all, its things are taken from the last build, so run it as `env -u KEEP` after changing a prop. Give `repack.mjs` only the plain `.pc` names; it makes the `.hi.pc` beside them itself.
- A road that crosses water or a gap keeps its own height: `battle.js` works out where the ground lies lower and puts feet, dust and marks on the deck. The deck is a prop made along the same curve (`pool_walk`, `kspan0`, `kspan1`).

## Looking and testing

| | |
|---|---|
| `node tools/rules.mjs` | 191 promises about towers, heroes, enemies, bosses and places |
| `node tools/movetest.mjs` | every movement of every model, for broken poses |
| `node tools/nettest.mjs` | two players over a bad line, with drop-outs |
| `node tools/app.mjs script.mjs 844 390 1` | the whole game with a pretend page, clicked through |
| `node tools/bigrun.mjs`, `bigsum.mjs` | hundreds of battles and what came of them |
| `node tools/crowd.mjs map quality out.jpg` | 95 enemies at once: time and triangles |
| `node tools/battle.mjs out.jpg map seconds` | a picture of a battle that plays itself |
| `node tools/skills.mjs dir`, `shots.mjs dir` | every hero skill and every tower at work |
| `node tools/look.mjs`, `view.mjs` | one model in a studio, one place from any spot |
| `node tools/lineup.mjs` | people side by side; `UP=1` from the battle's own angle, `TURN=2` turned round |
| `node tools/walk.mjs dir map "x,z,dist;x,z,dist"` | close looks at a place, as if walking round it |
| `python art/listen.py` | every noise and music layer measured: level, clipping, loop seam, and how much of it a phone's small speaker can play |
| `node tools/app.mjs tools/lessontest.mjs 320 150 0` | the first lesson, as told and by someone who taps elsewhere |
| `node tools/app.mjs tools/redrawtest.mjs 320 150 1` | every menu drawn anew at another quality, as on a phone that turns out to be slow |
| `node tools/viewtest.mjs [maps] [skip]` | whole battles with everything drawn, normal and hard; prints any error, and any figure that was thrown away and made again |
| `node tools/limits.mjs [quality]` | every shader against the least that a phone with WebGL 2 must offer |
| `node tools/foes.mjs`, `happen.mjs`, `raise.mjs` | enemies at work, what changes halfway, towers being built |
| `MAP=mine node tools/app.mjs tools/playtest.mjs 844 390 1` | a whole battle played by a pretend finger on the real page; counts taps that did not do what was meant |
| `node tools/app.mjs tools/lessontest.mjs 844 390 1` | the lesson, as told and then clumsily |
| `node tools/app.mjs tools/adapttest.mjs 844 390 x` | pretend phones, strong to weak: where the quality settles |
| `node tools/cost.mjs place [quality]` | triangles by kind in a heavy crowd |
| `node tools/film.mjs dir [names]` | picture after picture of people walking, fighting and falling in a real battle, so a frozen or sliding figure shows |
| `node tools/entrance.mjs dir [names]` | each boss's first seconds, as the camera shows them |
| `node tools/pool.mjs dir` | Rootwater's crossing in use: crocs, the turtle, the dam |
| `node tools/poster.mjs`, `edges.mjs`, `realm.mjs` | the pictures of each place, the far edges of a map, the world map |
| `tools/phone.html` on the live site | the live game at phone size with test buttons; `?n=2` two players, `?w=1440&h=810` a computer. "A good player" and "a bad player" play the live battle to its end, and any error shows under the buttons |

- `?dev` on the live page puts the game on `window.app`. Where a browser has no 3D it then runs with a still picture, so menus, taps, sound and co-op can still be tried.

## Quality

Four kinds of picture, picked by the device: 0 low, 1 medium (most phones), 2 high, 3 full. Settings has the same choice. Inside "auto" there are seven steps (`LV` in `src/app.js`): dots for each point of the screen, smooth edges, how often moving shadows are drawn, rounds of glow. The game looks at its frames once a second, goes down a step when they run late, and takes a step back if it did not help. The step is remembered for next time.

At medium 95 enemies cost 310,000 to 400,000 triangles and about 130 draw calls a frame (moving shadows, 32,000 of them, use an outline mesh of their own). Low draws fewer bushes, stones and small plants, and moving shadows every other frame.

Every shader is built by `Gfx.warm()` while the first page loads and one of each is kept for good (`Gfx.hold`). A new shader pair belongs in that list, or its first use will freeze a phone for a moment.
