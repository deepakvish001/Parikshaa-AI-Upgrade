At the pump one person says "₹500 of petrol", the next one says "10 litres of diesel". **Write `script.js`** so that the pump takes both and works out the other number with each key.

The page has the select `#rate` (Fuel) and two text fields, `#rupees` (Rupees) and `#litres` (Litres). The `value` of the chosen fuel is the price of one litre: `105`, `92.5` or `112.4`.

**While someone types**

- In `#rupees`: `#litres` shows how many litres that buys.
- In `#litres`: `#rupees` shows what they cost.
- The number worked out always has two digits after the dot, rounded: `4.76`, `925.00`.
- The field someone types in is **never** changed by the script: `500` stays `500`.

**When the fuel changes**

- The number somebody **typed last** stays as it is, and the other one is worked out again. Only clicking into a field is not typing.

**When there is nothing to work out**

- If the field typed in is empty, or holds no number above 0 (`0`, `-5`, `abc`), the other field becomes empty. A new fuel then changes nothing.

**Example.** The fuel is petrol, and someone types `500` in Rupees: Litres shows `4.76`. They change to diesel: Rupees stays `500`, and Litres shows `5.41`. Now they type `10` in Litres, and Rupees shows `925.00`.
