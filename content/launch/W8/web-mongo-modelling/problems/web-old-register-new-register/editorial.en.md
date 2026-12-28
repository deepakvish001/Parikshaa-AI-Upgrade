## The idea

A collection does not force one shape on its documents, so nothing has to be changed in one night. Three small rules carry the shop over: **read both, write only the new one, move the rest bit by bit**. The field `v` says which shape a document has, so nobody has to guess.

## Step by step

**1. One door for reading.** `show` takes any document and gives the new shape. All the rest of the program knows one shape only.

**2. Ask for both.** An old job has no `gadget.kind`, so a search for it does not find the job, and no error tells you. Ask with `$or`: what fits in the new shape, or anything old. The old ones are then read and sorted out in the program.

**3. Check at the door.** Mixers and phones share a collection because they are listed together. `kind` says which fields to expect, so check those before writing. A validator on the collection can hold the same rule for every program.

**4. Move with a condition.** Between your read and your write somebody may have changed the job. So the update itself asks whether the job is still old:

```js
jobs.updateOne({ _id: job._id, v: { $exists: false } }, { $set: { v: 2, customer, gadget }, $unset: { item: "" } });
```

If somebody was quicker, it matches nothing and does no harm. That is why two moves may run at once, and why a move that broke off can simply start again. `$set` also leaves `note` alone.

**5. A changed phone** uses the same step: make this one job new, then change the field. Jobs in use move over by themselves.

**6. What cannot be read** stays, and is counted. The move goes on past it until it has its `limit`.

## When is this right?

| Way | Right when |
|---|---|
| both shapes for a while | the shop stays open, or there are very many documents |
| one update for all, at night | there are few documents and a pause is fine |
| both shapes for ever | almost never: each new query must know both |

Reading all old jobs for each list is dear while there are many. It gets cheaper with each move, and at `left: 0` the code for the old shape can go.

## Common mistakes

- **Writing the whole document back** as it was read earlier.
- **`limit` on the search**: the unreadable jobs fill it each time.
- **Throwing away `item`** before anybody could read it.

## The whole solution

[[code-tabs]]
