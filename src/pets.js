// The animals that live in each place. They wander, eat, wash, and jump when you tap them. Drawing only: the rules never see them.
// [model, x, z, how far they roam, size]
export const PETS = {
  larchfall: [['sheep', -5.2, 3.7, 1, .82], ['sheepb', -4.7, 4.3, .8, .78], ['sheep', -5.9, 4.2, .9, .7], ['sheep', 12.4, -.6, 1.1, .82], ['sheep', 13.3, .1, 1, .74]],
  rootwater: [['carabao', -9, -2.2, 1.4, .92], ['carabao', 5.4, .4, .7, .8]],
  mine: [['pony', 6.3, .1, .9, .86], ['pony', 12.4, 1.4, 1.1, .82]],
  row: [['cat', -6.3, .4, 1.6, .98], ['cat', .5, -.2, 1.2, .9], ['cat', 13.4, -1.2, 1.5, .98]],
  keep: [['pug', 9.9, 2.3, 1.5, 1.08]],
};
export const PET_FX = { sheep: ['baa'], carabao: ['moo'], pony: ['neigh'], cat: ['mew'], pug: ['yap'] };
