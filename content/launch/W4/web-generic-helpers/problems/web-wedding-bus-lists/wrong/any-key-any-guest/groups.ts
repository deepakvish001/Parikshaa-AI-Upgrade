/** All items under their key, in the order they came. An item with the key null is left out. */
export function groupBy(items: readonly any[], keyOf: (item: any) => any): Map<any, any[]> {
  const groups = new Map<any, any[]>();
  for (const item of items) {
    const key = keyOf(item);
    if (key === null) continue;
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return groups;
}

/** One item for each key: the first that has it. An item with the key null is left out. */
export function indexBy(items: readonly any[], keyOf: (item: any) => any): Map<any, any> {
  const index = new Map<any, any>();
  for (const item of items) {
    const key = keyOf(item);
    if (key !== null && !index.has(key)) index.set(key, item);
  }
  return index;
}
