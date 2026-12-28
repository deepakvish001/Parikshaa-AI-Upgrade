## The idea

A question to a server cannot be taken back into your hand. You can only decide whether you still care about its answer. So each question gets a small note of its own, "still wanted", and the moment something newer is asked, that note is turned to "no". Trying again is nothing special: it is simply one more question.

## Step by step

**1. The effect belongs to one question.**

```tsx
useEffect(() => {
  let wanted = true;
  ferriesFrom(ghat).then(
    (answer) => { if (wanted) setFerries(answer); },
    () => { if (wanted) setFailed(true); },
  );
  return () => { wanted = false; };
}, [ghat, tries]);
```

Every run has its own `wanted`. React calls the clean-up of the old run before the new one starts. So at most one question is wanted, and it is always the newest one.

**2. Guard both ways out.** A late failure is a late answer too. Without the second `if`, the board shows Fort Ghat's ferries, and then an old Mill Ghat error wipes them away.

**3. Try again with a counter.** The ghat is the same, so `[ghat]` alone would not run the effect again. `tries` changes with each press. One function `ask` does it all: it sets the ghat, counts, and clears the old result.

**4. Clear at the press.** `setFerries(null)` and `setFailed(false)` go together with the new choice in one update. So the wrong times are never seen under the new name, not even for a moment.

## Common mistakes

- **A guard on the good answer only.** It looks finished until an old question fails.
- **Try again asks by itself,** outside the effect. That question has no clean-up. Press it, choose another ghat, and its answer comes in late.
- **The error stays while asking again.** People press again and again, because nothing seems to happen.
- **Comparing with `ghat` inside `then`.** The function remembers the `ghat` of its own draw, so the comparison is always true.

## Other shapes

`AbortController` works as well: call `abort()` in the clean-up, and leave out the `AbortError` when you handle failures. Or put the result into a component of its own with `key={ghat + tries}`: each question then gets a fresh component, and a late answer reaches one that has already left the page.

## The whole solution

[[code-tabs]]
