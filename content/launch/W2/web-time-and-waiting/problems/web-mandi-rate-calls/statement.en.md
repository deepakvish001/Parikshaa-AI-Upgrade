Farmers look up the day's rates on this page, and the market pays for every call to its server. **Write `script.js`** so that the page asks only when needed.

The read-only `server.js` gives you two functions. `askRates(text)` makes one call: it writes a line like `Asked for: onion` on the slip and fills the table. `clearRates()` empties the table and is not a call. Use the field's text without spaces at its ends.

**While someone types** in `#veg`:

- The page asks when nothing has been typed for **2 seconds**: once, with the text that is there then.
- If the field becomes empty, or holds only spaces, call `clearRates()` at once and ask nothing. A question that was still waiting is dropped.

**The button Refresh** (`#refresh`):

- It asks **at once** with the field's text. A question still waiting from typing is dropped.
- For **10 seconds** after a call by Refresh, more presses do nothing. They are not kept for later and do not make the 10 seconds longer.
- With an empty field it does nothing.

The button **4 seconds later** (`time.js`, read-only) moves the page's clock on.

**Example.** Someone types `onion` without stopping: 2 seconds later the slip gets one line, `Asked for: onion`. Then three quick presses on **Refresh** add one more line.
