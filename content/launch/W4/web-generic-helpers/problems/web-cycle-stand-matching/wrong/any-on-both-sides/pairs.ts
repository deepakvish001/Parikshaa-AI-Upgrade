export interface Pair {
  left: any;
  right: any;
}

/** For each left one, in order, the first right one that fits and is still free, or `undefined`. */
export function pairUp(
  lefts: readonly any[],
  rights: readonly any[],
  fits: (left: any, right: any) => boolean,
): Pair[] {
  const free = [...rights];
  return lefts.map((left) => {
    const at = free.findIndex((right) => fits(left, right));
    return { left, right: at === -1 ? undefined : free.splice(at, 1)[0] };
  });
}
