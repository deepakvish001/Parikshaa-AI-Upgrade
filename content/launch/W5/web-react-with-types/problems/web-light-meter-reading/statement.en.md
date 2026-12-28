A family works out its electricity bills. So far every reading gets a bill, and the file is full of type errors. **Finish `meter-form.tsx`.** The other files are fixed. Keep the labels, the classes and the exports.

**The button `Work out the bill`** (or Enter) gives one of two results. `BillLine` shows it, in a `p` inside the box `answer`:

| Result | Its facts | Class, and text |
|---|---|---|
| `kind: "bill"` | `units`, `amount` | `bill`: `Units used: 37. Bill: ₹198.` |
| `kind: "refused"` | `why` | `refused`: the text of `why` |

- Units are the new reading minus `last`. `amountFor` in `rates.ts` gives the amount.
- `0` units is a bill too.
- Not only digits, or empty: `Write the reading in digits.`
- Below the last reading: `The meter showed 4820 last time. Read it again.`

At first the box is empty. The line changes only with the button.

**Focus.** A refusal puts it in `New reading` of the same form. A bill does not move it.

**The types count.** `uses.tsx` tests the type of `result`: uses that must be right and uses that must be refused. Submit does not pass with a type error. Not allowed: `any`, `@ts-ignore`, `as unknown`, `as never`.

**Example.** House, `4820`, Home: `Units used: 0. Bill: ₹50.`
