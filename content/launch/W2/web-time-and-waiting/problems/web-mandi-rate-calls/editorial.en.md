## The idea

Both parts say "not so often", but they are not the same wish.

- **Typing:** only the *last* text matters, so wait until the person has stopped. This is called **debounce**.
- **Refresh:** the person wants an answer *now*, so let the first press through and close the door for a while. This is called **throttle**.

Mix them up and the page feels wrong: a Refresh that waits seems broken, and typing that asks at the first letter asks for `o`.

## Step by step

**1. Wait for quiet.** Each key cancels the last wait and starts a new one. Only the wait after the last key lives long enough to ring:

```js
clearTimeout(typing);
typing = setTimeout(() => askRates(text), 2000);
```

**2. Cancel before you look at the text.** `clearTimeout(typing)` is the first line of the function, before the test for empty text. If someone types `o` and removes it, the wait for `o` must go too. `trim()` makes a field of spaces count as empty.

**3. Close the door behind Refresh.** One `true` or `false` is enough:

```js
if (text === "" || resting) return;
askRates(text);
resting = true;
setTimeout(() => { resting = false; }, 10000);
```

A press while `resting` is true leaves at the first line. It starts no timer, so it cannot make the rest longer, and nothing is kept for later.

**4. Let the two meet.** Type `onion` and press Refresh a second later. The page asks at once, and the waiting question would ask the same again. So Refresh also calls `clearTimeout(typing)`.

## Common mistakes

- **`setTimeout` without `clearTimeout`.** Then every key still asks, only 2 seconds later. Five letters, five calls.
- **Returning for empty text before cancelling.** The table is cleared, and 2 seconds later an old answer fills it again.
- **Starting the 10 seconds again at each press.** Someone who keeps tapping every few seconds never gets new rates.
- **One timer variable for both.** Then a key cancels the rest of Refresh, or Refresh cannot tell what it cancels.

## The whole solution

[[code-tabs]]
