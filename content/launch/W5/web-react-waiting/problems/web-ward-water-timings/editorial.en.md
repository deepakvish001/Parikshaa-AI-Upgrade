## The idea

An empty list has two possible meanings: "nobody has answered yet" and "the answer is: nothing". A person standing with a bucket needs to know which one it is. So the component must remember more than the rows. It must also know whether an answer came at all, and whether it was a failure.

## Step by step

**1. Give "no answer yet" its own value.**

```tsx
const [rows, setRows] = useState<Supply[] | null>(null);
const [failed, setFailed] = useState(false);
```

`null` says that nothing has come. `[]` says that the office answered, and the answer is empty. TypeScript now helps too: you cannot give `rows` to the list before you have handled `null`.

**2. Ask once the component is on the page.**

```tsx
useEffect(() => {
  getTimings(ward).then(setRows, () => setFailed(true));
}, [ward]);
```

`then` takes two functions: one for the answer, one for the failure. Exactly one of them runs.

**3. Return one thing at a time.** Each `if` leaves the function, so two messages can never stand together. The order matters: first the failure, then "no answer yet", then the empty list, and what is left are the rows. The failure comes first because after it `rows` is still `null`.

**4. A new ward.** The page changes the `key`, so React throws the old component away and makes a new one. Both states start again by themselves.

## Common mistakes

- **Starting with `[]`.** For a moment the page tells people that there is no water today. That is worse than saying nothing.
- **`rows.length === 0` as the test for waiting.** Ward 9 then waits forever, because its answer is the empty list.
- **Ending the wait only in `then`.** On a failure the waiting text stays beside the error. Use `finally`, or work the waiting out from the other values as here.
- **Turning a failure into `[]`.** "We do not know" becomes "no supply", which is simply not true.

## Another shape

One state with a name for each situation, `{ is: "waiting" }`, `{ is: "failed" }` or `{ is: "done", rows }`, works just as well. Impossible mixtures then cannot even be written down.

## The whole solution

[[code-tabs]]
