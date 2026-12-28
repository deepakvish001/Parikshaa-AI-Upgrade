## The idea

A page is a **window** on one long, ordered list. To cut the same list into the same pages every time, the order must be fixed first. Only then does "pass over 4, give 4" mean anything.

## Step by step

**1. An order without doubt.** If only the price counts, three items of ₹10 may stand in any order, and that order may change from one question to the next. Then an item can show on two pages, or on none. A second field settles it:

```js
products.find().sort({ price: 1, name: 1 });
```

`1` means upwards, `-1` downwards. The name only matters where the prices are equal.

**2. Pass over the pages before.** On page 1 nothing is passed over, on page 2 one page of 4. So it is `(page - 1) * PER_PAGE`.

**3. Count the pages.** 9 items need a third page for the last one, so round up: `Math.ceil(9 / 4)` is 3. For 8 items it is exactly 2, and for 0 items it is 0. No `if` is needed.

**4. After the end.** If more is passed over than there is, the cursor simply has nothing to give, and `toArray()` returns `[]`.

## Common mistakes

- **Sorting the list of 4 in JavaScript.** The database has then already chosen some 4 items, and you only tidy up those.
- **`skip(page * PER_PAGE)`.** The first page is never seen by anyone.
- **`Math.floor(total / PER_PAGE) + 1`.** Right for 9 items, but 8 items get an empty third page.

It does not matter in which order you write `sort`, `skip` and `limit`: the database always sorts, then skips, then limits.

`skip` still walks over everything it leaves out. For page 5,000 of a large shop people at work ask instead for "the next 4 after this price and name".

## The whole solution

[[code-tabs]]
