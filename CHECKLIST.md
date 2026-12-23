# Parcastle checklist

Every single thing in Adrian's brief, plus what the best tower defense games have that this one would miss.
`[ ]` open · `[~]` built, not yet seen working in the live game · `[x]` seen working in the live game at adriantulabut5747.github.io/parcastle.
Nothing is done because the code is written. Scores live in `docs/ratings.md`, calls made without asking in `docs/decisions.md`, how to work on it in `docs/dev.md`.

## 0 · Setup

- [x] Repo `parcastle`, public, Pages on main / root, first page live
- [ ] CHECKLIST.md, docs/decisions.md, docs/research.md, docs/dev.md, docs/ratings.md in the repo
- [ ] Deep research of the real numbers (costs, waves, gold, damage, speeds) written down in docs/research.md
- [ ] Parcade read: CLAUDE.md, heroes, boss kits, files; the five skills
- [ ] Hourly check carries on from this file; off when finished
- [ ] Only the parcastle repo touched; no secret keys; no money

## 1 · Rules in his words

- [ ] Full 3D, looks expensive, looks like years of work, never cheap AI slop
- [ ] No gun anywhere; everyone unique
- [ ] Big round heads on people
- [ ] Every model, texture, icon and sound made here; unique and very detailed; nothing free or stock
- [ ] Shaders, texture, animation, physics, effects, realism, sfx, background music all at quality and optimised
- [ ] Kingdom Rush is a feel reference only: no copied names, towers, heroes, maps, art, sounds, logo
- [ ] Black and gold, no purple; UI like metal, gold and paper; no emoji, default fonts, plain boxes or generic gradients

## 2 · Platform and performance

- [ ] Phone held sideways with touch; upright phone still playable (page turns itself)
- [ ] Computer with a mouse, keyboard shortcuts too
- [ ] 3D diorama from above at an angle; pinch / scroll zoom, drag move, kept inside the map
- [ ] 60 fps aim with 80 enemies on a mid Android; numbers measured and noted
- [ ] Quality lowers itself on weak phones; can be set by hand
- [ ] Small first download, maps loaded when needed; size noted
- [ ] Saved on the device; no real money; works after a reload

## 3 · Rules of play

- [ ] Enemies walk the roads to the castle gate; 20 lives
- [ ] Fixed build spots; gold from kills
- [ ] Call the next wave early for bonus gold (and faster cooldowns)
- [ ] Tap a spot: ring of 6 towers, cost and range shown
- [ ] Tap a tower: upgrade, sell, set where its soldiers stand
- [ ] Buttons a thumb can hit (44 px or more)
- [ ] Pick 2 heroes; tap hero, tap ground, they run there and fight
- [ ] Heroes: normal attack, main skill, second skill, levels in battle, come back after falling
- [ ] Calls: reinforcements, rain of arrows
- [ ] HP, damage, armour, magic resistance, slow, stun, flying
- [ ] Every map run automatically hundreds of times; hard but fair; no single tower wins alone; results in docs/balance.md
- [ ] 5 maps x normal, hard challenge, endless
- [ ] 3 stars for losing almost no lives; stars buy permanent upgrades
- [ ] Two-player co-op by room code, one hero each, shared gold; a player dropping out and coming back handled
- [ ] Co-op only over Realtime broadcast on `parcastle-` channels, taps and orders only, a few a second
- [ ] 1x / 2x speed, pause
- [ ] Book of every tower, enemy and hero

## 4 · Screens

- [ ] Loading
- [ ] Home
- [ ] World map
- [ ] Hero select, heroes turning in 3D
- [ ] Battle HUD
- [ ] Pause
- [ ] Results (win and lose)
- [ ] Upgrades
- [ ] Book
- [ ] Settings
- [ ] Short first battle that teaches the game
- [ ] Co-op room

## 5 · Towers (each level clearly bigger and richer, built in front of you, people working, ropes and gears moving, own sound)

