// A phone held upright, or one that never turns its picture, still gets the game sideways: the whole page lies down. The little
// script in index.html does the lying down, so it is right from the first moment. Here: how wide it is then, and where a finger lands.
export const side = () => !!globalThis.document?.body?.classList.contains('side');
export const vw = () => (side() ? innerHeight : innerWidth), vh = () => (side() ? innerWidth : innerHeight);
export const pt = (x, y) => (side() ? [y, innerWidth - x] : [x, y]);
