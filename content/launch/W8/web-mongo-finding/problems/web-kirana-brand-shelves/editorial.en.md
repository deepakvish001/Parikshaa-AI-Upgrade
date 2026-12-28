## The idea

Documents in one collection need not have the same fields. So "not Tata" has two readings: another brand, or no brand at all. MongoDB takes the wide one. `$ne` and `$nin` ask only "is this value there?", and a document without the field surely does not have it, so it is found.

That is what `exceptBrands` needs, and too much for `otherPackets`.

## Step by step

**1. One of many.** `{ brand: { $in: brands } }` takes the list as it is. With an empty list no document can be one of them, so nothing is found. No `if` is needed.

**2. None of many.** `{ brand: { $nin: brands } }` finds all the rest, loose items as well. With an empty list that is the whole shop.

**3. Another brand, but some brand.** Two questions about one field go into one object:

```js
products.find({ brand: { $ne: brand, $exists: true } });
```

## Common mistakes

- **Stopping at `$ne`.** It looks right as long as every test item has a brand. Then loose sugar stands on the shelf of packets.
- **Adding `$exists: true` everywhere.** Now the loose items are missing from "everything else".
- **Giving the list as the value**, `{ brand: brands }`. That asks for a document whose `brand` is itself this list, and there is none.
- **Treating an empty list as "no filter".** The question was "items of these brands", and there were no brands. The honest answer is `[]`, not the whole shop.

When you write "not" in a filter, always ask what should happen to documents that lack the field.

## The whole solution

[[code-tabs]]