- [ ] Net Post: Ken's boys; nets slow groups, pull flyers down
- [ ] Net Post level 1: model, crew animation, attack, sound
- [ ] Net Post level 2: model, crew animation, attack, sound
- [ ] Net Post level 3: model, crew animation, attack, sound
- [ ] Rockslide (from Net Post): boulders down on the road; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Bear Net (from Net Post): holds the strongest enemy; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Trapper Camp: Emman; jaw traps on the road
- [ ] Trapper Camp level 1: model, crew animation, attack, sound
- [ ] Trapper Camp level 2: model, crew animation, attack, sound
- [ ] Trapper Camp level 3: model, crew animation, attack, sound
- [ ] Bear Den (from Trapper Camp): a bear charges down the road; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Snare Line (from Trapper Camp): rope snares across the road; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Barracks: Parcademy soldiers; three block the road
- [ ] Barracks level 1: model, crew animation, attack, sound
- [ ] Barracks level 2: model, crew animation, attack, sound
- [ ] Barracks level 3: model, crew animation, attack, sound
- [ ] Shield Wall (from Barracks): locked shields; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Fan Girls (from Barracks): fans fly out and come back; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Moss Shrine: Bourbon; boulders
- [ ] Moss Shrine level 1: model, crew animation, attack, sound
- [ ] Moss Shrine level 2: model, crew animation, attack, sound
- [ ] Moss Shrine level 3: model, crew animation, attack, sound
- [ ] Little Ones (from Moss Shrine): baby mossbacks roll into the crowd; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Root Hands (from Moss Shrine): roots hold them; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Cog Tower: William, no gun; bouncing cogs
- [ ] Cog Tower level 1: model, crew animation, attack, sound
- [ ] Cog Tower level 2: model, crew animation, attack, sound
- [ ] Cog Tower level 3: model, crew animation, attack, sound
- [ ] Storm Coil (from Cog Tower): chain lightning; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] The Kennel (from Cog Tower): hounds; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Ink Lantern: Calli; magic that ignores armour
- [ ] Ink Lantern level 1: model, crew animation, attack, sound
- [ ] Ink Lantern level 2: model, crew animation, attack, sound
- [ ] Ink Lantern level 3: model, crew animation, attack, sound
- [ ] Grimoire (from Ink Lantern): the fallen get up as ink and fight for you; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Crow Roost (from Ink Lantern): Shade; crows hunt flyers; model, crew animation, attack, effect, sound, 2 skills to buy
- [ ] Shield Wall, Fan Girls and level 1-3 soldiers: walk, fight, die, come back
- [ ] Build animation, upgrade animation, sell animation
- [ ] Range ring; next level's range shown before you buy
- [ ] Target choice (first, strong, flying) on each tower

## 6 · Heroes (own look, walk, idle, attack, casts, death, voice-like sounds, portrait)

