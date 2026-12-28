## The idea

`CRATES` holds something that can be lost: the order in which the crates came. So never move anything in it. For each choice, make a **copy**, sort the copy and draw it.

## Step by step

**1. Copy, then sort.** `[...CRATES]` is a new array with the same crates in it:

```js
const copy = [...CRATES];
if (chosen === "low") copy.sort((a, b) => a.price - b.price);
```

For `came` no rule fits, so the copy stays as it is.

**2. Say how to compare.** `sort` gives your function two crates. A number below 0 puts `a` first, a number above 0 puts `b` first, and 0 keeps them as they were. That last rule gives us the equal prices for free.

**3. Compare names.** Text cannot be subtracted. `a.name.localeCompare(b.name)` gives the right kind of number.

**4. Draw.** `render` reads the select and replaces all the items. Call it at the start and on `change`.

## Common mistakes

- **Sorting `CRATES` itself.** `sort` changes the array it is called on. After one sort, `As they came` has nothing to go back to.
- **Comparing prices as text.** Text goes character by character, so `₹1050` and `₹1500` come before `₹60`. A plain `sort()` on numbers does the same.
- **`reverse()` for high to low.** It turns the equal prices round too: Himsagar, Dasheri, Kesar. Turn the comparison round instead: `b.price - a.price`.
- **Sorting what is shown now.** After `Name`, the `₹450` crates come out as Dasheri, Himsagar, Kesar. Always start from `CRATES`.

## The whole solution

[[code-tabs]]
