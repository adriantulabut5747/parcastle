# Parcastle checklist

Every single thing in Adrian's brief, plus what the best tower defense games have that this one would miss.
`[ ]` open · `[~]` done, and seen in pictures drawn by the game's own code or passed in its own tests, but not yet watched on a real phone · `[x]` seen working on the live page at adriantulabut5747.github.io/parcastle.
The browser used during the night has no 3D. So everything that is a button, a screen, a rule or a sound file could be tried live, and everything that is a 3D picture could only be drawn here, by the same code. That is what `[~]` means. Nothing is ticked because the code is written. Scores live in `docs/ratings.md`, calls made without asking in `docs/decisions.md`, how to work on it in `docs/dev.md`.

## 0 · Setup

- [x] Repo `parcastle`, public, Pages on main / root, first page live
- [x] CHECKLIST.md, docs/decisions.md, docs/research.md, docs/dev.md, docs/ratings.md in the repo
- [x] Deep research of the real numbers (costs, waves, gold, damage, speeds) written down in docs/research.md
- [x] Parcade read: CLAUDE.md, heroes, boss kits, files; the five skills
- [~] Hourly check carries on from this file; it turns itself off when the final report says the game is finished
- [x] Only the parcastle repo touched; no secret keys; no money

## 1 · Rules in his words

- [~] Full 3D, looks expensive, looks like years of work, never cheap AI slop
- [x] No gun anywhere; everyone unique
- [~] Big round heads on people
- [~] Every model, texture, icon and sound made here; unique and very detailed; nothing free or stock
- [~] Shaders, texture, animation, physics, effects, realism, sfx, background music all at quality and optimised
- [x] Kingdom Rush is a feel reference only: no copied names, towers, heroes, maps, art, sounds, logo
- [x] Black and gold, no purple; UI like metal, gold and paper; no emoji, default fonts, plain boxes or generic gradients

## 2 · Platform and performance

- [x] Phone held sideways with touch; upright phone still playable (page turns itself)
- [x] Computer with a mouse, keyboard shortcuts too
- [~] 3D diorama from above at an angle; pinch / scroll zoom, drag move, kept inside the map
- [~] 60 fps aim with 80 enemies on a mid Android: 84 to 95 enemies cost about 310,000 to 400,000 triangles a frame at a phone's setting, and the game's own work half a millisecond, measured here; not measured on a phone
- [~] Quality lowers itself on weak phones; can be set by hand
- [x] Small first download, maps loaded when needed: the menu opens after 4.7 MB on a phone, sound and music (2.4 MB) come in behind it
- [x] Saved on the device; no real money; works after a reload

## 3 · Rules of play

- [x] Enemies walk the roads to the castle gate; 20 lives
- [x] Fixed build spots; gold from kills
- [x] Call the next wave early for bonus gold (and faster cooldowns)
- [x] Tap a spot: ring of 6 towers, cost and range shown
- [x] Tap a tower: upgrade, sell, set where its soldiers stand
- [x] Buttons a thumb can hit (44 px or more)
- [x] Pick 2 heroes; tap hero, tap ground, they run there and fight
- [x] Heroes: normal attack, main skill, second skill, levels in battle, come back after falling
- [x] Calls: reinforcements, rain of arrows
- [~] HP, damage, armour, magic resistance, slow, stun, flying
- [x] Every map run automatically hundreds of times; hard but fair; no single tower wins alone; results in docs/balance.md
- [x] 5 maps x normal, hard challenge, endless
- [x] 3 stars for losing almost no lives; stars buy permanent upgrades
- [x] Two-player co-op by room code, one hero each, shared gold; a player dropping out and coming back handled
- [x] Co-op only over Realtime broadcast on `parcastle-` channels, taps and orders only, a few a second
- [x] 1x / 2x speed, pause
- [x] Book of every tower, enemy and hero

## 4 · Screens

- [x] Loading
- [x] Home
- [x] World map
- [~] Hero select, heroes turning in 3D
- [x] Battle HUD
- [x] Pause
- [x] Results (win and lose)
- [x] Upgrades
- [x] Book
- [x] Settings
- [x] Short first battle that teaches the game
- [x] Co-op room

