## The idea

A **token bucket** allows a short rush and still holds the average down. Whoever has been quiet has 10 saved up; whoever sends all the time gets one every 6 seconds. And it needs very little memory: two values for each branch.

## Step by step

**1. No timer: reckon.** Nobody has to add one every 6 seconds. Keep what was in the bucket at a moment, `{ left, since }`. When somebody asks, work out how many came back since then:

```js
const back = Math.floor((time - bucket.since) / EVERY);
bucket.left = Math.min(SIZE, bucket.left + back);
```

`Math.min` is the top of the bucket. Without it a quiet hour would save up 600.

**2. Keep the rest of the time.** After 9 seconds one is back and 3 seconds are left over. So `since` moves on by `back * EVERY`, not to the present. If it were set to `time`, a branch that asks every 5 seconds would never get anything back. Only a full bucket starts from now, since it gains nothing.

**3. All or nothing.** Look first, take after. A refused batch leaves the bucket as it was.

**4. The wait depends on the batch.** Each missing one takes 6 seconds, less the time already gone:

```js
const wait = (wanted - bucket.left) * EVERY - (time - bucket.since);
```

**5. 11 is not 429.** A `429` promises that waiting helps. A bucket of 10 never holds 11, so the honest answer is `400`.

**6. Take before you send.** `send` waits for the SMS company. If the taking came after the `await`, a second batch would see the same full bucket in the meantime, and both would pass.

## A trap with fractions

Many programs keep `left` as a fraction and add `seconds / 6`. That is a good way too, and shorter. But 1/6 added six times gives 0.9999999999999999, not 1, and the reminder that is due does not go out. Whole milliseconds have no such trouble.

## Common mistakes

- **`setInterval` to fill up.** One timer for each branch, and it knows nothing of the clock given here.
- **Emptying the bucket for a refused batch**, so that a big batch starves the small ones after it.
- **One bucket for all branches.** Then the loud one takes from the quiet one.

If the SMS company fails, the clinic may want to put the reminders back into the bucket; that is a decision to write down, not to leave to chance.

## The whole solution

[[code-tabs]]
