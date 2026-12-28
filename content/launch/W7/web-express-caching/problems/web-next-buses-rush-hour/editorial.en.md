## The idea

A cache usually keeps **answers**. This one is easier if it keeps **promises**. A promise is there from the first moment, before the depot has said a word, so the second person finds it and waits for the same call. One `Map` from stop to `{ answer, keptAt }` then holds both: what is on its way and what has come.

## Step by step

**1. Put the promise in before any `await`.** Between looking into the `Map` and writing into it nothing may wait. Then a hundred requests cannot slip in between.

```js
const entry = { answer: askDepot(stop), keptAt: null };
kept.set(stop, entry);
```

**2. The age begins when the answer comes.** Until then `keptAt` is `null`, and the entry is good for all who ask. Afterwards it is good while `now() - keptAt < 20_000`. Reading does not make it younger.

**3. A failure goes out again.** When the promise rejects, the entry is taken out. But only if it is **still ours**: meanwhile a newer entry may stand under the same stop.

```js
if (kept.get(stop) === entry) kept.delete(stop);
```

**4. A delay.** `forgetBus` deletes the entry of every stop the bus passes. Now look at the hard case: the depot reads its table, the delay comes, the old answer arrives. In our version nothing can go wrong. The entry was deleted, and nobody puts it back: the late answer only fills an object that the `Map` no longer knows. Those who waited get it, the next person starts a new call.

## Common mistakes

- **Storing the answer when it arrives**, with `kept.set(stop, …)` after the `await`. The old answer comes back in after the delay has cleared it, and stands there for 20 seconds. It happens rarely, so nobody can repeat it, and that makes it dear.
- **No common call.** The cache works, but in the moment when it is empty, everybody goes to the depot at once. That is the very moment for which it was built.
- **Keeping the rejected promise.** One short failure becomes 20 seconds of `502`.
- **`kept.clear()` at each delay.** Correct answers, but in the rush hour some bus is always late, and the cache is always empty.

With several servers each has its own `Map`, and a delay must reach them all. Then people often use Redis as a common cache. The four questions stay the same: how old, who asks, what if it fails, what made it old.

## The whole solution

[[code-tabs]]
