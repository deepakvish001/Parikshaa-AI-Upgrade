## The idea

One partner's program must not eat the time of all the others. So we count: **so many requests, for each caller, in each minute**. This is the simplest rate limit there is, a *fixed window*. It needs two things for a caller: which minute we are in, and how many searches came in it.

## Step by step

**1. Give the minute a number.** Divide the time by the length of a minute and drop the rest. All moments from `10:00:00` to `10:00:59.999` give the same number:

```js
const minute = Math.floor(now() / MINUTE);
```

**2. Look the caller up.** A `Map` holds `{ minute, used }` under `req.caller`. If the stored minute is not the present one, the old count means nothing any more: begin again at 0. No timer is needed; the count is put right when somebody asks.

**3. Refuse with 429.** The status `429 Too Many Requests` says "you did nothing wrong, only too much of it". With `used >= LIMIT` before adding one, the fifth search still passes and the sixth does not.

**4. Say when to come back.** The next minute begins at `(minute + 1) * MINUTE`. The difference, in seconds, goes into `Retry-After`. Round up: with half a second left, rounding down would say 0, and a polite program would ask again too early.

**5. The place.** The limit stands after `who`, since it must know the caller, and before the work it protects.

## What it cannot do

A fixed minute has a weak edge. Five searches at `10:00:59` and five more at `10:01:00` are both allowed: **twice as many within a second or two**. For a search that is fine. Where it is not, you need a minute that slides along; that is the next problem.

The counts here live in the memory of one server, so a restart forgets them, and two servers would each count alone.

## Common mistakes

- **One counter for everybody.** The noisy store then locks out reception, the very thing we wanted to stop.
- **`Retry-After: 60` always.** The partner waits longer than it must.
- **The minute begins with the first search.** Also a known rule, but not the one promised here: the partner is told another time.
- **Status `403` or `200` with an error inside.** Programs know from `429` that waiting helps.

At work people often take the package `express-rate-limit`. It does what you have just built.

## The whole solution

[[code-tabs]]
