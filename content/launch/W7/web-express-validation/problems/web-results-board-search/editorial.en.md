## The idea

A query has no numbers and no dates. It has **texts**. So there are two steps, and the order matters: first ask whether the text is written rightly, then turn it into a number. If you turn it first, the mistake is gone before anyone has looked.

## Step by step

**1. What `req.query` holds.**

| Address | `req.query.minAge` |
|---|---|
| `/results` | `undefined` |
| `/results?minAge=15` | `"15"` |
| `/results?minAge=` | `""` |
| `/results?minAge=12&minAge=15` | `["12", "15"]` |

**2. Why not `Number` at once?** Because it is too kind: `Number("")` is 0 and `Number("1e1")` is 10. `z.coerce.number()` uses the same `Number`, so it gives the same surprises. `Number.parseInt("12abc", 10)` is kind in another way: it gives 12.

```js
const wholeNumber = z.string().regex(/^[0-9]+$/).transform(Number);
```

`z.string()` refuses the list of a name that comes twice. The pattern wants one digit or more and nothing else, so the empty text, `-3` and `4.5` fall out. Only then does `transform` make the number.

**3. A day of the calendar.** The pattern "four digits, two, two" also fits `2026-02-30`. `new Date("2026-02-30")` does not complain either: in Node it becomes 2 March. `z.iso.date()` knows the length of each month, and leap years.

The date stays a text. In the form `YYYY-MM-DD` the order of the texts is the order of the days, so `r.date >= from` and `r.date <= to` are right, with both days included.

**4. Filter.** Ask whether the parameter was sent, not whether it is "true":

```js
maxPoints === undefined || r.points <= maxPoints
```

## Common mistakes

- **`if (maxPoints)` on a number.** 0 counts as false, so the search for 0 points shows everyone.
- **Treating the empty value as "no filter".** Some APIs decide so, and may. Here the statement decides: it is a mistake, and the caller hears of it.
- **Forgetting the list.** `Number(["12"])` is even 12. Say that you want one text.
- **An empty board for a wrong question.** "Nobody fits" and "I did not understand you" are two answers: `200` with `[]`, and `400`.

## The whole solution

[[code-tabs]]
