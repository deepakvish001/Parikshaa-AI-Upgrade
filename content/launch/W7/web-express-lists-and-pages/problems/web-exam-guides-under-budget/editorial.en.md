## The idea

Three things happen to the list, and their order is the whole problem: **first keep, then sort, then cut.** Each step needs the full result of the one before it. A page is a cut out of the sorted list, so all of it must be sorted. And sorting what will be thrown away is wasted work, so filter first.

## Step by step

**1. One filter at a time.** Start with all the guides and let each filter that was sent make the list smaller:

```js
let found = guides;
if (maxPrice !== undefined) found = found.filter((guide) => guide.price <= Number(maxPrice));
```

A guide that is still there at the end has passed them all. That is "every", without one long condition for each mix of filters.

**2. Ask "was it sent?", not "is it true?".** `undefined` is the only sign that a filter was not sent. A budget of 0 is a real budget. And everything in an address is text: `"false"` is a text of five letters, so `if (inStock)` says yes to it. Compare with `"true"` instead.

**3. Sort everything that was found**, with the `inOrder` that is given.

**4. Count, then cut.** `total` is the length after the filters and before the cut. For the example that is 5: with `items.length` it would be 2, and with `guides.length` 10, and the student would turn pages that are empty.

## What goes wrong in another order

Take the example, but cut before you sort. The first two maths guides on the footpath cost 120 and 80, so page 1 shows 120 and 80. It looks sorted, yet the dearest one, at 150, comes only on the last page. Such a bug is easy to miss, since each page looks fine alone.

## Common mistakes

- **`if (maxPrice)` after `Number`.** It loses the 0, and a student without money sees the most expensive guides.
- **`else if` between the filters.** Only the first one sent does any work.

At work the database takes these steps in the same order: where, order by, limit. The count is a second query with the same "where".

## The whole solution

[[code-tabs]]
