## What I saw first

I opened the board twice.

- The first `GET /api/prices`: `200`, and the prices are right.
- The second, a moment later: `500`. In the terminal: `TypeError: Body is unusable: Body has already been read`.

Then I looked at `/ops/company`. `asked` was 1. So the second board did not even go to the company. It failed on something **we had kept ourselves**.

## What the app keeps

```js
const answer = await fetch(PRICES_URL);
…
known = { at: now(), answer };
```

and further down, for every board:

```js
const { date, cylinders } = await known.answer.json();
```

`answer` looks like the prices, but it is a `Response`: a status, some headers, and a body that flows in once. `.json()` reads that body to its end. The next `.json()` finds nothing left to read, and throws. After ten minutes a new question brings a new `Response`, good for one reading again. That is Suresh ji's "right once, then wrong".

## The Friday

I set the company to `silent` and opened the board. No answer, no error, nothing in the terminal. When a request simply hangs, I ask: who is waiting, for whom, and until when? The page waits for our server, our server waits for the company, and nobody has said until when. `fetch` alone will wait for minutes. Our stand-in hangs up after 1.5 seconds, and `hungUp` on `/ops/company` went from 0 to 1: it was the company that ended the silence, not we.

The road for a bad day was already built: `catch` sets `old`, and the last prices go out. A silent company never led there, because silence is not an error until we make it one.

## The repair

Everything is in `ask()`:

```js
const answer = await fetch(PRICES_URL, { signal: AbortSignal.timeout(patience()) });
if (!answer.ok) throw new Error(`The company answered ${answer.status}`);
const { date, cylinders } = await answer.json();
known = { at: now(), date, cylinders };
```

The body is read once, inside the question, and what we keep is plain data that a hundred boards can read. `patience()` is asked at each question, so the limit is the one that holds now. The signal covers the body too: if the company stops in the middle of its answer, `answer.json()` is cut off as well. And `known` changes only when all went well, so a failure spoils nothing.

## Why the quick repairs are not enough

- **A race between `fetch` and a timer.** `fetch` is done as soon as the *first* words arrive. A company that stops halfway has won the race, and `.json()` waits until the company hangs up.
- **Asking the company for each board.** No kept `Response`, no error. But ten boards make ten questions, and the ten minutes are gone.
- **Keeping the question itself for ten minutes.** Nice and short, until a question fails. Then the failure is kept for ten minutes too, though the company is back.
- **`200` with an empty list.** The board looks fine and shows nothing. `503` says honestly that we do not know.

## How to see it sooner

Test every outside service in four ways: it answers, it fails, it is silent, it stops halfway. A stand-in like `company.js` makes that a minute's work. And always open a page **twice**: the first time shows that we can fetch, the second that we can remember.

## The whole solution

[[code-tabs]]
