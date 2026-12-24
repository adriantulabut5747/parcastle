// Every number in the game. Lengths are road units (a grown man is about 1.2), times are seconds. Where the scale comes from: docs/research.md.
const POW = 1.5, TRIM = { net: .82, trap: 1.3, bar: 1.15, moss: 1.25, cog: .87, ink: .96 }, up = (v, t = 1) => (Array.isArray(v) ? v.map((q) => Math.round(q * POW * t)) : Math.round(v * POW * t)); // one dial for how hard all towers hit
const T = (o) => { for (const l of [...o.lv, o.a, o.b]) for (const k of ['dmg', 'slideDmg', 'bearDmg', 'babyDmg', 'dogDmg', 'fanDmg', 'crowDmg', 'lineDmg', 'rootDps', 'holdDps', 'hp', 'dogHp']) if (l[k] !== undefined) l[k] = up(l[k], TRIM[o.kind]); return o; };
// ---------------------------------------------------------------- towers. lv[0..2] are the three levels, then two final forms (a, b)
export const TOWERS = {
  net: T({ name: 'Net Post', who: "Ken's boys", role: 'Slows groups, pulls flyers down', short: 'slows groups', air: 1, kind: 'net', dmgType: 'phys',
    lv: [{ cost: 70, dmg: [4, 7], cd: 1.35, r: 5.2, slow: .26, slowT: 1.4, area: .8, down: 1.6 }, { cost: 100, dmg: [7, 11], cd: 1.25, r: 5.6, slow: .31, slowT: 1.6, area: .95, down: 2 }, { cost: 150, dmg: [11, 17], cd: 1.15, r: 6.0, slow: .36, slowT: 1.7, area: 1.1, down: 2.4 }],
    a: { id: 'rockslide', name: 'Rockslide', role: 'Boulders roll down the road', cost: 230, dmg: [14, 22], cd: 1.25, r: 6.2, slow: .36, slowT: 1.7, area: 1.1, down: 2.4, slideCd: 12, slideN: 2, slideDmg: [20, 30], sk: [{ id: 'more', name: 'Fuller Crib', text: 'One more boulder each time', cost: [150, 150], max: 2 }, { id: 'heavy', name: 'Heavier Stone', text: 'Boulders hit 35% harder and stun', cost: [160, 160], max: 2 }] },
    b: { id: 'bearnet', name: 'Bear Net', role: 'Holds the strongest enemy', cost: 230, dmg: [16, 25], cd: 1.1, r: 6.4, slow: .4, slowT: 1.9, area: 1.2, down: 3, holdCd: 8, holdT: 3, holdDps: 21, sk: [{ id: 'barb', name: 'Barbed Cord', text: 'The held enemy bleeds 14 more a second', cost: [150, 150], max: 2 }, { id: 'wide', name: 'Second Net', text: 'Also holds the next strongest', cost: [220], max: 1 }] } }),
  trap: T({ name: 'Trapper Camp', who: 'Emman', role: 'Lays jaw traps on the road', short: 'traps on the road', air: 0, kind: 'trap', dmgType: 'phys',
    lv: [{ cost: 90, dmg: [38, 52], cd: 4.2, r: 4.6, n: 3, hold: .8 }, { cost: 130, dmg: [70, 95], cd: 3.8, r: 4.9, n: 4, hold: 1 }, { cost: 190, dmg: [115, 155], cd: 3.4, r: 5.2, n: 5, hold: 1.2 }],
    a: { id: 'bearden', name: 'Bear Den', role: 'A bear charges down the road', cost: 280, dmg: [130, 170], cd: 3.4, r: 5.4, n: 5, hold: 1.2, bearCd: 13, bearDmg: [110, 150], bearRun: 13, sk: [{ id: 'old', name: 'Old Scar', text: 'The bear hits 40% harder', cost: [170, 170], max: 2 }, { id: 'far', name: 'Long Chain', text: 'She runs further and comes sooner', cost: [180], max: 1 }] },
    b: { id: 'snare', name: 'Snare Line', role: 'Ropes across the road trip everyone', cost: 250, dmg: [120, 160], cd: 3.4, r: 5.4, n: 4, hold: 1.2, lineCd: 6, lineT: 5, lineDmg: 26, lineHold: 1.1, sk: [{ id: 'whip', name: 'Whip Trees', text: 'Small ones are thrown back down the road', cost: [180], max: 1 }, { id: 'wire', name: 'Waxed Cord', text: 'Lines hurt 60% more and last longer', cost: [140, 140], max: 2 }] } }),
  bar: T({ name: 'Barracks', who: 'Parcademy soldiers', role: 'Three soldiers block the road', short: 'blocks the road', air: 0, kind: 'bar', dmgType: 'phys',
    lv: [{ cost: 70, dmg: [3, 5], cd: 1.1, r: 4.6, hp: 55, arm: 0, back: 10 }, { cost: 110, dmg: [6, 10], cd: 1.05, r: 4.8, hp: 95, arm: .15, back: 10 }, { cost: 160, dmg: [11, 16], cd: 1, r: 5, hp: 150, arm: .3, back: 9 }],
    a: { id: 'shield', name: 'Shield Wall', role: 'Locked shields that will not move', cost: 230, dmg: [14, 21], cd: 1.05, r: 5.2, hp: 260, arm: .5, back: 9, sk: [{ id: 'bash', name: 'Shield Bash', text: 'Blows can stun for a second', cost: [130, 130], max: 2 }, { id: 'lock', name: 'Locked Rim', text: 'Side by side they take a third less', cost: [180], max: 1 }] },
    b: { id: 'fans', name: 'Fan Girls', role: 'Steel fans that fly out and come back', cost: 230, dmg: [15, 24], cd: 1, r: 5.6, hp: 170, arm: .15, back: 8, fanR: 4.2, fanCd: 1.9, fanDmg: [20, 30], air: 1, sk: [{ id: 'twin', name: 'Twin Fans', text: 'Fans cut deeper on both passes', cost: [150, 150], max: 2 }, { id: 'petal', name: 'Petal Step', text: 'They slip four blows in ten', cost: [170], max: 1 }] } }),
  moss: T({ name: 'Moss Shrine', who: 'Bourbon', role: 'Boulders that burst on groups', short: 'bursts on crowds', air: 0, kind: 'moss', dmgType: 'phys',
    lv: [{ cost: 125, dmg: [14, 24], cd: 2.9, r: 5.6, area: 1.35 }, { cost: 200, dmg: [32, 52], cd: 2.8, r: 6, area: 1.45 }, { cost: 300, dmg: [55, 88], cd: 2.7, r: 6.4, area: 1.6 }],
    a: { id: 'little', name: 'Little Ones', role: 'Baby mossbacks roll into the crowd', cost: 375, dmg: [70, 110], cd: 2.7, r: 6.6, area: 1.65, babyCd: 6, babyN: 2, babyDmg: [60, 85], sk: [{ id: 'third', name: 'Another One', text: 'One more little one each time', cost: [220, 220], max: 2 }, { id: 'head', name: 'Hard Heads', text: 'Whoever they hit is dazed for longer', cost: [180], max: 1 }] },
    b: { id: 'roots', name: 'Root Hands', role: 'Hands of root hold them where they stand', cost: 350, dmg: [65, 100], cd: 2.7, r: 6.6, area: 1.6, rootCd: 6.5, rootN: 4, rootT: 1.9, rootDps: 26, sk: [{ id: 'deep', name: 'Deeper Roots', text: 'Two more are held each time', cost: [190, 190], max: 2 }, { id: 'thorn', name: 'Thorns', text: 'Held ones bleed twice as fast', cost: [200], max: 1 }] } }),
  cog: T({ name: 'Cog Tower', who: 'William', role: 'Cogs that bounce from one to the next', short: 'fast, hits flyers', air: 1, kind: 'cog', dmgType: 'phys',
    lv: [{ cost: 90, dmg: [7, 11], cd: 1.55, r: 5.4, n: 2 }, { cost: 140, dmg: [13, 19], cd: 1.45, r: 5.8, n: 3 }, { cost: 210, dmg: [21, 30], cd: 1.4, r: 6.2, n: 4 }],
    a: { id: 'coil', name: 'Storm Coil', role: 'Lightning that jumps along the line', cost: 330, dmg: [36, 57], cd: 1.95, r: 6.4, n: 4, dmgType: 'storm', sk: [{ id: 'over', name: 'Overcharge', text: 'Every fourth bolt is double and stuns', cost: [200], max: 1 }, { id: 'reach', name: 'Longer Arc', text: 'Two more enemies in the chain', cost: [170, 170], max: 2 }] },
    b: { id: 'kennel', name: 'The Kennel', role: 'Hounds that hunt down the road', cost: 290, dmg: [25, 36], cd: 1.4, r: 6.2, n: 4, dogs: 3, dogHp: 130, dogDmg: [11, 17], dogCd: .8, dogR: 7.5, back: 9, sk: [{ id: 'pack', name: 'Fourth Hound', text: 'One more in the pack', cost: [200], max: 1 }, { id: 'jaw', name: 'Steel Collar', text: 'Hounds bite harder and last longer', cost: [150, 150], max: 2 }] } }),
  ink: T({ name: 'Ink Lantern', who: 'Calli', role: 'Magic that armour cannot stop', short: 'beats armour', air: 1, kind: 'ink', dmgType: 'magic',
    lv: [{ cost: 100, dmg: [11, 19], cd: 1.6, r: 5.2 }, { cost: 160, dmg: [27, 45], cd: 1.55, r: 5.6 }, { cost: 240, dmg: [48, 78], cd: 1.5, r: 6 }],
    a: { id: 'grim', name: 'Grimoire', role: 'The fallen rise as ink and fight for you', cost: 310, dmg: [66, 108], cd: 1.45, r: 6.4, rise: .45, riseHp: .5, riseT: 16, riseMax: 4, sk: [{ id: 'deep', name: 'Deeper Ink', text: 'They rise more often and stronger', cost: [190, 190], max: 2 }, { id: 'curse', name: 'Black Verse', text: 'Bolts strip a third of magic resistance', cost: [180], max: 1 }] },
    b: { id: 'crow', name: 'Crow Roost', role: 'Crows that hunt flyers', cost: 290, dmg: [58, 92], cd: 1.45, r: 6.4, crows: 3, crowDmg: [34, 50], crowCd: 1.3, crowR: 8, sk: [{ id: 'murder', name: 'More Crows', text: 'One more crow', cost: [170, 170], max: 2 }, { id: 'blind', name: 'At the Eyes', text: 'Pecked ones miss half their blows', cost: [160], max: 1 }] } }),
};
export const TOWER_ORDER = ['bar', 'net', 'ink', 'trap', 'cog', 'moss'];
// ---------------------------------------------------------------- enemies
const E = (name, hp, sp, dmg, cd, gold, o = {}) => ({ name, hp, sp, dmg, cd, gold: Math.round(gold * (o.boss ? 1 : 1.65)), arm: 0, mr: 0, lives: 1, r: .32, ...o });
export const ENEMIES = {
  runner: E('Masked Runner', 30, 1.85, [2, 4], .9, 4, { text: 'Quick and thin. Many at once.' }),
  sword: E('Masked Swordsman', 95, 1.25, [6, 10], 1.1, 9, { smoke: 1, text: 'The first blow finds only smoke.' }),
  trapper: E('Night Trapper', 130, 1.1, [6, 10], 1.2, 13, { snare: 6, snareR: 3.2, text: 'Throws a snare on one of your soldiers.' }),
  kennel: E('Kennelman', 190, 1.0, [8, 14], 1.2, 17, { dogs: 2, text: 'Lets two hounds off the lead when he is hurt or stopped.' }),
  hound: E('Hound', 48, 2.35, [4, 7], .7, 4, { r: .3, text: 'Faster than anyone on two legs.' }),
  monkey: E('Coin Monkey', 75, 2.0, [1, 3], 1, 12, { steal: 45, hop: 1, lives: 0, r: .26, text: 'Climbs over soldiers, takes gold at the gate and runs back with it. Catch it to get it back.' }),
  croc: E('Marsh Croc', 330, .95, [22, 34], 1.5, 24, { arm: .4, slip: .4, swim: 1, r: .5, text: 'Goes under where the road is wet. Nothing can touch it there.' }),
  swift: E('Swiftlet', 42, 2.1, [0, 0], 1, 5, { fly: 1, r: .28, text: 'Flies past every soldier.' }),
  moth: E('Dust Moth', 130, 1.0, [0, 0], 1, 14, { fly: 1, mr: .5, dust: 2.6, r: .4, text: 'Its dust halves the pace of towers it passes.' }),
  goat: E('Mountain Goat', 165, 1.5, [9, 14], 1.1, 14, { charge: 1, r: .42, text: 'Charges straight through the first soldiers it meets.' }),
  shield: E('Shield Man', 270, .9, [9, 14], 1.3, 20, { arm: .65, cover: 1.6, text: 'Heavy shield. Cogs stop dead on it, and those close behind him are covered too.' }),
  lantern: E('Lantern Bearer', 145, 1.05, [4, 7], 1.3, 17, { mr: .5, heal: 14, healCd: 2.4, healR: 2.6, text: 'His light heals everyone near him.' }),
  brute: E('Iron Brute', 950, .62, [40, 65], 1.8, 60, { arm: .5, slip: .6, lives: 3, sweep: .9, r: .55, text: 'Plated head to foot. He tears nets, stops cogs, and hits everyone in front of him.' }),
  sapper: E('Powder Man', 150, 1.3, [4, 8], 1.2, 18, { keg: 1, kegR: 2.9, kegT: 5, text: 'Rolls a powder keg at one tower and puts it out for a while.' }),
  drummer: E('War Drummer', 200, 1.0, [4, 8], 1.3, 18, { haste: .4, hasteR: 3, text: 'Everyone near his drum walks faster.' }),
  toad: E('Mudback Toad', 460, 1.0, [14, 22], 1.6, 30, { mr: .5, slip: .5, gulp: 1, r: .5, text: 'Swallows a soldier whole, then sits to digest. Nets slide off him and ink runs off his back.' }),
  miner: E('Tunnel Miner', 230, 1.05, [10, 16], 1.2, 18, { dig: 1, arm: .2, text: 'Digs under the first soldiers who stop him.' }),
  blot: E('Ink Blot', 210, .95, [7, 12], 1.2, 9, { mr: .75, slip: 1, split: 'blotlet', r: .42, text: 'Drinks magic and pours through nets. Cut it and there are two.' }),
  blotlet: E('Ink Drop', 60, 1.35, [3, 6], 1, 4, { mr: .75, slip: 1, r: .26, text: 'Half of something worse.' }),
  // bosses
  juno: E('Big Juno', 3400, .5, [55, 85], 1.7, 300, { boss: 1, arm: .2, lives: 20, r: .7, title: 'The Doorman', text: 'Throws soldiers aside and lobs powder jars. Walls of men do not stop him: hurt him from afar.' }),
  snapper: E('Old Snapper', 6200, .42, [80, 120], 2.2, 400, { boss: 1, arm: .55, lives: 20, r: 1.3, unblock: 1, title: 'The Hill That Woke', text: 'Goes into his shell when hurt, and nothing gets through it. Hit him while his neck is out.' }),
  otto: E('Otto', 7600, .5, [90, 130], 2, 450, { boss: 1, arm: .4, lives: 20, r: .8, title: 'The Foreman', text: 'His hammer puts out towers. Tap a broken tower to get it going again.' }),
  vesper: E('Vesper', 6400, .5, [0, 0], 1, 450, { boss: 1, fly: 1, mr: .35, lives: 20, r: .8, title: 'The Moth Queen', text: 'She puts out the lamps, and towers in the dark see half as far. Tap a lamp to light it.' }),
  boiler: E('The Boiler', 11500, .42, [110, 150], 2.2, 600, { boss: 1, arm: .6, lives: 20, r: 1.1, unblock: 1, title: 'Gone Wild', text: 'Its steam scalds everyone near. When it overheats it stands still with its plates open: that is your moment.' }),
};
// ---------------------------------------------------------------- heroes
const H = (name, title, hp, dmg, cd, r, sp, o) => ({ name, title, hp, dmg, cd, r, sp, arm: 0, back: 18, dmgType: 'phys', ...o });
export const HEROES = {
  sniper: H('Sniper', 'Long black crossbow', 210, [28, 42], 1.15, 6.4, 1.9, { air: 1, look: 'Cold and far away', s1: { id: 'long', name: 'Long Shot', cd: 17, text: 'One bolt goes through everyone on the road ahead of him.' }, s2: { id: 'rico', name: 'Ricochet Bolt', cd: 9, text: 'A heavy bolt that jumps to four more.' } }),
  ken: H('Ken', 'The Trapper', 310, [18, 27], 1.0, 3.6, 2.1, { arm: .1, air: 1, look: 'Rope, net and patience', s1: { id: 'net', name: 'Snare Net', cd: 14, text: 'Holds a whole group where it stands.' }, s2: { id: 'slide', name: 'Rockslide', cd: 16, text: 'Pulls a line and rocks come down the road.' } }),
  emman: H('Emman', 'The Poacher', 390, [26, 40], 1.35, .9, 1.9, { arm: .2, look: 'A bear on his back, an axe in his hands', s1: { id: 'btrap', name: 'Bear Trap', cd: 7, text: 'Up to three wait on the road until someone steps in.' }, s2: { id: 'bear', name: 'Loose the Bear', cd: 20, text: 'She charges down the road and stands to fight.' } }),
  bourbon: H('Bourbon', 'The Hermit', 430, [20, 32], 1.5, 1.0, 1.55, { arm: .3, look: 'Old as the hill, twice as stubborn', s1: { id: 'wall', name: 'Earth Wall', cd: 18, text: 'Closes the road until they break it.' }, s2: { id: 'spike', name: 'Stone Spikes', cd: 11, text: 'A row of stone comes up under them.' } }),
  harry: H('Harry', 'The Angler', 320, [18, 28], 1.2, 3.0, 1.85, { arm: .1, look: 'Yellow oilskin, one lamp, no small talk', s1: { id: 'reel', name: 'Reel In', cd: 13, text: 'Hooks the front runner and drags them all the way back.' }, s2: { id: 'flood', name: 'Flood Tide', cd: 16, text: 'Cold water runs up the road and sweeps them back.' } }),
  shade: H('Shade', 'The Iron Crow', 300, [31, 48], .95, .9, 2.3, { arm: .1, look: 'You see the mask last', s1: { id: 'vanish', name: 'Vanish', cd: 14, text: 'Unseen, then one huge strike on the strongest enemy.' }, s2: { id: 'crows', name: 'Murder of Crows', cd: 13, text: 'Crows blind and tear at everyone round her.' } }),
  william: H('William', 'The Mechanic', 280, [15, 22], 1.0, 3.2, 1.9, { arm: .1, look: 'Greg does the running', s1: { id: 'dog', name: 'Good Dog', cd: 14, text: 'Greg chases runners and holds them.' }, s2: { id: 'over', name: 'Overclock', cd: 15, text: 'The nearest tower works nearly twice as fast.' } }),
  mae: H('Mae', 'The Canopy', 330, [26, 38], .85, .95, 2.3, { arm: .1, look: 'Light feet, sharp edges', s1: { id: 'canopy', name: 'Canopy Step', cd: 11, aim: 1, text: 'Her umbrella takes her anywhere and lands spinning.' }, s2: { id: 'parasol', name: 'Parasol Throw', cd: 10, text: 'It flies out along the road and comes back.' } }),
  kalpe: H('Kalpe', 'The Ninja', 270, [28, 42], .9, .95, 2.4, { arm: .1, look: 'One cut, already made', s1: { id: 'smoke', name: 'Smoke Step', cd: 13, text: 'A log takes the hit and he cuts down the whole line.' }, s2: { id: 'caltrop', name: 'Caltrops', cd: 12, text: 'Spikes across the road: slow and sore.' } }),
  calli: H('Calli', 'The Dusk', 230, [24, 38], 1.25, 4.6, 1.9, { air: 1, dmgType: 'magic', look: 'Writes, and it happens', s1: { id: 'tide', name: 'Ink Tide', cd: 17, text: 'Floods the road. They slow down and hit weaker.' }, s2: { id: 'slip', name: 'Ink Slip', cd: 12, text: 'Melts away and leaves a pool that burns.' } }),
  henry: H('King Henry', 'Of the Great Falls', 540, [35, 53], 1.4, 1.1, 1.6, { arm: .35, look: 'The falls answer when he calls', s1: { id: 'cataract', name: 'Cataract', cd: 20, text: 'A waterfall runs down the road and takes them with it.' }, s2: { id: 'decree', name: 'Royal Decree', cd: 16, text: 'Everyone near him is healed and strikes harder.' } }),
};
export const HERO_ORDER = ['sniper', 'ken', 'emman', 'bourbon', 'harry', 'shade', 'william', 'mae', 'kalpe', 'calli', 'henry'];
export const HERO_AT = { sniper: 0, ken: 0, emman: 0, mae: 1, bourbon: 1, harry: 2, shade: 2, william: 3, kalpe: 4, calli: 4, henry: 5 }; // maps cleared before they join
export const LV = { max: 10, hp: .11, dmg: .10, xp: (l) => 60 + l * 55 + l * l * 14 };
export const CALLS = { men: { name: 'Reinforcements', cd: 15, n: 2, hp: 60, dmg: [3, 6], t: 18, text: 'Two villagers take up what they have and stand where you point.' }, rain: { name: 'Rain of Arrows', cd: 55, r: 1.9, waves: 6, dmg: [16, 24], text: 'Every bow on the wall lets go at once.' } };
// ---------------------------------------------------------------- star upgrades: eight lines of four
export const UPS = {
  net: { name: 'Nets', it: [['Longer Cast', 'Net Posts reach 10% further', 'reach'], ['Wet Rope', 'Nets slow a little more', 'rope'], ['Lead Weights', 'Nets hit 15% harder', 'weight'], ['Double Throw', 'One net in five is two', 'twonets']] },
  trap: { name: 'Traps', it: [['Oiled Springs', 'Traps are set 15% faster', 'spring'], ['Spare Jaws', 'One more trap can wait', 'traps'], ['Filed Teeth', 'Traps hit 20% harder', 'teeth'], ['Rust', 'Trapped ones lose armour', 'rust']] },
  bar: { name: 'Soldiers', it: [['Hard Bread', 'Soldiers have 15% more health', 'bread'], ['Better Boots', 'They come back sooner', 'boot'], ['Good Steel', 'They hit 20% harder', 'sword'], ['Hold the Line', 'They heal while they stand', 'line']] },
  moss: { name: 'Stone', it: [['Wide Burst', 'Boulders burst 12% wider', 'burst'], ['Old Granite', 'They hit 12% harder', 'rock'], ['Shiver', 'They slow whoever they hit', 'shiver'], ['Aftershock', 'One in four bursts again', 'after']] },
  cog: { name: 'Machines', it: [['True Gears', 'Cog Towers work 10% faster', 'gear'], ['One More Bounce', 'Cogs reach one more', 'bounce'], ['Hot Oil', 'Cogs ignore a quarter of armour', 'oil'], ['Spare Parts', 'Cog Towers cost 10% less', 'parts']] },
  ink: { name: 'Ink', it: [['Clear Glass', 'Ink Lanterns reach 10% further', 'glass'], ['Dark Ink', 'Ink hits 12% harder', 'drop'], ['Stain', 'Ink slows', 'stain'], ['Second Page', 'One bolt in six is free and double', 'page']] },
  call: { name: 'Calls', it: [['Quick Horn', 'Reinforcements come 3 s sooner', 'horn'], ['Pitchforks', 'Villagers are half again as strong', 'fork'], ['More Bows', 'Rain of Arrows lasts longer', 'bow'], ['Third Man', 'Three villagers come', 'third']] },
  hero: { name: 'Heroes', it: [['Old Stories', 'Heroes learn 20% faster', 'book'], ['Iron Rations', 'Heroes have 12% more health', 'ration'], ['Whetstone', 'Heroes hit 12% harder', 'whet'], ['Second Wind', 'Heroes come back 30% sooner', 'wing']] },
};
export const UP_COST = [1, 1, 1, 2];
// ---------------------------------------------------------------- places and their waves: [who, how many, seconds between, road, seconds to wait first]
const W = (...g) => g;
export const PLACES = ['larchfall', 'rootwater', 'mine', 'row', 'keep'];
export const MAPS = {
  larchfall: { soft: 0.72, grow: [1.32, .082, 1.85], name: 'Larchfall', gold: 320, boss: 'juno', bossS: 11, towers: ['bar', 'net', 'ink', 'trap', 'cog', 'moss'], tap: 'bell', turnAt: 7, turn: ['The sun is over the ridge', 'The snow has let go of the high pass'],
    line: 'The first village on the road down. They came before the sun did.',
    waves: [
      W(['runner', 5, 1.5, 'a']), W(['runner', 9, 1.1, 'a']), W(['sword', 3, 2.4, 'a'], ['runner', 6, .9, 'a', 4]), W(['runner', 14, .7, 'a']), W(['sword', 6, 1.7, 'a'], ['goat', 1, 1, 'a', 6]),
      W(['goat', 4, 2.2, 'a'], ['runner', 8, .8, 'a', 5]), W(['runner', 10, .7, 'b'], ['sword', 6, 1.5, 'a', 3]), W(['shield', 2, 3, 'a'], ['sword', 6, 1.4, 'a', 2]), W(['goat', 5, 1.4, 'b'], ['runner', 14, .55, 'a', 2]), W(['swift', 5, 1, 'b'], ['sword', 6, 1.5, 'a', 2]),
      W(['shield', 3, 2.4, 'a'], ['runner', 16, .5, 'b', 3], ['goat', 3, 1.5, 'a', 9]), W(['sword', 12, .9, 'a'], ['swift', 6, .8, 'b', 4], ['shield', 2, 2, 'b', 8]), W(['juno', 1, 1, 'a'], ['runner', 14, 1.2, 'b', 8], ['sword', 8, 2.2, 'a', 14]) ] },
  rootwater: { soft: 0.86, grow: [2.32, .287, 3.12], hard: 1.1, name: 'Rootwater', gold: 360, boss: 'snapper', towers: ['bar', 'net', 'ink', 'trap', 'cog', 'moss'], tap: 'dam', tapTurn: .62, rise: 2.6, bossAt: [-17.0, 7.9], turnAt: 7, turn: ['The river is rising', 'A second road is open, from the south'],
    line: 'The road goes under water here. So do some of them.',
    waves: [
      W(['runner', 8, 1.1, 'a']), W(['sword', 4, 2, 'a'], ['runner', 6, .9, 'a', 4]), W(['monkey', 3, 2.4, 'a'], ['runner', 8, .8, 'a', 3]), W(['croc', 2, 3, 'a'], ['sword', 5, 1.6, 'a', 3]), W(['trapper', 4, 2.2, 'a'], ['runner', 10, .7, 'a', 4]),
      W(['swift', 9, .8, 'a'], ['sword', 6, 1.5, 'a', 3]), W(['croc', 4, 3, 'a'], ['monkey', 4, 1.8, 'a', 5]), W(['runner', 12, .6, 'b'], ['trapper', 5, 1.8, 'a', 3]), W(['toad', 3, 4, 'a'], ['sword', 8, 1.2, 'b', 3]), W(['croc', 5, 2.4, 'b'], ['swift', 10, .7, 'a', 4]),
      W(['monkey', 8, 1.1, 'b'], ['shield', 3, 2.4, 'a', 2]), W(['toad', 5, 3, 'b'], ['trapper', 7, 1.4, 'a', 3], ['swift', 8, .7, 'b', 10]), W(['croc', 7, 2, 'a'], ['toad', 2, 5, 'b', 6], ['sword', 12, .9, 'b', 4]), W(['snapper', 1, 1, 'a'], ['runner', 16, 1.2, 'b', 10], ['croc', 3, 6, 'b', 18], ['trapper', 6, 2.6, 'b', 30]) ] },
  mine: { hard: .93, soft: 0.88, grow: [1.48, .157, 1.93], name: 'The Mine', gold: 390, boss: 'otto', bossS: 10.5, towers: ['bar', 'net', 'ink', 'trap', 'cog', 'moss'], tap: 'cart', tapTurn: .8, turnAt: 7, turn: ['The west wall comes down', 'They are through the old tunnel'],
    line: 'Follow the lamps. Not all of them were lit by us.',
    waves: [
      W(['runner', 12, .8, 'a']), W(['miner', 3, 2.6, 'a'], ['runner', 8, .8, 'a', 4]), W(['sword', 8, 1.3, 'a']), W(['lantern', 1, 1, 'a', 3], ['sword', 6, 1.4, 'a']), W(['sapper', 2, 4, 'a'], ['miner', 4, 2, 'a', 3]),
      W(['moth', 4, 2, 'a'], ['runner', 14, .6, 'a', 3]), W(['shield', 3, 2.4, 'a'], ['lantern', 2, 3, 'a', 2]), W(['miner', 7, 1.3, 'b'], ['sword', 8, 1.1, 'a', 3]), W(['brute', 1, 1, 'a'], ['sapper', 3, 3, 'b', 5]), W(['moth', 7, 1.4, 'b'], ['miner', 6, 1.4, 'a', 3]),
      W(['shield', 5, 1.8, 'b'], ['lantern', 3, 2.4, 'b', 2], ['runner', 16, .5, 'a', 6]), W(['brute', 2, 6, 'a'], ['drummer', 2, 4, 'a', 2], ['sapper', 4, 2.4, 'b', 6]), W(['miner', 12, .9, 'b'], ['moth', 8, 1.2, 'a', 4], ['lantern', 2, 3, 'b', 5]), W(['otto', 1, 1, 'a'], ['miner', 8, 2.2, 'b', 10], ['shield', 5, 3, 'b', 26], ['runner', 20, 1, 'b', 40]) ] },
  row: { bossS: 9.5, soft: 0.8, grow: [1.72, .185, 2.8], name: 'Lantern Row', gold: 410, boss: 'vesper', towers: ['bar', 'net', 'ink', 'trap', 'cog', 'moss'], tap: 'rocket', storm: 'gust', turnAt: 7, turn: ['Rain over the festival', 'The wind takes the lamps. Tap a dark tower to light it'],
    line: 'Everyone wears a mask tonight. That is the trouble.',
    waves: [
      W(['runner', 14, .7, 'a']), W(['kennel', 2, 4, 'a'], ['runner', 6, .9, 'a', 3]), W(['drummer', 1, 1, 'a', 2], ['sword', 9, 1.1, 'a']), W(['swift', 12, .6, 'a']), W(['monkey', 5, 1.5, 'a'], ['shield', 3, 2.4, 'a', 3]),
      W(['moth', 6, 1.6, 'a'], ['kennel', 2, 4, 'a', 4]), W(['blot', 3, 3, 'a'], ['drummer', 1, 1, 'a', 4]), W(['sword', 14, .8, 'b'], ['lantern', 2, 3, 'b', 3]), W(['brute', 2, 5, 'a'], ['swift', 12, .6, 'b', 4]), W(['kennel', 5, 2, 'b'], ['blot', 4, 2.2, 'a', 3]),
      W(['moth', 10, 1.1, 'b'], ['monkey', 7, 1.2, 'a', 3]), W(['shield', 6, 1.6, 'a'], ['drummer', 3, 3, 'a', 2], ['blot', 4, 2.4, 'b', 5]), W(['brute', 3, 5, 'b'], ['lantern', 4, 2.4, 'b', 2], ['runner', 24, .4, 'a', 6]), W(['swift', 20, .4, 'a'], ['kennel', 6, 1.7, 'b', 3], ['goat', 6, 1.4, 'a', 8]), W(['vesper', 1, 1, 'a'], ['moth', 9, 3, 'b', 10], ['sword', 14, 1.4, 'b', 20], ['blot', 5, 3.4, 'a', 34]) ] },
  keep: { bossS: 14, soft: 0.82, grow: [1.74, .208, 2.7], name: 'Storm Keep', gold: 440, boss: 'boiler', towers: ['bar', 'net', 'ink', 'trap', 'cog', 'moss'], tap: 'rod', tapTurn: .7, storm: 'bolt', turnAt: 7, turn: ['The storm breaks', 'Lightning walks the walls, and the west road is open'],
    line: 'The last bridge. Behind it there is only the king.',
    waves: [
      W(['sword', 10, 1.1, 'a']), W(['runner', 18, .5, 'a'], ['trapper', 3, 2, 'a', 4]), W(['goat', 6, 1.4, 'a']), W(['shield', 4, 2, 'a'], ['lantern', 2, 3, 'a', 2]), W(['brute', 1, 1, 'a'], ['swift', 12, .6, 'a', 4]),
      W(['blot', 5, 2, 'a'], ['sapper', 3, 3, 'a', 4]), W(['kennel', 5, 2, 'a'], ['drummer', 2, 4, 'a', 2]), W(['toad', 4, 3, 'b'], ['miner', 8, 1.2, 'a', 3]), W(['brute', 3, 5, 'a'], ['moth', 8, 1.2, 'b', 3]), W(['goat', 10, 1, 'b'], ['shield', 6, 1.7, 'a', 3], ['lantern', 3, 3, 'a', 5]),
      W(['swift', 22, .4, 'b'], ['blot', 6, 1.8, 'a', 3]), W(['brute', 4, 4, 'b'], ['sapper', 5, 2, 'a', 4], ['monkey', 8, 1.2, 'b', 8]), W(['toad', 6, 2.4, 'a'], ['drummer', 3, 3, 'a', 2], ['kennel', 6, 1.6, 'b', 6]), W(['runner', 40, .28, 'b'], ['brute', 4, 4, 'a', 5], ['lantern', 5, 2, 'a', 6]), W(['boiler', 1, 1, 'a'], ['shield', 6, 3, 'b', 12], ['moth', 10, 2.4, 'b', 24], ['brute', 3, 9, 'b', 40], ['sword', 20, 1, 'b', 60]) ] },
};
export const DIFF = { normal: { hp: 1, gold: 1.4, lives: 20 }, hard: { hp: 1.12, gold: 1.25, lives: 5 }, endless: { hp: 1, gold: 1.4, lives: 20 } };

