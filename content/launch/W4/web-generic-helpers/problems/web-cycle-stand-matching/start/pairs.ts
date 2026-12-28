// One type for both sides: this says that a token and a cycle are the same kind of thing.
export function pairUp<T>(
  lefts: readonly T[],
  rights: readonly T[],
  fits: (left: T, right: T) => boolean,
): { left: T; right: T | undefined }[] {
  return lefts.map((left, i) => ({ left, right: rights[i] }));
}
