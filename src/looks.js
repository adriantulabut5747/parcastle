// Light, sky, ground colours and water of each place. `base` is how it opens; `turn` is what halfway makes of it.
export const LOOKS = {
  larchfall: {
    title: 'Larchfall', ground: { layers: [20, 21, 32, 22], scale: [.86, .42, .46, .34], col: ['#717c40', '#9a7f60', '#857b70', '#eef3fa'], rough: [.95, .9, .9, .6], spark: 1 }, water: { deep: '#1d4a55', shallow: '#5f9a93', rough: .16 }, lamp: { r: 2.6, c: [.62, .34, .12] },
    base: { dir: [-.74, .40, .42], sun: [2.5, 1.62, .98], sky: [.24, .32, .52], horizon: [.44, .36, .34], bounce: [.17, .13, .09], fog: [.62, .50, .46], fogK: [34, .012, -1.8, 3.2], cloud: [.3, .05, .015, .006], wind: [.06, .03, 1.2, 0], expo: .92, skyTop: [.16, .28, .55], skyLow: [.95, .62, .42], skyK: [.9, .12, 1, .006], grade: [1.1, 1.08, .0, .9], lens: [.42, .84, .48, .32], lo: [.012, .008, .03], hi: [.03, .012, -.02] },
    turn: { dir: [-.5, .72, .46], sun: [2.7, 2.35, 1.85], sky: [.30, .42, .64], horizon: [.42, .45, .46], bounce: [.19, .16, .1], fog: [.62, .68, .74], fogK: [38, .009, -2, 3.2], cloud: [.35, .05, .02, .008], wind: [.08, .04, 1.5, 0], expo: .88, skyTop: [.2, .42, .8], skyLow: [.75, .8, .82], skyK: [.8, 0, 1, .006], grade: [1.12, 1.07, 0, .8], lens: [.42, .84, .48, .3], lo: [.0, .004, .016], hi: [.014, .008, -.008] },
  },
};
