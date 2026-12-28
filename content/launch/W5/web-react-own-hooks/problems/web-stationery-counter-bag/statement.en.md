At the school stationery counter you put things in a bag. The blue bar counts them, the slip says what to pay. The hook `useBag` in `use-bag.js` works, and all three parts call it. But put a notebook in: the bar still says `Your bag is empty`, the slip `To pay: ₹0`.

**Repair the counter so that the bar, the shelf and the slip always show the same bag.** Start in `counter.jsx`. You may change `bag-badge.jsx`, `shelf.jsx`, `pay-slip.jsx` and `use-bag.js` too. Keep the texts, labels, ids and classes.

- The bar says `Your bag is empty`, `1 thing in the bag` or `3 things in the bag`.
- The shelf shows how many of each are left. At `0 left` the button cannot be pressed.
- The slip has a line for each thing in the bag, such as `Chart paper × 2`, and the price of all.
- **Take one out** puts one piece back on the shelf. After the last piece the line goes.
- **Empty the bag** puts everything back: the shelf is full again, the slip has no line and says `To pay: ₹0`.

**Example.** Put in two Ruled notebooks and one Glue stick. The bar says `3 things in the bag`, the Glue stick has `0 left`, and the slip says `To pay: ₹115`.
