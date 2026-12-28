export function after<T>(list: readonly T[], now: T): T | undefined {
  const place = list.indexOf(now);
  if (place === -1) return undefined;
  return list[(place + 1) % list.length];
}