## 5 · Towers (each level clearly bigger and richer, built in front of you, people working, ropes and gears moving, own sound)

- [~] Net Post: Ken's boys; nets slow groups, pull flyers down
- [~] Net Post level 1: model, crew animation, attack, sound
- [~] Net Post level 2: model, crew animation, attack, sound
- [~] Net Post level 3: model, crew animation, attack, sound
- [~] Rockslide (from Net Post): boulders down on the road; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Bear Net (from Net Post): holds the strongest enemy; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Trapper Camp: Emman; jaw traps on the road
- [~] Trapper Camp level 1: model, crew animation, attack, sound
- [~] Trapper Camp level 2: model, crew animation, attack, sound
- [~] Trapper Camp level 3: model, crew animation, attack, sound
- [~] Bear Den (from Trapper Camp): a bear charges down the road; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Snare Line (from Trapper Camp): rope snares across the road; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Barracks: Parcademy soldiers; three block the road
- [~] Barracks level 1: model, crew animation, attack, sound
- [~] Barracks level 2: model, crew animation, attack, sound
- [~] Barracks level 3: model, crew animation, attack, sound
- [~] Shield Wall (from Barracks): locked shields; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Fan Girls (from Barracks): fans fly out and come back; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Moss Shrine: Bourbon; boulders
- [~] Moss Shrine level 1: model, crew animation, attack, sound
- [~] Moss Shrine level 2: model, crew animation, attack, sound
- [~] Moss Shrine level 3: model, crew animation, attack, sound
- [~] Little Ones (from Moss Shrine): baby mossbacks roll into the crowd; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Root Hands (from Moss Shrine): roots hold them; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Cog Tower: William, no gun; bouncing cogs
- [~] Cog Tower level 1: model, crew animation, attack, sound
- [~] Cog Tower level 2: model, crew animation, attack, sound
- [~] Cog Tower level 3: model, crew animation, attack, sound
- [~] Storm Coil (from Cog Tower): chain lightning; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] The Kennel (from Cog Tower): hounds; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Ink Lantern: Calli; magic that ignores armour
- [~] Ink Lantern level 1: model, crew animation, attack, sound
- [~] Ink Lantern level 2: model, crew animation, attack, sound
- [~] Ink Lantern level 3: model, crew animation, attack, sound
- [~] Grimoire (from Ink Lantern): the fallen get up as ink and fight for you; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Crow Roost (from Ink Lantern): Shade; crows hunt flyers; model, crew animation, attack, effect, sound, 2 skills to buy
- [~] Shield Wall, Fan Girls and level 1-3 soldiers: walk, fight, die, come back
- [~] Build animation, upgrade animation, sell animation
- [~] Range ring; next level's range shown before you buy
- [x] Target choice (first, strong, flying) on each tower

## 6 · Heroes (own look, walk, idle, attack, casts, death, voice-like sounds, portrait)