- [ ] Sniper: long black crossbow; recognisable from Parcade; run, idle, fall, come back
- [ ] Sniper: Long Shot: one bolt through everyone on the road
- [ ] Sniper second skill: Ricochet Bolt
- [ ] Ken the Trapper: rope and net; recognisable from Parcade; run, idle, fall, come back
- [ ] Ken the Trapper: Snare Net: holds a whole group
- [ ] Ken the Trapper second skill: Rockslide
- [ ] Emman the Poacher: felling axe, bearskin; recognisable from Parcade; run, idle, fall, come back
- [ ] Emman the Poacher: Bear Trap: up to 3 wait on the road
- [ ] Emman the Poacher second skill: Loose the Bear
- [ ] Bourbon: old hermit in moss and wool; recognisable from Parcade; run, idle, fall, come back
- [ ] Bourbon: Earth Wall: closes the road until broken
- [ ] Bourbon second skill: Stone Spikes
- [ ] Harry the Angler: rod with the lantern, yellow oilskin; recognisable from Parcade; run, idle, fall, come back
- [ ] Harry the Angler: Reel In: hooks the front runner and drags them all the way back
- [ ] Harry the Angler second skill: Flood Tide
- [ ] Shade: iron mask, crow, feather cloak; recognisable from Parcade; run, idle, fall, come back
- [ ] Shade: Vanish: unseen, then one huge strike on the strongest
- [ ] Shade second skill: Murder of Crows
- [ ] William the Mechanic: wrench, goggles, Greg in the pouch; recognisable from Parcade; run, idle, fall, come back
- [ ] William the Mechanic: Good Dog: Greg chases runners
- [ ] William the Mechanic second skill: Overclock: boosts a tower
- [ ] Mae the Canopy: red ponytail, jade dress, umbrella; recognisable from Parcade; run, idle, fall, come back
- [ ] Mae the Canopy: Canopy Step: umbrella to any spot, lands spinning
- [ ] Mae the Canopy second skill: Parasol Throw
- [ ] Kalpe the Ninja: straw hat, navy coat, long blade; recognisable from Parcade; run, idle, fall, come back
- [ ] Kalpe the Ninja: Smoke Step: a log takes the hit, he cuts the whole line
- [ ] Kalpe the Ninja second skill: Caltrops
- [ ] Calli the Dusk: black hair, red glasses, brush; recognisable from Parcade; run, idle, fall, come back
- [ ] Calli the Dusk: Ink Tide: floods the road, slow and weaker
- [ ] Calli the Dusk second skill: Ink Slip
- [ ] King Henry: designed here: crown, great beard, trident sceptre of the falls; recognisable from Parcade; run, idle, fall, come back
- [ ] King Henry: Cataract: a waterfall runs down the road
- [ ] King Henry second skill: Royal Guard
- [ ] Hero levels 1 to 10 in a battle, felt in size of hits
- [ ] Respawn timer on the portrait

## 7 · Enemies (own body, walk, attack, death, trick, sound)

- [ ] Masked runner: fast
- [ ] Masked swordsman: dodges the first hit with smoke
- [ ] Trapper: snares your soldiers
- [ ] Kennelman: lets go two hounds
- [ ] Hound: fast pack
- [ ] Monkey: steals gold and runs back with it
- [ ] Croc: swims under part of the road, cannot be hit there
- [ ] Swiftlet: fast flyer
- [ ] Dust moth: slow flyer, its dust blinds towers
- [ ] Goat: charges through soldiers
- [ ] Shield man: blocks from the front, guards those behind
- [ ] Lantern bearer: heals
- [ ] Brute in armour: slow, huge, heavy hits
- [ ] Powder mule / sapper (own idea): breaks a tower for a while if it gets through
- [ ] Drummer (own idea): everyone near walks faster
- [ ] Mudback toad (own idea): swallows a soldier
- [ ] Miner (own idea): digs under your soldiers
- [ ] Ink wisp (own idea): only magic resistant, splits in two
- [ ] Different deaths: fall back, spin, crumple, fly, splash, turn to ink
- [ ] Big crowds stay smooth

## 8 · Bosses (entrance, warnings before each big attack, own way to beat you)

- [ ] Big Juno: throws soldiers aside
- [ ] Old Snapper: a hill that gets up; swims, crushes, snaps
- [ ] Otto the Foreman: glowing hammer knocks out towers
- [ ] Vesper the Moth Queen: flies, puts out the lights
- [ ] The Boiler: William's machine gone wild; steam, grinder, overheats

## 9 · Maps (own light, weather, music, road shape, something alive to tap, something that changes halfway)

