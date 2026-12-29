**Write `script.js`** so that the order and total always match what is chosen.

The page has a `form` with two groups. One of three thalis is always chosen; of four extras, none, some or all. Each `input` has its name in `value` and its price in rupees in `data-price`:

- `Veg thali` 70, `Paneer thali` 95, `Egg thali` 85
- `Papad` 5, `Curd` 15, `Buttermilk` 12, `Gulab jamun` 20

**Show**

- `#order` holds the thali and then the extras, with ` + ` between: `Veg thali + Papad + Curd`. Extras stand in page order, **not** click order. Without extras only the thali: `Veg thali`.
- `#total` holds the total price: `₹90`.

**When**

- Both are right **as soon as the page opens**: `Paneer thali` and `Papad` are already chosen in the HTML.
- After that they change with every choice, by mouse or keyboard, also when an extra is taken off.

**Example.** The page opens with `Paneer thali + Papad` and `₹100`. Someone ticks Curd: `Paneer thali + Papad + Curd` and `₹115`.
