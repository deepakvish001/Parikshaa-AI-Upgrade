## What I saw first

Mrs Hegde is sure of two things: the slip is wrong, and the printer does it. The first is a fact, the second a guess. So I asked for the same stay without any printer, `GET /api/stays/2/bill`:

```json
{ "in": "2026-10-03", "out": "2026-10-05", "leftAt": "9:30", "nights": 3, "toPay": 5040 }
```

The bill itself has three nights. `slip.js` prints a line for each of `bill.dates`: it told the truth about a wrong bill. The printer only made people *read* it.

## What I asked next

Why Mr Iyer and not the Fernandes family? I put the two stays side by side. Both slept two nights. The one difference in kind is the hour: they left at `10:15`, he at `9:30`. The desk types the hour as people say it, without a zero in front.

## Where it was

`bill.js` takes its nights from `nights.js`, and there the hour decides:

```js
stay.leftAt > CHECK_OUT   // "9:30" > "11:00"
```

Both sides are texts, and texts are compared letter by letter. `"9"` comes after `"1"`, so for the computer 9:30 is later than 11:00. `"10:15"` against `"11:00"` happens to come out right. Everyone who left before ten was charged for a late check-out, and only they.

## The repair

Compare times as numbers:

```js
function minutes(time) {
  const [hours, rest] = time.split(":").map(Number);
  return hours * 60 + rest;
}
```

## Why the smaller repairs are not enough

- **Taking a night off in the slip**, or in the bill, leaves the others wrong. `month.js` asks the same `nightsOf`: the calendar showed the Pepper room taken on 1 November when it was empty, and the income of the month was too high. Nobody had complained yet; that is all.
- **Comparing the hour alone** (`9 > 11`) makes 11:30 not late.
- **Writing the count anew** easily loses the small rule in the middle: a room for the day is one night even if it is given back at 17:30.
- **Adding the zero at check-out** repairs only the guests to come. The register already holds the old hours.

## How to see it sooner

Ask of any report: is the thing that shows the mistake also the thing that makes it? Go one step back at a time (slip, bill, nights) until the value is right going in and wrong coming out. And before you repair a function, search for who else calls it: here the search shows two more pages with the same fault.

## The whole solution

[[code-tabs]]
