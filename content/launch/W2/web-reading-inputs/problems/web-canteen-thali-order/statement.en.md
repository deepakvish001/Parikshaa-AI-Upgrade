In the workshop canteen people choose a thali and some extras, and the cook wants one clear line with the price. **Write `script.js`** so that the order and the total always match what is chosen.

The page has a `form` with two groups. One of the three thalis is always chosen. Of the four extras, none, some or all may be chosen. Each `input` has its name in `value` and its price in rupees in `data-price`:

- `Veg thali` 70, `Paneer thali` 95, `Egg thali` 85
- `Papad` 5, `Curd` 15, `Buttermilk` 12, `Gulab jamun` 20

**What to show**

- `#order` holds the thali and then the extras, with ` + ` between them: `Veg thali + Papad + Curd`. The extras stand in the order of the page, **not** in the order of the clicks. Without extras there is only the thali: `Veg thali`.
- `#total` holds the price of everything together: `₹90`.

**When**

- Both are right **as soon as the page opens**: `Paneer thali` and `Papad` are already chosen in the HTML.
- After that they change with every choice, by mouse or keyboard, also when an extra is taken off again.

**Example.** The page opens with `Paneer thali + Papad` and `₹100`. Someone ticks Curd: `Paneer thali + Papad + Curd` and `₹115`.
