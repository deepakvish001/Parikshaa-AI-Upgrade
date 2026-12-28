## The idea

A page that asks for something over the net is in one of three situations: it waits, it was refused, or it has the answer. Write these three down as one type. Each shape carries only what is true in that situation, and an empty answer is still an answer.

## Step by step

**1. See what the old type cannot say.** The first error is `'step' does not exist in type 'State'`. The code wants to say "failed", and the type has no word for it. That is why Rampur Ghat keeps turning for ever.

**2. Write the three shapes.**

```ts
export type State =
  | { step: "waiting"; jetty: string }
  | { step: "failed"; jetty: string }
  | { step: "done"; jetty: string; ferries: Ferry[] };
```

`ferries` stands in one shape alone. So nobody can read a list before it is there, and nobody can build a failed state with ferries. `proof.ts` tests exactly that.

**3. `view` asks for `step`.** The length of the list is a question for `done` only. There, no ferry and no free seat are two different answers: Moti Ghat has two ferries, both full.

**4. `load` has one road out for each ending.** Show the waiting state first. Then `try` gives the done state and `catch` gives the failed one.

## Common mistakes

- **An empty list read as a failure.** Sona Ghat answered. It has no ferry today, and that is news, not an error.
- **A sum of `0` read as "no ferry".** The people at Moti Ghat want to see the two full ferries. Test the list, not the sum.
- **A `catch` that only writes to the console.** The person sees the waiting card until they give up.
- **`ferries: any`.** It builds, but a slip such as `ferry.seat` would build too, and the page would say `NaN`.

## The whole solution

[[code-tabs]]
