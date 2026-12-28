## The idea

A button does not say how the can must change. It only says **what happened**: `{ type: "poured", litres: 5 }`. One function knows the rules and turns the can of now into the next can. Such a function is called a **reducer**. The page hands it to React with `useReducer(nextCan, start)`.

## Step by step

**1. One case for each action.** With `switch (action.type)` TypeScript knows in each case what the action holds. In `"emptied"` there are no litres, so you cannot use them by mistake.

**2. First see how much really moves.**

```ts
const fits = Math.min(action.litres, can.holds - can.litres);
```

The new litres, the words and the day's sales all follow from this one number. So they can never disagree.

**3. Copy the can, then write over a part.** `{ ...can, litres: 0, last: "Emptied" }` keeps the name, the round and the sales.

## Is `useState` not enough?

Often it is. For one value, such as a text field or an open menu, `useState` is shorter and clearer. A reducer pays off when

- one event changes several values together, as a sale changes `litres`, `soldToday` and `last`;
- many buttons work on the same state, and the rules should stand in one place;
- you want to read or test the rules without a page. `nextCan` is a plain function.

## Common mistakes

- **Writing `40` for the limit.** It is right for one can and wrong for the other. The limit is `can.holds`.
- **Refusing the whole pour.** When 12 L do not fit, 8 L still do.
- **Counting what was asked for.** Two litres short were not sold.
- **Building the can from nothing.** Whatever you forget to write is lost, such as the round.

## The whole solution

[[code-tabs]]