- [~] Sniper: long black crossbow; recognisable from Parcade; run, idle, fall, come back
- [~] Sniper: Long Shot: one bolt through everyone on the road
- [~] Sniper second skill: Ricochet Bolt
- [~] Ken the Trapper: rope and net; recognisable from Parcade; run, idle, fall, come back
- [~] Ken the Trapper: Snare Net: holds a whole group
- [~] Ken the Trapper second skill: Rockslide
- [~] Emman the Poacher: felling axe, bearskin; recognisable from Parcade; run, idle, fall, come back
- [~] Emman the Poacher: Bear Trap: up to 3 wait on the road
- [~] Emman the Poacher second skill: Loose the Bear
- [~] Bourbon: old hermit in moss and wool; recognisable from Parcade; run, idle, fall, come back
- [~] Bourbon: Earth Wall: closes the road until broken
- [~] Bourbon second skill: Stone Spikes
- [~] Harry the Angler: rod with the lantern, yellow oilskin; recognisable from Parcade; run, idle, fall, come back
- [~] Harry the Angler: Reel In: hooks the front runner and drags them all the way back
- [~] Harry the Angler second skill: Flood Tide
- [~] Shade: iron mask, crow, feather cloak; recognisable from Parcade; run, idle, fall, come back
- [~] Shade: Vanish: unseen, then one huge strike on the strongest
- [~] Shade second skill: Murder of Crows
- [~] William the Mechanic: wrench, goggles, Greg in the pouch; recognisable from Parcade; run, idle, fall, come back
- [~] William the Mechanic: Good Dog: Greg chases runners
- [~] William the Mechanic second skill: Overclock: boosts a tower
- [~] Mae the Canopy: red ponytail, jade dress, umbrella; recognisable from Parcade; run, idle, fall, come back
- [~] Mae the Canopy: Canopy Step: umbrella to any spot, lands spinning
- [~] Mae the Canopy second skill: Parasol Throw
- [~] Kalpe the Ninja: straw hat, navy coat, long blade; recognisable from Parcade; run, idle, fall, come back
- [~] Kalpe the Ninja: Smoke Step: a log takes the hit, he cuts the whole line
- [~] Kalpe the Ninja second skill: Caltrops
- [~] Calli the Dusk: black hair, red glasses, brush; recognisable from Parcade; run, idle, fall, come back
- [~] Calli the Dusk: Ink Tide: floods the road, slow and weaker
- [~] Calli the Dusk second skill: Ink Slip
- [~] King Henry: designed here: crown, great beard, trident sceptre of the falls; recognisable from Parcade; run, idle, fall, come back
- [~] King Henry: Cataract: a waterfall runs down the road
- [~] King Henry second skill: Royal Decree, everyone near him is healed and strikes harder
- [~] Hero levels 1 to 10 in a battle, felt in size of hits
- [x] Respawn timer on the portrait

## 7 · Enemies (own body, walk, attack, death, trick, sound)

- [~] Masked runner: fast
- [~] Masked swordsman: dodges the first hit with smoke
- [~] Trapper: snares your soldiers
- [~] Kennelman: lets go two hounds
- [~] Hound: fast pack
- [~] Monkey: steals gold and runs back with it
- [~] Croc: swims under part of the road, cannot be hit there
- [~] Swiftlet: fast flyer
- [~] Dust moth: slow flyer, its dust blinds towers
- [~] Goat: charges through soldiers
- [~] Shield man: blocks from the front, guards those behind
- [~] Lantern bearer: heals
- [~] Brute in armour: slow, huge, heavy hits
- [~] Powder mule / sapper (own idea): breaks a tower for a while if it gets through
- [~] Drummer (own idea): everyone near walks faster
- [~] Mudback toad (own idea): swallows a soldier
- [~] Miner (own idea): digs under your soldiers
- [~] Ink wisp (own idea): only magic resistant, splits in two
- [~] Different deaths: fall back, spin, crumple, fly, splash, turn to ink
- [~] Big crowds stay smooth

## 8 · Bosses (entrance, warnings before each big attack, own way to beat you)

- [~] Big Juno: throws soldiers aside
- [~] Old Snapper: a hill that gets up; swims, crushes, snaps
- [~] Otto the Foreman: glowing hammer knocks out towers
- [~] Vesper the Moth Queen: flies, puts out the lights
- [~] The Boiler: William's machine gone wild; steam, grinder, overheats

## 9 · Maps (own light, weather, music, road shape, something alive to tap, something that changes halfway)

- [~] Larchfall: mountain village at sunrise; tap: the village bell; halfway: the sun clears the ridge and the high pass opens
- [x] Larchfall normal: 12+ waves, boss, 3 stars
- [x] Larchfall hard challenge
- [x] Larchfall endless, best wave kept
- [~] Rootwater: jungle river, waterfalls, rain; tap: the dam; halfway: the river rises and a south road opens
- [x] Rootwater normal: 12+ waves, boss, 3 stars
- [x] Rootwater hard challenge
- [x] Rootwater endless, best wave kept
- [~] The Mine: tunnels, lanterns, carts across the road; tap: the cart lever; halfway: the west wall comes down
- [x] The Mine normal: 12+ waves, boss, 3 stars
- [x] The Mine hard challenge
- [x] The Mine endless, best wave kept
- [~] Lantern Row: night festival town, wet streets, fireworks; tap: the rockets; halfway: rain and wind put the lamps out
- [x] Lantern Row normal: 12+ waves, boss, 3 stars
- [x] Lantern Row hard challenge
- [x] Lantern Row endless, best wave kept
- [~] Storm Keep: castle bridge under King Henry's palace on the great falls, lightning; tap: the lightning rod; halfway: the storm breaks and the west road opens
- [x] Storm Keep normal: 12+ waves, boss, 3 stars
- [x] Storm Keep hard challenge
- [x] Storm Keep endless, best wave kept
- [~] Cliffs, moving water, wind in trees, chimney smoke, birds, villagers, day and weather on every map
- [~] Nothing flat; no empty backgrounds

