# Calls made without asking

Adrian's own words are in the brief and win over anything here. Everything below is mine.

## Dec 24
- Built on three.js (kept in the repo, no CDN) with our own shaders, our own compact model format and no other library.
- Models are shaped by our own Python code in `art/` (numpy, not Blender: it is quicker to run hundreds of times a night) and baked to small files in `assets/`. No model, texture, icon or sound comes from anywhere else. The two fonts are Parcade's own (Tourney, Sora, open licence).
- The Sniper is called Sniper here because this brief calls him that; Parcade's "never Sniper" rule is for Parcade.
- Phones never download the full-detail models; they get lighter copies made from the same shapes. A computer fetches both.
- Eighteen medals, earned by playing. Animals in every place that jump when tapped, because the best games of this kind hide things to poke at. They never change the battle.
- King Henry's second skill is Royal Decree: everyone near him is healed and strikes harder. Water runs through his first, Cataract.
- Hard challenge: ten waves, five lives, both roads open from the start, more gold to build with.
- More than two towers of a kind slow each other. A steep price alone did not stop one kind from winning.
- When a second road opens halfway, what closes it until then is something you can see: a rock fall, crates, a barricade.
- The live game could only be tried in a browser without 3D during the night, so the look was checked in pictures made by the game's own drawing code, and the menus, taps, sound and co-op on the live page.
- An upright phone does not get a "please turn your phone" page. The game lies on its side instead and stays playable.
- What each place lets you tap: the village bell in Larchfall, the dam in Rootwater, the cart lever in the Mine, the rockets in Lantern Row, the lightning rod at Storm Keep.
- What changes halfway: the sun clears the ridge and the high pass opens; the river rises and a south road opens; the Mine's west wall comes down; rain and wind put the festival lamps out; the storm breaks and the west road opens.
- Water and ink skills are drawn by their own shader instead of a model, because the modelled waves looked like ice.
- The fan girls follow the same crowding rule as every other tower. They did not until late in the night, and barracks alone could win the Mine because of it.
- Each boss gets about three seconds of camera when it enters. A touch anywhere ends it, and that touch does nothing else.
- Every boss comes in part of the way down the road, or gets up beside it, because from the edge of the map nobody saw them arrive. Balance was run again after that.
- Crocs leave the walk where the road crosses the pool and swim beside it. They used to swim under the feet of everyone else.
- The islands between the Mine's roads stand up as ledges of rock, with the tower plots cut into them. Reach and roads did not change.
- The king's guard camps on the lawns of Storm Keep, and his bridges carry his sign in the paving.
- Losing on endless is not called losing: the page says how many waves held.
- The house blocks of Lantern Row stand on low walled terraces with steps up to the doors, because it was the one place all on one level.
- One tap buys. A slip costs little, because a tower sold right after building gives all its gold back; a second tap on every buy cost everyone time, all the time.
- The battle clock runs a third faster than the rules were first written for. Every number in `src/data.js` is still in the old seconds.
- An empty road brings the next wave within seven of those seconds, and pays part of the time in gold. A newcomer waits for nothing and loses nothing by it.
- The normal game is made for a first try and the hard challenge for people who know these games.
- Three of a kind now slow each other by three tenths for each extra tower, barracks by more, because quicker waves made one kind of tower too strong in Larchfall.
- Phones start on the sharper picture and step down only if they must, because a soft picture looked worse on everyone's phone than it helped on a few.
- The pause menu says how many pictures a second the battle ran at, because nobody here can measure Adrian's phone, and it turns "it lags" into a number.
