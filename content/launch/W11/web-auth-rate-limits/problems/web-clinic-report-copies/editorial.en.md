## The idea

A count that starts again on the minute cannot see what happened a moment before. A **sliding window** asks another question at every request: how many copies are younger than 60 seconds, seen from now? A single number cannot answer that. So keep the **times** of the copies, a small log for each caller.

## Step by step

**1. Drop the old ones, then count.**

```js
const times = (copies.get(req.caller) ?? []).filter((t) => t + WINDOW > time);
```

At exactly 60 seconds `t + WINDOW` equals `time`, so that copy is out. This edge matters: a caller who waits as long as `Retry-After` said must get in.

**2. Refuse, or write down.** With five times in the list, answer `429` and write nothing. Only a request that passes adds its time. So the list never holds more than 5 numbers, however often somebody asks.

**3. When to come back.** The times are in order, the oldest first. The next place is free when `times[0]` is 60 seconds old:

```js
const wait = times[0] + WINDOW - time;
```

**4. Throw away quiet callers.** Every new caller adds an entry to the `Map`. Where callers are addresses from the whole internet, that is a memory leak which strangers can fill. No timer is needed: once a minute the first request that comes walks through the `Map` and deletes each caller whose **newest** copy is too old. Doing it at every request would work too, but costs a walk each time.

**5. No gap.** Between looking and writing down there is no `await`. So nine requests at one moment are handled one after another, and five pass.

## What it costs

A fixed minute keeps two numbers for a caller, this keeps up to 5 times. With a limit of 5 that is nothing; with 10,000 an hour it is a lot. Then people keep two counts, of this minute and the last one, and reckon a good guess from both, or use a bucket, which is the next problem.

## Common mistakes

- **Writing down the refused ones as well.** A program that asks every ten seconds then stays locked out for ever. Some services want that; here it was not promised.
- **`>=` in the filter.** The caller comes exactly on time and is refused.
- **`copies.clear()` once a minute.** The memory is clean, but the busy callers get five new copies: the fixed minute is back.
- **`Retry-After` from the newest copy.** The first place becomes free with the oldest one.

## The whole solution

[[code-tabs]]
