## The idea

One bad row should cost one house, not the whole round. So ask twice: is the file a list at all, and then, for each row, is this a house? The second question is a function of its own, and `filter` can put it to every row.

## Step by step

**1. Read the error.** `Type 'unknown' is not assignable to type 'House[]'` says that nobody has looked at the file yet. `Array.isArray(file)` is the first look. If the answer is no, return the reason and stop.

**2. Notice the quiet `any`.** `Array.isArray` turns `unknown` into `any[]`. From there `row.litres` would build, and so would `row.liters`. One line brings the question back:

```ts
const rows: unknown[] = file;
```

**3. Say what a house is.** `isHouse` returns `row is House`. `typeof null` is `"object"`, so `null` needs its own test. A list is an object as well, but it has no `id`. For `litres`, the range `0` to `20` also stops a number such as `1e999`, which JSON turns into `Infinity`.

**4. Filter with it.** `filter` knows functions of this kind. Give it `isHouse`, and `unknown[]` becomes `House[]` without a word from you.

**5. Count and add.** The rows left out are the difference of two lengths. The sum runs over the good houses, whose litres are surely numbers now, so `+` adds and never joins texts.

## Common mistakes

- **Working on the `any[]`.** `"2" >= 0` is true, because JavaScript turns the text into a number for you. Then `1.5 + "2"` is the text `1.52`.
- **Asking whether a value looks filled.** The tea stall has id `0`, a house that is away takes `0` litres, and many notes are empty.
- **`every` where `filter` belongs.** One `null` and nobody gets milk.
- **`as House[]` after the filter.** The compiler believes it, and the page prints `undefined`.

## The whole solution

[[code-tabs]]
