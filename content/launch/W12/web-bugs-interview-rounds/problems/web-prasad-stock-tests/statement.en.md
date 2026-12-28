**The interviewer:** "One hour. Here is the store-room app of Shri Annakshetra, Vrindavan, and a note. Tests first, red on this app. Then mend it."

**Bhagwati Prasad, store-keeper:** "On Monday we asked for 20 kg of ghee and had 15. The app rightly said no, but then it showed **0 kg**! On Tuesday a boy typed -5, and we had 5 kg more than on the shelf."

**The rules**

- `GET /stock/ghee`: `{"item": "ghee", "kg": 15, "batches": [{"kg": 5, "goodTill": "2026-11-22"}, …]}`, the soonest to spoil first. A batch is good through its `goodTill` day; later it isn't shown, counted or given.
- `POST /stock/out` `{"item", "kg"}` takes from the soonest first: `200` and what is left, `{"item": "ghee", "kg": 12}`. All of it may go; an empty batch disappears.
- More than there is: `409`. `kg` is not a number above 0 (`-5`, `0`, `"5"`): `400`. Neither changes anything. Error words may change.
- `GET /stock/low`: `[{"item", "kg", "least"}]`, items under their least; exactly the least is not low.

**Write `stock-test.js`** and mend `stock.js` and `routes.js`. `node stock-test.js` must end by itself: exit code 0 if every rule holds, another if not. We also run your tests on other apps, right and broken. All have `makeStock({today, batches, least})` and `makeApp(stock)`; test through HTTP, as the example does.
