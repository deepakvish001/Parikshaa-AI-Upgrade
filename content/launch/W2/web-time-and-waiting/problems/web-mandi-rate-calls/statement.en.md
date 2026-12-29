**Write `script.js`** so that the rate page calls the server only when needed.

The read-only `server.js` gives `askRates(text)`, which makes one call (it writes a line like `Asked for: onion` on the slip and fills the table), and `clearRates()`, which empties the table and is not a call. Use the field's text without outer spaces.

**While someone types** in `#veg`:

- The page asks when nothing has been typed for **2 seconds**: once, with the text there then.
- If the field becomes empty or holds only spaces, call `clearRates()` at once and ask nothing. A waiting question is dropped.

**The button `#refresh`:**

- It asks **at once** with the field's text. A question waiting from typing is dropped.
- For **10 seconds** after a call by Refresh, more presses do nothing. They are not kept for later and do not make the 10 seconds longer.
- With an empty field it does nothing.

The button **4 seconds later** (`time.js`, read-only) moves the page's clock on.

**Example.** `onion` is typed without stopping: 2 seconds later the slip gets one line, `Asked for: onion`. Then three quick presses on **Refresh** add one more line.
