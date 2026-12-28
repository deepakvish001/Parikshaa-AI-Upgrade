## The idea

A computer cannot hold most rupee amounts with a dot exactly. Try `0.1 + 0.2` in the console: the answer is `0.30000000000000004`. Whole numbers have no such trouble. So turn every amount into **whole paise** as soon as you read it, do all sums in paise, and put the dot back only when you write.

## Step by step

**1. Check the text first.** A pattern says exactly what an amount looks like:

```js
if (!/^\d+(\.\d{0,2})?$/.test(text)) return null;
```

`^` is the start and `$` the end, so nothing may stand before or after. `\d+` is one or more digits. The part in brackets, a dot and up to two digits, may be missing.

**2. Make paise from it.** Split at the dot and fill the second part up to two digits, because `.5` means 50 paise:

```js
const [rupees, paise = ""] = text.split(".");
return Number(rupees) * 100 + Number(paise.padEnd(2, "0"));
```

`Math.round(Number(text) * 100)` is right as well.

**3. Read all fields, then decide.** `update` first sets the mark on every field, to `true` or `false`, so an old mark goes away by itself. If one amount is `null`, there is no total.

**4. Write rupees.** 8825 paise are `Math.floor(8825 / 100)` rupees, and `8825 % 100` paise are left. `padStart(2, "0")` makes `05` out of `5`.

## Common mistakes

- **Adding in rupees.** `toFixed(2)` hides the tiny error on the screen, but `0.1 + 0.2 - 0.3` is not 0. The customer has paid everything and reads `₹0.00 left to pay`.
- **Cutting instead of rounding.** `19.99 * 100` is `1998.9999999999998`, and `Math.floor` makes 1998 of it. One paisa is lost.
- **Reading `.5` as 5 paise.** The `5` stands in the place of the tens.
- **`parseFloat`.** It takes the front of the text and forgets the rest: `12abc` becomes 12, and `1,200` becomes 1.

## The whole solution

[[code-tabs]]
