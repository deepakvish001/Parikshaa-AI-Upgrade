At the flower market the rates change through the day. A buyer picks a flower and looks only at the big green panel. An old rate there costs money. **Make the component `FlowerRates` in `flower-rates.jsx` work.** The other files are fixed. Keep the ids `flowers` and `picked`, and one button for each flower with its name and rate.

The component is given `flowers`, the list of now. Each flower has an `id`, a `name` and a `rate`. The button Next rates hands down a new list. A flower keeps its `id`, but its rate and its place in the list can change, and it can be sold out.

- A click on a flower picks it. Its button gets `aria-pressed="true"`, all others have `"false"`.
- `#picked` shows the picked flower with the **rate of now**: `Rose: ₹120 a kilo`.
- After new rates the same flower is still picked, and the panel shows its new rate.
- When nothing is picked, or the picked flower is not in the list of now, the panel says `Pick a flower` and no button is pressed.
- If that flower is back in a later list, it is shown as picked again.

**Example.** Pick Rose: `Rose: ₹120 a kilo`. Press Next rates: `Rose: ₹140 a kilo`.
