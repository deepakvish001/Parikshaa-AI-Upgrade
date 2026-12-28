## The idea

The starter needs two writes for one claim: take the tins, then write the claim. Between any two writes the power can go. Turning them round does not help: then there is a claim that took nothing.

A transaction would be one answer. Here there is a simpler one. **MongoDB changes one document whole or not at all.** So put everything that must change together into one document, and one write is enough.

## The shape

```json
{ "_id": "diwali", "tins": 10, "claims": [{ "member": 14, "tins": 3 }] }
```

`left` is not stored. It is the total less the claims, so the two can never disagree.

## Step by step

**1. Both rules in the filter of one update.**

```js
{
  _id: id,
  "claims.member": { $ne: member },
  $expr: { $lte: [{ $add: [{ $sum: "$claims.tins" }, tins] }, "$tins"] },
}
```

- `"claims.member": { $ne: member }` fits only if **no** claim in the list is from this member. It also fits when there is no list yet.
- `$sum` adds up the list in the document itself; without a list it is 0.

**2. `$push` the claim.** It lands at the end, so the list is in order of coming. The first `$push` makes the list.

**3. Nothing written? Ask the drive why.** Look for the member's own claim first and only then say "not enough left". Otherwise a member whose claim is safe gets `409` once the ghee is gone.

## Why asking again is safe

After a power cut nobody knows if the claim arrived. Here that does not matter: if it did, the member gets it back with `200`; if not, it is made now. A request that may be sent twice without harm is called **idempotent**.

## When one document is not enough

A document can be 16 MB at most, and every claim changes the same one. That is fine for a few hundred claims. A list that grows without end needs its own collection, and then a transaction.

## Common mistakes

- **Read first, then write:** ten requests read the same ten tins.
- **Two writes with a "take it back" in `catch`:** in a power cut nobody runs the `catch`.
- **`$addToSet`:** `{ member: 14, tins: 2 }` is not equal to `{ member: 14, tins: 3 }`, so both go in.

## The whole solution

[[code-tabs]]
