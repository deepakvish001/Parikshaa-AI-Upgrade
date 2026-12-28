/**
 * Call this at the place no notice should ever reach.
 * It takes only a value that cannot exist (`never`), so while some kind
 * can still get here, the compiler refuses the call and names that kind.
 */
export function unreachable(x: never): never {
  throw new Error(`Nobody handles this: ${JSON.stringify(x)}`);
}
