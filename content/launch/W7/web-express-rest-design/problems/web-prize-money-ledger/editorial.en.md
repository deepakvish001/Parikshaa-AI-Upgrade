## The idea

An API is read by programs, and a program needs **one rule, not three**. If every good answer has `data` and every bad one has `error`, the caller writes the code that opens an answer once. If all money is `amountPaise` and all times carry their zone, nobody has to ask which route they are on.

## Step by step

**1. One place for the envelope.** Two tiny functions make every answer. A route cannot forget the form, because it never writes it:

```js
const send = (res, data) => res.json({ data });
const notFound = (res, message) => res.status(404).json({ error: { code: "not_found", message } });
```

`code` is for programs and stays the same for ever. `message` is for people and may be reworded.

**2. One place for each thing.** `toPrize` and `toPayment` turn a row into what the caller sees. The list and the single prize use the same `toPrize`, so they can never drift apart.

**3. Money.** Take out **all** the commas, then count in paise. Decimals are not exact in a computer:

```js
0.29 * 100 // 28.999999999999996
```

`Math.round` puts it right, once, at the door. After that all sums are done with whole numbers.

**4. Times.** `"2026-11-14 09:30"` does not say where it is half past nine. `new Date(text)` takes the zone of the machine it runs on, UTC on most servers, and is five and a half hours off. The ledger speaks of India, so write that down: `T` in the middle, `:00+05:30` at the end. An empty text is not a time, so it becomes `null`.

**5. The last `app.use`.** Without it Express answers an unknown address with a page of HTML, and the caller's `JSON.parse` falls over.

## Common mistakes

- **`replace(",", "")`** takes out only the first comma. `"1,00,000"` becomes `"100,000"`, that is `NaN`, and JSON writes `null`.
- **`Math.trunc` or `parseInt`** for the paise: `28.999…` becomes 28, and one paisa is lost.
- **`toISOString()`** always ends in `Z` and tells the time in UTC. Write `+05:30` in place of that `Z` and you name another moment: the hour of one place with the zone of another.
- **The row itself in the answer.** The day the clerk renames a column, every caller breaks.

## The whole solution

[[code-tabs]]
