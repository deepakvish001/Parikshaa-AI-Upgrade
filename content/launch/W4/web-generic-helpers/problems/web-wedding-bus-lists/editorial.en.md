## The idea

Two types travel through these functions together: the item and its key. The item is a `Guest`. The key is a bus name in one call and a number in the next. Give each its own letter, and TypeScript fills in both at every call.

```ts
export function groupBy<T, K>(items: readonly T[], keyOf: (item: T) => K | null): Map<K, T[]>
```

`T` is read from `items`. `K` is read from what your `keyOf` gives back. For `guest.bus` that is one of three bus names or `null`; `null` is already written in the type, so `K` is only the three names. That is why `byBus.get("Green")` is refused.

## Step by step

**1. Skip only `null`.** Compare with `===`, since `0` is a real stop.

```ts
if (key === null) continue;
```

**2. Find the list, or begin one.** `get` may give `undefined`, and the type says so. The first item of a key must go into the new list at once.

```ts
const group = groups.get(key);
if (group) group.push(item);
else groups.set(key, [item]);
```

A `Map` remembers the order in which keys were added, so the first bus on the list is the first box. A plain object would put number keys in rising order.

**3. The index holds one item.** Its type is `Map<K, T>`, without the `[]`. `set` on a key that is there writes over it, so look first with `has`.

## Common mistakes

- **`groups.set(key, [])`.** The list is made, and the guest who caused it is forgotten.
- **`if (!key)`.** It skips `null`, and stop `0` too. Everyone at the hall is missing.
- **`index.set(key, item)` every time.** The last guest with token 14 wins, though Joseph had it first.
- **`any`.** The errors go away, and a Green bus is then fine as well. `rules.ts` notices.

## The whole solution

[[code-tabs]]
