**Write `script.js`** so that the pump takes rupees or litres and works out the other with each key.

The page has the select `#rate` (Fuel) and two text fields, `#rupees` and `#litres`. The `value` of the chosen fuel is the price of one litre: `105`, `92.5` or `112.4`.

**While someone types**

- In `#rupees`: `#litres` shows how many litres that buys.
- In `#litres`: `#rupees` shows their cost.
- The worked out number always has two digits after the dot, rounded: `4.76`, `925.00`.
- The field typed in is **never** changed: `500` stays `500`.

**When the fuel changes**

- The number **typed last** stays, and the other is worked out again. Clicking into a field is not typing.

**Nothing to work out**

- If the field typed in is empty or holds no number above 0 (`0`, `-5`, `abc`), the other becomes empty. A new fuel then changes nothing.

**Example.** Petrol, `500` in Rupees: Litres shows `4.76`. Diesel: Rupees stays `500`, Litres shows `5.41`. Now `10` in Litres: Rupees shows `925.00`. (₹500 of petrol, or 10 litres of diesel.)
