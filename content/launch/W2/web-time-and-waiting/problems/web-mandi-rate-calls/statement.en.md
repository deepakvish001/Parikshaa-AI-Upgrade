Farmers look up the day's rates on this page, and the market pays for every call to its server. **Write `script.js`** so that the page asks only when it has a reason to.

The read-only `server.js` gives you two functions. `askRates(text)` makes one call: it writes a line like `Asked for: onion` on the slip and fills the table. `clearRates()` empties the table and is not a call. Always use the field's text without spaces at its two ends.

**While someone types** in `#veg`:

- The page asks when nothing has been typed for **1 second**: once, with the text that is there then.
- If the field becomes empty, or holds only spaces, call `clearRates()` at once and ask nothing. A question that was still waiting is dropped.

**The button Refresh** (`#refresh`):

- It asks **at once** with the field's text. A question still waiting because of typing is dropped, so there is one call, not two.
- For **2 seconds** after a call by Refresh, more presses do nothing. They are not kept for later, and they do not make the 2 seconds longer.
- With an empty field it does nothing.

**Example.** Someone types `onion` without stopping: one second later the slip gets one line, `Asked for: onion`. Then three quick presses on **Refresh** add one more line.
