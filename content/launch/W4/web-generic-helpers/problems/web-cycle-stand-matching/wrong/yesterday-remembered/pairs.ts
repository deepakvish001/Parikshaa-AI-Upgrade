export interface Pair<A, B> {
  left: A;
  right: B | undefined;
}

const used = new Set<unknown>();

/** For each left one, in order, the first right one that fits and is still free, or `undefined`. */
export function pairUp<A, B>(
  lefts: readonly A[],
  rights: readonly B[],
  fits: (left: A, right: B) => boolean,
): Pair<A, B>[] {
  return lefts.map((left) => {
    const right = rights.find((one) => !used.has(one) && fits(left, one));
    if (right !== undefined) used.add(right);
    return { left, right };
  });
}
