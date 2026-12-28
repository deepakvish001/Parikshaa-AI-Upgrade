export function after(list: readonly any[], now: any): any {
  const next = list.indexOf(now) + 1;
  return next < list.length ? list[next] : list[0];
}
