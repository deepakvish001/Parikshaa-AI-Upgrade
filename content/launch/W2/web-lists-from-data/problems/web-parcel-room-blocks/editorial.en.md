## The idea

Go in one direction: **filter, then group, then add up**. If the groups are made from the parcels that were found, every heading and every weight speaks about what is shown. Nothing has to be corrected later.

## Step by step

**1. Filter.** `found` holds the parcels whose name contains the search text, both in small letters.

**2. Get the names of the blocks.** A `Set` keeps each value once:

```js
const names = [...new Set(found.map((parcel) => parcel.block))].sort();
```

A block without a match is not in `found`, so it is not in `names` either.

**3. Make a section for each name.** Its parcels are `found.filter((parcel) => parcel.block === name)`. A filter keeps the order, so they stay in order of arrival.

**4. Add up, round at the end.** Decimal numbers carry tiny errors: `0.1 + 0.2 + 0.3` is `0.6000000000000001`. Add first, and write with `toFixed(1)`. It also turns `3` into `3.0`.

**5. The message.** It is about `found` too. Give it a text in both cases, or an old line stays.

## Common mistakes

- **Blocks as they come.** Without `sort`, Narmada is first, because its parcel arrived first.
- **The plain sum on the page.** Ganga gets `0.6000000000000001 kg`, and Narmada `3 kg`.
- **Totals from all the data.** For `meera` the heading says `Ganga, 3 parcels` over a single row.
- **Block names from `PARCELS`.** After a search, `Betwa, 0 parcels` stays on the page as an empty box.

## The whole solution

[[code-tabs]]
