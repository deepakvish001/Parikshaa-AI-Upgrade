## The idea

A part that reads a context is drawn again whenever the context's **value** changes, and React compares the value with `Object.is`. `memo` does not stop that. So ask two questions: who needs to hear about which change, and is the value really a new one?

## Step by step

**1. Two contexts.** The board and the total read the lots. The controls only send. With both in one value, every bid is a new value for the controls too. So the lots go into one context and the calls into another.

**2. Calls that stay the same.** The calls must not need the present lots, or they would have to be new after each bid. `send` from `useReducer` is always the same function, and the reducer gets the newest lots by itself:

```tsx
const calls = useMemo<Calls>(() => ({
  bid: (lotId, buyer, rupees) => send({ type: "bid", lotId, buyer, rupees }),
  close: (lotId) => send({ type: "close", lotId }),
}), []);
```

**3. Give the lots as they are.** `value={lots}` is the list from the state. When the bell rings, the provider is drawn again, but the list is the same one, so nobody who reads it is drawn. `value={{ lots }}` would be a new object each time.

**4. Nothing changed means the same list.** For a bid that does not count, the reducer returns `lots` itself:

```tsx
if (!lot || !counts(lot, action)) return lots;
```

`lots.map(…)` always makes a new list, even when every lot in it is the old one. The board would look the same and still be drawn.

## Another right way

`useState` with `useCallback(…, [])` works as well, if the functions use `setLots((old) => …)`. The form with `old` is what makes it safe.

## Common mistakes

- **One value in `useMemo`.** The bell is quiet then, but each bid draws the controls.
- **`useMemo(…, [])` around functions that use `lots`.** They remember the lots of the morning. A bid for the prawns wipes out the one for the pomfret.
- **`memo` as the cure.** It compares props. A context goes past it.

## The whole solution

[[code-tabs]]
