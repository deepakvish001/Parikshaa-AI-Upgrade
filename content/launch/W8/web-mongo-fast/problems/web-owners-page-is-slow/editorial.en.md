## The idea

"Slower each month" is the clue. The work of a morning is always about the same, so something on the page grows with the **age of the shop**. Do not guess: `/meter` lists each question with what it looked at. Four things stand out.

| What the meter shows | Cause | Cure |
|---|---|---|
| one aggregate looks at every job | the week is chosen inside `$facet` | `$match` before it, index on `paidOn` |
| a question of many thousand bytes | a list of all calls ever made | begin with the few that are ready |
| the same count six times | a loop over technicians | one `$group` |
| 120 looked at, 5 given | the order is made in memory | index on `{status: 1, takenOn: 1}` |

## Step by step

**1. `$facet` saves a trip, not the reading.** The pipelines inside it cannot use an index. When it stands first, MongoDB reads the whole collection. Both sums want the same week, so choose it once, in front.

**2. Begin from the small side.** "Ready, and not among 1000 phoned" grows for ever. "Of these 24 ready ones, who was phoned?" does not. `$nin` is rarely a help to an index either: almost everything is outside the list.

**3. Count once for all.** `$group` gives a line for each technician **who has open jobs**. Take the people from `technicians` and put the numbers beside them, with 0 where there is none.

**4. Let the index hold the order.** In `{status: 1, takenOn: 1}` all waiting jobs stand together, oldest first, and `limit(5)` stops after five. It also serves every question by `status` alone, so the old index can go.

## What an interviewer listens for

- You **measure first**, and name the cause before the cure.
- You ask what grows. A slow part that stays the same size can wait.
- You say what an index costs: a little work at every write.
- You check that the numbers are still right.

"I would cache it" is a fair last step, never the first: it hides the cause, and somebody must decide how old a number may be. Here the page has to be true when it is asked.

## Common mistakes

- **One trip at any price.** Fewer trips with the same reading is no cure.
- **An index for each field** on the page.
- **Losing the zeros** when a loop becomes a `$group`.
- **`$lookup` before `$limit`**: names for everyone, to show three.

## The whole solution

[[code-tabs]]
