## The idea

A hook may call other hooks, also your own. `useSettled` knows about waiting and `useLeaving` knows about going away. Neither knows anything about remarks. `useDraft` puts them together and adds the one rule that is its own: **send only what the office does not have yet**.

## Step by step

**1. One state.** The person changes the text, so that is state. Whether it is saved follows from two texts, so it is worked out:

```ts
const [text, setText] = useState(saved);
const status = text === saved ? "Saved" : "Not saved yet";
```

Go back to the old words, and the status is right by itself.

**2. Save when the text has stood still.**

```ts
const settled = useSettled(text, 1000);

useEffect(() => {
  if (settled !== saved) save(settled);
}, [settled, saved, save]);
```

At the start both are the same, so nothing is sent. After a save the page hands in the new `saved`, both are the same again, and the effect rests. `save` is a new function at each draw, so the effect runs often. That does no harm: the comparison decides, not the number of runs.

**3. Do not lose the last words.**

```ts
useLeaving(() => {
  if (text !== saved) save(text);
});
```

Here `text` is needed, not `settled`, which may be a second old. `useLeaving` takes the newest job, so it sees the newest text. `useSettled` clears its timer on leaving, and no second save follows.

The page gives each pupil a component of their own with `key={pupil}`. The `save` that is called on leaving is still the one of the pupil who was open.

## Common mistakes

- **Saving on every change of `text`.** The office gets `Asha: R`, `Asha: Re`, `Asha: Rea`, one line for each key.
- **Only waiting.** Choose another pupil within the second: the timer is cleared, as it should be, and the remark is gone.
- **`useLeaving(() => save(text))` without the comparison.** Just looking at Imran sends `Imran: Good at maths` once more.
- **A flag `changed` in place of the comparison.** Write something and take it out again: the settled text never changes, nobody lowers the flag, and the page says `Not saved yet` for ever.

## The whole solution

[[code-tabs]]