## 10 · Light, materials, effects, animation

- [~] Sun, soft shadows, sky light, baked shade, fog with depth, colour grade per map
- [~] Materials with grain and wear: wood, stone, thatch, cloth, wool, leather, fur, metal, gold, skin, moss, snow, paper
- [~] No visible tile repeats, no plastic shine
- [~] Arrows and boulders arc and land with weight
- [~] Dust, sparks, splashes, smoke, embers, leaves, ink, water
- [~] Feet planted, arms bend, weapons in hands
- [~] Camera shake and hit-stop kept small

## 11 · Sound and music

- [~] Music per map that grows with the waves
- [~] Boss music per boss
- [~] Menu music
- [~] Loops of a minute or more that don't tire
- [~] A sound for every tower, hit, enemy, hero, skill, button
- [~] Many at once never tiring: variation, limits, distance
- [x] Music and sound sliders

## 12 · What the best tower defense games have (added)

- [x] Next wave shown before it comes: who and how many
- [x] A card the first time a new enemy comes
- [x] Tap an enemy: HP, armour, trick
- [x] Gold flying up from kills; lives lost shown
- [x] Skill cooldowns readable at a glance
- [x] One tap builds and upgrades; only selling asks twice, and a tower sold right after building gives everything back
- [~] Full refund for a tower sold right after building
- [x] Restart, leave
- [x] Medals (achievements) earned by playing
- [x] Tips while loading
- [~] Colour-blind safe marks (shape as well as colour)
- [x] Endless best wave and score
- [x] Two final forms compared before you choose
- [~] Auto-pause when the tab or phone goes away
- [~] Idle villagers cheer, run, hide
- [x] Text big enough on a phone

## 12b · Playable (added after Adrian said it did not feel so)

- [~] Every plot on all five places builds with two clumsy taps
- [~] Whole battles won by a pretend finger alone, 0 to 4 taps missed
- [x] The lesson names every tap, never goes back, and ends on a page of its own
- [~] Heroes stay picked, and can be drawn out of their picture onto the road
- [~] A skill pressed too early waits for someone to hit
- [~] No wait longer than about five seconds with an empty road
- [x] The build ring says what each tower is for, in two or three words
- [x] Hints for flyers, armour and gold lying unused, until a place is won
- [~] No freeze when a skill is first used or a screen changes: everything is built while the first page loads
- [~] Watches its own speed and gives up what costs most, a step a second
- [ ] Played by a person on a real Android phone

## 13 · Cheap signs, fixed on sight

- [~] Sliding feet
- [~] Stiff arms
- [~] Weapon not in the hand
- [~] Floating with no shadow
- [~] Parts through each other
- [~] Plain colours
- [~] Plastic shine
- [~] Same face or animation twice
- [~] Repeated tiles
- [~] Empty backgrounds
- [x] Text over the action
- [x] Small buttons
- [~] Beeps
- [~] Music loop of seconds

## 14 · The loop

- [~] Map 1 with 3 towers, 2 heroes, 6 enemies and its boss at a very high level, live
- [~] The rest to that same level
- [x] Played live at phone size and computer size, won and lost, every round
- [~] /rate from nothing every round, flaws listed, under 9 fixed or rebuilt
- [ ] Two full rounds in a row with nothing new (not reached: each close look still found something small; everything found is fixed, see docs/ratings.md)