// ---------------------------------------------------------------- medals: [sign, name, how, (battle result r, sim s, save S) => earned]
export const MEDALS = {
  first: ['flag', 'First Light', 'Win a battle.', (r) => r.won],
  whole: ['shield', 'Not One Through', 'Win without losing a life.', (r) => r.won && r.lives >= 20],
  five: ['gate', 'Five Gates', 'Hold all five places.', (r, s, S) => PLACES.every((p) => S.maps[p]?.normal)],
  hard: ['skull2', 'The Harder Way', 'Win a hard challenge.', (r) => r.won && r.mode === 'hard'],
  crown: ['crown', 'Nothing Left to Prove', 'Win all five hard challenges.', (r, s, S) => PLACES.every((p) => S.maps[p]?.hard)],
  deep: ['endless', 'Twenty Deep', 'Reach wave twenty in an endless battle.', (r) => r.mode === 'endless' && r.wave >= 20],
  mask: ['strong', 'A Thousand Masks', 'Beat a thousand enemies in all.', (r, s, S) => S.kills >= 1000],
  early: ['horn', 'No Time to Waste', 'Call eight waves early in one battle and win it.', (r, s) => r.won && s.stats.early >= 8],
  thief: ['coin', 'Give That Back', 'Catch a monkey with your gold in its hands.', (r, s) => s.stats.mug > 0],
  old: ['book', 'A Story to Tell', 'Bring a hero to level ten.', (r, s) => s.H.some((h) => h.lv >= 10)],
  all: ['hammer', 'One of Each', 'Have all six kinds of tower standing at once.', (r, s) => s.stats.most >= 6],
  few: ['tent', 'Light Packer', 'Win with five towers or fewer.', (r, s) => r.won && s.stats.built <= 5],
  clean: ['hand', 'We Can Manage', 'Win without villagers or arrows.', (r, s) => r.won && !s.stats.calls],
  faces: ['helmet', 'Every Face', 'Take each of the eleven heroes into battle.', (r, s, S) => HERO_ORDER.every((k) => S.met?.[k])],
  world: ['bell', 'Touch Everything', 'Use the bell, the dam, the cart, the rockets and the rod.', (r, s, S) => PLACES.every((p) => S.taps?.[p])],
  two: ['two', 'The Two of Us', 'Win with a friend.', (r) => r.won && r.net],
  pets: ['paw', 'Old Friends', 'Say hello to the animals in all five places.', (r, s, S) => PLACES.every((p) => S.pets?.[p])],
  every: ['star', 'Every Last Star', 'Earn all twenty five stars.', (r, s, S) => PLACES.every((p) => S.maps[p]?.normal === 3 && S.maps[p]?.hard && S.maps[p]?.endless >= 20)],
};
