export interface Pair<A, B> {
  left: A;
  right: B | undefined;
}

/** For each left one, in order, the first right one that fits, or `undefined`. */
export function pairUp<A, B>(
  lefts: readonly A[],
  rights: readonly B[],
  fits: (left: A, right: B) => boolean,
): Pair<A, B>[] {
  return lefts.map((left) => ({ left, right: rights.find((right) => fits(left, right)) }));
}
