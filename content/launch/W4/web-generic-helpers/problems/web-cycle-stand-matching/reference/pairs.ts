export interface Pair<A, B> {
  left: A;
  right: B | undefined;
}

/** For each left one, in order, the first right one that fits and is still free, or `undefined`. */
export function pairUp<A, B>(
  lefts: readonly A[],
  rights: readonly B[],
  fits: (left: A, right: B) => boolean,
): Pair<A, B>[] {
  const free = [...rights];
  return lefts.map((left) => {
    const at = free.findIndex((right) => fits(left, right));
    return { left, right: at === -1 ? undefined : free.splice(at, 1)[0] };
  });
}
