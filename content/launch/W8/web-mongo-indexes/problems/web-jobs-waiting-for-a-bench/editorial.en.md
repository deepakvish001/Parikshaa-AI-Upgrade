## The idea

An index of several fields is **one** list, sorted by the first field, then by the second inside each value of the first, and so on. So the order in which you write the fields decides everything. Ask what the database meets when it walks along that list.

The question has three kinds of fields:

| Kind | Fields | Wish |
|---|---|---|
| equal to one value | `bench`, `status` | go straight to one block |
| gives the order | `takenOn` | the block is sorted already |
| a range | `minutes` | skip what does not fit |

The guideline is **equality, sort, range**: put them in the index in this order.

## Step by step

**1. The equal ones first.** With `bench, status` in front, all waiting jobs of bench B-2 stand together. Which of the two goes first does not matter here.

**2. Then the order.** Inside this block the entries lie by `takenOn`. The first one is the oldest, so the database walks from there and stops at the tenth that fits.

**3. The range last.** Some entries on the way have too many `minutes`. The number stands in the entry itself, so the job need not be fetched to see that. That is why `looked` equals `given`, while `keys` is a little higher.

## Why not the range before the order?

With `bench, status, minutes, takenOn` the block lies by length: all of 15 minutes, then all of 20. Inside each length the dates are in order, but not across them. The database has to walk over **every** entry that fits and sort them all, only to give ten.

## Why not the order first?

With `takenOn` in front there is no sort either. On a busy bench it even looks good, as every second entry is one of its own. For the quiet bench the database walks past everyone else's jobs. **Test an index with the rare value as well**, not only with the common one.

## When not

It is a guideline, not a law. If a range lets only a handful through, say three jobs out of thousands, sorting those three is cheaper than walking over all in order. Then the range may go before the sort. Look at `keys` and `looked` with your real data.

## Common mistakes

- **An index for each field.** For a question like this the database normally takes one and does the rest by hand.
- **Leaving the old index there.** `{ bench: 1 }` is the start of the new one, so it can do nothing more, yet each write keeps it up to date.

## The whole solution

[[code-tabs]]
