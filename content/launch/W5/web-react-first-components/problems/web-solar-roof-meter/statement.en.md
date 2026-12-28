The panels on our roof send one number a day: how much of a full sunny day they caught. The number is on the page, the coloured bar is missing. **Give the track and the bar their look in `solar-meter.jsx`.** The other files are fixed, so write it with `style` on the two elements.

Here `style` takes an object, so there are two pairs of braces: `style={{ width: 44, backgroundColor: "#ffc52e" }}`. The yellow sun in the same file has one.

- Names are one word with a capital inside: `backgroundColor`, not `background-color`.
- A plain number means pixels. A percentage is text, such as `"50%"`.

The data comes from `solar.js`: `today.percent` is a number from 0 to 100, `today.colour` is a colour as text.

- **The track** (class `track`) is `280` pixels wide.
- **The bar** (class `bar`, inside the track) is as wide as the day's percent of the track, and its background has the day's colour. At 0 no bar is seen, at 100 the track is full.

The button `Next day` is given: it changes `today` and draws your component again. The bar must follow.

**Example.** On Monday `today.percent` is `62` and `today.colour` is `"#e59500"`. The bar is orange and covers 62% of the track. After `Next day` it is Tuesday: green, 88%.
