## The idea

Technicians and brands are **many to many**. In tables that needs a third table. In documents the list can stand on one of the two sides, so ask: **which side has the short list?** A technician knows ten brands at most, and that will not change. A brand has thousands of technicians, and more each month. The list belongs to the technician.

The other direction is not lost. `{ "brands.id": "mi" }` finds every technician with that brand in the list. With an index on `brands.id` it stays quick, and the chapter on indexes shows how.

## Step by step

**1. The card needs names, so copy the name.** With only the ids inside, each card would need a second look into `brands`. The copy makes the card one trip.

**2. Put it on once.** The test and the write are one command. The filter lets the update through only if no element has this id:

```js
technicians.updateOne({ _id: id, "brands.id": { $ne: brandId } }, { $push: { brands: { id, name, since } } });
```

If nothing matched, either the brand was there already or there is no such technician. Reading the card tells which.

**3. Pay for the copy when a name changes.** First the brand, then all the cards. `$[one]` with `arrayFilters` points at the right element. As a brand stands only once on a card, `"brands.$.name"` does it too.

## Is the copy worth it?

| Copy it | Do not copy it |
|---|---|
| read very often, changed almost never: a brand's name | changes all the time: how many jobs are open |
| short | long texts, photos |

A new name is written in two commands. Between them some cards still show the old name, and if the program stops there, they keep it. Sending the same new name again repairs that. And a training written at the same moment can still carry the old name. For a brand's name that is acceptable; for money it would not be.

## Common mistakes

- **`$addToSet` for objects.** It compares the whole object. Another `since` makes another element.
- **`$[]`** in place of `$[one]`: every brand on the card gets the new name.
- **Reading first, then `$push`.** Four requests at once all read "not there".
- **The list on the long side.** It works well with ten technicians, and a document can hold 16 MB at most.

## The whole solution

[[code-tabs]]
