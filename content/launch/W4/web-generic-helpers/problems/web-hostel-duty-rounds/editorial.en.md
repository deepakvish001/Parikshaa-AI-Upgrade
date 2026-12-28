## The idea

`after` never looks inside a resident or a floor. It only finds a place in a list and hands over the neighbour. So it works for every kind of list, and its types should say the same.

```ts
export function after<T>(list: readonly T[], now: T): T | undefined
```

`T` is a name for a type we do not know yet. Each call fills it in. With `residents` it is `Resident`, with `floors` it is `number`. You do not write that at the call: TypeScript reads it from the list.

The starter said `unknown` instead. That is honest, but it forgets: a resident goes in, "something" comes out, and `main.ts` may not read a name from it.

## Step by step

**1. Find the next place.**

```ts
const next = list.indexOf(now) + 1;
```

`indexOf` gives `-1` for one that is not in the list. One more is `0`, the first place. So the rule for Tenzin needs no extra line.

**2. Go round at the end.**

```ts
return next < list.length ? list[next] : list[0];
```

After the last one, `next` is as big as the list, and we start again.

**3. Say that there may be nobody.** An empty list has no `list[0]`, so the answer is `undefined`. TypeScript does not warn you here by itself: it trusts that `list[0]` is a `T`. You know better, so write `T | undefined`. Now every caller has to ask first.

`readonly T[]` is a promise that `after` only looks at the list. Without it, `main.ts` could not hand over its read-only lists.

## Common mistakes

- **`list[next]` alone.** Fine until Joseph's turn. After him the page says that nobody is on the list.
- **`list[next] || list[0]`.** The ground floor is `0`, and `||` takes `0` for "nothing". It would never be swept. `??` stops only at `undefined` and `null`, so it works here.
- **`undefined` for one that is not in the list.** Then the bell stays with Tenzin for ever.
- **`any`.** The page works, but a misspelt field passes too, and `rules.ts` shows it.

## The whole solution

[[code-tabs]]
