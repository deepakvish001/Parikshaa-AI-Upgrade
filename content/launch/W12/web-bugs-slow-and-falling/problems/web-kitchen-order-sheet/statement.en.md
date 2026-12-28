Vasantrao Kadam cooks for the Shri Annakshetra trust in Paithan:

> "On Ekadashi, 20 November, 412 orders had come. At five in the morning I opened the sheet, and it needed **eleven minutes**; the oil was smoking! The day before, with thirty orders, it came in under a minute. The database company writes that for this one sheet we knocked 1,300 times and had them read every order since 2023. I asked for one day!"

You have a small copy of that week.

**How the app should work**

- `GET /api/days/2026-11-20/sheet` gives `day`, `plates` (all together) and `orders` by token: `token`, `name`, `dishes` (`name` and `plates`, in the order asked for) and `amount`. An order without a devotee's number is a `Guest`.
- `GET /api/devotees/304/orders` lists one devotee's orders, newest first; unknown: `404`.
- `POST /api/orders` takes an order: `201` with its token. It stands on the sheet at once.
- `GET /ops/meter` tells `trips` and `documentsRead` since `POST /ops/meter/reset`. The sheet and a devotee's list each take **at most 5 trips**, however many orders, reading **at most 5 documents for each order shown, plus 10**.

`meter.js` stands in for the company's own counting: fixed, like `public/style.css`. Packages: `express`, `mongodb`. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