- [ ] Larchfall: mountain village at sunrise; tap: the village bell / hay cart; halfway: the sun comes up and an avalanche opens a second road
- [ ] Larchfall normal: 12+ waves, boss, 3 stars
- [ ] Larchfall hard challenge
- [ ] Larchfall endless, best wave kept
- [ ] Rootwater: jungle river, waterfalls, rain; tap: hippo-sized log jam / river; halfway: the river rises
- [ ] Rootwater normal: 12+ waves, boss, 3 stars
- [ ] Rootwater hard challenge
- [ ] Rootwater endless, best wave kept
- [ ] The Mine: tunnels, lanterns, carts across the road; tap: the cart lever; halfway: a cave-in moves the road
- [ ] The Mine normal: 12+ waves, boss, 3 stars
- [ ] The Mine hard challenge
- [ ] The Mine endless, best wave kept
- [ ] Lantern Row: night festival town, wet streets, fireworks; tap: the fireworks; halfway: the lights go out street by street
- [ ] Lantern Row normal: 12+ waves, boss, 3 stars
- [ ] Lantern Row hard challenge
- [ ] Lantern Row endless, best wave kept
- [ ] Storm Keep: castle bridge under King Henry's palace on the great falls, lightning; tap: the lightning rod; halfway: the bridge breaks
- [ ] Storm Keep normal: 12+ waves, boss, 3 stars
- [ ] Storm Keep hard challenge
- [ ] Storm Keep endless, best wave kept
- [ ] Cliffs, moving water, wind in trees, chimney smoke, birds, villagers, day and weather on every map
- [ ] Nothing flat; no empty backgrounds

## 10 · Light, materials, effects, animation

- [ ] Sun, soft shadows, sky light, baked shade, fog with depth, colour grade per map
- [ ] Materials with grain and wear: wood, stone, thatch, cloth, wool, leather, fur, metal, gold, skin, moss, snow, paper
- [ ] No visible tile repeats, no plastic shine
- [ ] Arrows and boulders arc and land with weight
- [ ] Dust, sparks, splashes, smoke, embers, leaves, ink, water
- [ ] Feet planted, arms bend, weapons in hands
- [ ] Camera shake and hit-stop kept small

## 11 · Sound and music

- [ ] Music per map that grows with the waves
- [ ] Boss music per boss
- [ ] Menu music
- [ ] Loops of a minute or more that don't tire
- [ ] A sound for every tower, hit, enemy, hero, skill, button
- [ ] Many at once never tiring: variation, limits, distance
- [ ] Music and sound sliders

## 12 · What the best tower defense games have (added)

- [ ] Next wave shown before it comes: who and how many
- [ ] A card the first time a new enemy comes
- [ ] Tap an enemy: HP, armour, trick
- [ ] Gold flying up from kills; lives lost shown
- [ ] Skill cooldowns readable at a glance
- [ ] Confirm on big buys so a slip of the thumb costs nothing (tap twice)
- [ ] Full refund for a tower sold right after building
- [ ] Restart, leave
- [ ] Medals (achievements) earned by playing
- [ ] Tips while loading
- [ ] Colour-blind safe marks (shape as well as colour)
- [ ] Endless best wave and score
- [ ] Two final forms compared before you choose
- [ ] Auto-pause when the tab or phone goes away
- [ ] Idle villagers cheer, run, hide
- [ ] Text big enough on a phone

## 13 · Cheap signs, fixed on sight

- [ ] Sliding feet
- [ ] Stiff arms
- [ ] Weapon not in the hand
- [ ] Floating with no shadow
- [ ] Parts through each other
- [ ] Plain colours
- [ ] Plastic shine
- [ ] Same face or animation twice
- [ ] Repeated tiles
- [ ] Empty backgrounds
- [ ] Text over the action
- [ ] Small buttons
- [ ] Beeps
- [ ] Music loop of seconds

## 14 · The loop

- [ ] Map 1 with 3 towers, 2 heroes, 6 enemies and its boss at a very high level, live
- [ ] The rest to that same level
- [ ] Played live at phone size and computer size, won and lost, every round
- [ ] /rate from nothing every round, flaws listed, under 9 fixed or rebuilt
- [ ] Two full rounds in a row with nothing new
