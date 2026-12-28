## The idea

The store must not know what a tiffin is. It holds *some* state, and whatever type goes in as `start` is the type that `read`, `change` and `listen` speak of.

```ts
export function createStore<S>(start: S): Store<S>
```

You never write `S` at the call: `createStore(START)` makes it `Order`. `Partial<S>` is then an order in which every field may be left out. So `{ rotis: 6 }` is fine, `{ roti: 6 }` is a field too many, and `{ rotis: "6" }` has the wrong type.

## Step by step

**1. Make a new object, then compare.**

```ts
const next = { ...state, ...patch };
let changed = false;
for (const key in next) {
  if (next[key] !== state[key]) changed = true;
}
if (!changed) return;
```

The spread leaves `start` as it was, so `Start again` still has something to go back to. Comparing `next !== state` would not do: a new object is always different. This check also ends the delivery rule. It calls `change` each time it is told, and the second call changes nothing.

**2. Keep the listeners in a `Set`.** One may be deleted while the loop runs, and the loop still comes to all the others.

**3. Tell them the state of now.**

```ts
state = next;
for (const listener of listeners) listener(state);
```

The delivery rule changes the store in the middle of this loop. That inner change tells everybody. Then the outer loop goes on to the bill, and `state` is already the newer one.

## Common mistakes

- **An array and `splice`.** The hint removes itself, the next listener slides into its place, and the loop steps over it. With `4` tiffins as the first change, delivery is still charged.
- **`listener(next)`.** The bill hears the free delivery first and the old price last.
- **`Object.assign(state, patch)`.** `state` is the `start` object, so the start value is written over.
- **`any` for the state.** `{ roti: 6 }` is accepted, and nobody sees why the bill stays the same.

## The whole solution

[[code-tabs]]
