## The idea

JSON has only text, numbers, `true`, `false`, `null`, lists and objects. MongoDB has more, for example a real date. So between the file and the database stands your code, and it decides once what each value **is**. Everything that is asked later, "sales of today", "the total of the week", depends on it.

## Step by step

**1. The date.** `new Date(sale.at)` reads the text together with its `+05:30` and holds one exact moment. The driver saves it as a date. As text, two times with different zones would be compared letter by letter.

**2. The money.** `Number("19.99") * 100` is `1998.9999999999998`, because most decimals cannot be held exactly. The nearest whole number is the right one:

```js
paise: Math.round(Number(sale.rupees) * 100)
```

From then on only whole paise are added, and nothing is lost. The weight may stay `1.5`: it is measured, not counted.

**3. The phone.** "Has none" and "was not asked" are two facts. The first is `null`, the second is a field that is not there. So add the field only when the file had it, with `if (sale.phone !== undefined)`.

## Common mistakes

- **`Math.floor`, or no rounding.** Many amounts come out right, and some lose a paisa or stay a long decimal.
- **Keeping `at` as text.** It looks fine in a list, but it is not a date for the database.
- **Always writing `phone: sale.phone`.** A key that is missing gives `undefined`, and that is saved as `null`: now the shop believes the customer has no phone.
- **`if (sale.phone)`.** `null` is not true, so the customer's clear answer is lost.

## The whole solution

[[code-tabs]]
