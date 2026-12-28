## The idea

The hook has two values: the one that comes in with each draw, and the one that it lets out. The second must be remembered, so it is state. A timer moves the first into the second. A timer lives outside React, so this is real work for an effect, and an effect that starts something also has to end it.

## Step by step

**1. Remember what goes out.** `useState(value)` takes the first value, so the first draw does not wait.

**2. Start a wait after each change, and end the one before.**

```tsx
const timer = setTimeout(() => setSettled(value), ms);
return () => clearTimeout(timer);
```

React runs the clean-up before the effect runs again. For the five letters of a word it starts five timers and stops four. It also stops the last one when the component leaves the page. The caller has to know nothing of all this: a hook cleans up after itself.

**3. Write down what the effect reads.** That is `[value, ms]`. A change of the bed draws the page again, but the text is the same, so its wait goes on.

**4. Let the empty text through.** In the same effect, `""` goes into the state without a timer. The timer before it has already been stopped.

**5. Leave the type open.** With `<T>` a text gives a text and a number gives a number. The page needs no `as`.

## Common mistakes

- **No clean-up.** All the timers run out. The panel says `Asked: t`, `Asked: tu` and so on: every letter is asked, only later.
- **The empty text waits too.** The field is empty and the old herbs stand there for one more second.
- **`if (!value)`.** `0` is false as well, so the gardener runs to the seedlings while you are only passing them.
- **Only the way out is changed: `value === "" ? value : settled`.** The state still holds `tulsi`. Type a new letter, and the old herbs are back until the wait is over.

## The whole solution

[[code-tabs]]
