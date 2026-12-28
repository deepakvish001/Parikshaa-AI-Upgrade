## The idea

A filter is an ordinary object. So you need not write one filter for each of the many combinations of ticks. Begin with `{}`, which holds nothing back, and add one field for each thing that was asked. All fields of a filter must be true together, which is just what several ticks mean.

## Step by step

**1. Refuse what you do not know.** If any key of `query` is not one of the four names, return `null`. A mistyped `catgory=dal` then gets a clear 400, instead of the whole shop.

**2. Asked or not asked.** The question is never "is the value true?", but "is it there?":

```js
if (max !== undefined) filter.price = { $lte: Number(max) };
```

**3. One or many.** `[category].flat()` makes a list out of both: `"dal"` becomes `["dal"]`, and a list stays as it is. Then `$in` serves both cases.

**4. A number, really.** `Number("cheap")` is `NaN`, so refuse it. An empty text is a trap: `Number("")` is 0. Look for it first.

**5. Yes and no.** Both are a wish. `no` asks for `stock: 0`; only a missing `inStock` means "all the same to me".

## Common mistakes

- **`if (Number(max))`.** 0 counts as false, so `max=0` holds nothing back and the whole shop appears.
- **`{ brand: query.brand }` always.** When it was not asked, that is `undefined`. The driver sends it as `null`, and only loose items without a brand are found.
- **`{ category: query.category }`.** With two ticks this compares with a whole list, and no item has a list as its category.
- **Giving `query` itself to `find`.** Then anyone may write your filters, and `max` is not even a field.

## The whole solution

[[code-tabs]]
