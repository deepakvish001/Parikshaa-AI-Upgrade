The page `/stock` shows how many bags of blood a town's bank has. For each visit it rings the bank with `askBank(town)`. On the day of the camp hundreds of people look, and the bank can no longer work for all the ringing. A number that is a minute old is good enough.

Change `app/stock/page.tsx`, so that the bank is rung **once for each town** and its answer is kept for minutes, whoever is looking:

- `name` is used in the greeting, `Hello Asha, this is the stock in Nashik.` Without a name it says `Hello guest, …`.
- `sort=bags` shows the group with the most bags first. Without it the groups stay in the bank's order. Today `sort` does nothing.
- Small and capital letters in `town`, and spaces around it, make no difference to the bank. They may not cost another call.
- A town without a bank still gets `We know no blood bank in Goa.`

`/api/asks` shows how often each bank was rung since the site was started.

**Example.** These four visits ring the bank once, and `/api/asks` answers `{"nashik": 1}`:

```
/stock?town=Nashik&name=Asha
/stock?town=Nashik&name=Ravi
/stock?town=Nashik&sort=bags
/stock?town=nashik
```
