/** The one that follows `now`. After the last, and for one that is not in the list, it is the first; an empty list has none. */
export function after<T>(list: readonly T[], now: T): T | undefined {
  const next = list.indexOf(now) + 1;
  return next < list.length ? list[next] : list[0];
}
