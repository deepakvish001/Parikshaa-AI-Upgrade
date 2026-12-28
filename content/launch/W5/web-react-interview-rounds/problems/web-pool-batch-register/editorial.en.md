## The idea

The old register says everything twice. Before you cut it, ask of each state: **who needs it?** The text being written and its error matter to one batch. The lists matter to the batch and to the line for the whole pool. That decides where each one lives.

## Step by step

**1. One card from the data.** Whatever differs between Early lap and Evening dip is already in `batches`:

```tsx
{batches.map((batch) => (
  <BatchCard key={batch.id} batch={batch} list={lists[batch.id] ?? nobody} onAdd={add} onTakeOut={takeOut} />
))}
```

A fifth batch is then one more line in `batches.ts`. No check can try that, but an interviewer will ask.

**2. Text and error go down** into the card. Writing now draws one card.

**3. The lists stay up** in one state, by batch id. Who swims and who waits is worked out:

```tsx
const swimming = list.slice(0, batch.limit);
const waiting = list.slice(batch.limit);
```

When someone leaves, the first who waits moves up by itself. The whole pool is a sum over the same lists.

**4. Leave the other cards alone.** An Add changes the register, so it draws all four cards. `memo(BatchCard)` skips a card whose props are the same. For that, `add` and `takeOut` must stay the same functions (`useCallback`), and an empty batch must always get the same empty list, `nobody`.

## Common mistakes

- **All text in the register.** One shared `name` fills four fields, and every key draws everyone.
- **Totals in states of their own.** Asha leaves, Chini moves up, and the total forgets one of the two.
- **`place <= limit`.** Places start at 0, so one too many swims.
- **`memo` with a new function each time.** The card gets something new in every drawing, so nothing is skipped.

## In the interview

Give five minutes to reading and say what you will move where. First get four cards working, then limit and waiting, then errors and focus. Look at the meter last: if the state stands in the right place, little is left to do. The interviewer looks for that order, and for a split that follows the data, not the number of lines.

## The whole solution

[[code-tabs]]
