export function after<T>(list: readonly T[], now: T): T | undefined {
  return list[list.indexOf(now) + 1] || list[0];
}
