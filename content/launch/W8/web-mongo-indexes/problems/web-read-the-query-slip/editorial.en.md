## The idea

A slip has a hundred lines, but it answers three questions: **how were the documents found, how many were looked at for each one given, and was anything sorted by hand?** The rest can wait.

## Step by step

**1. Find the plan that was used.** MongoDB has two engines, and they save the plan at two places. One line covers both: `winningPlan.queryPlan ?? winningPlan`. What stands under `rejectedPlans` was only considered.

**2. Walk down.** The top stage gives the answer; the last one touches the collection or an index. So the loop goes on while there is an `inputStage`, and notes a `SORT` on its way.

```
LIMIT        stops after 20
  FETCH      takes the whole document, keeps the Vivo ones
    IXSCAN   walks technician_1_takenOn_1
```

**3. Take the totals** from `executionStats`. The numbers inside a stage are that stage's own: the `IXSCAN` above gives 240, the query gives 20.

**4. Judge.** `looked > 10 * Math.max(given, 1)` never divides, so a query that found nothing is no special case.

## What the words mean

| On the slip | Means |
|---|---|
| `COLLSCAN` | every document was read |
| `IXSCAN` | a piece of an index was walked |
| `FETCH` | the document was fetched for a key |
| `SORT` | the result was collected and sorted in memory, as no index gave that order |
| `EXPRESS_IXSCAN` | a short way for one simple equality, from MongoDB 8.0. `IDHACK` is the older one, for `_id` alone, and is still seen at times |

## When is a plan bad?

`COLLSCAN` is not bad by itself: `brand.json` read 640 documents and gave 80. An index is not good by itself either: the technician's query used one and still threw away eleven of every twelve documents. **Looked against given** tells more than the name of the stage. Ten is our shop's line, not MongoDB's. And a query that groups or counts reads many to give one, so this line is not for it.

An `$or` can have several stages below one, in a list `inputStages`. Then the chain is a tree, and the walk visits each branch.

## Common mistakes

- **Searching the whole text** for `SORT`: it is found in a plan that never ran.
- **Reading the first stage only.**
- **Looking at the milliseconds.** They change with each run; the documents looked at do not.

## The whole solution

[[code-tabs]]
