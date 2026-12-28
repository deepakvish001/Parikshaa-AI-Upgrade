Sunita tai's page keeps a home's order in **two keys that belong together**. A phone may go off or fill up between two writes. **Write `script.js`** so that no order is ever half.

`tiffin-menu` holds `{"version":4,"menu":"Rajma chawal"}`, `tiffin-people` holds `{"version":4,"people":3}`.

**`openOrder()`** trusts them only if both are JSON with the **same number** as `version`. Otherwise it shows the usual order: `Dal roti`, `2` people.

**`#save`** writes both with the next version, or `1` if the page opened with no trusted pair. If `setItem` throws, both keys must hold **exactly what they held before** (or stay missing). The screen keeps its choices, and the next save uses the same number.

**`#status`** says:

- `Saved order: version 4` when trusted or just saved
- `Nothing saved yet` when both keys are missing
- `Saved order damaged, showing the usual one` for any other pair
- `Not saved yet` after a choice changes
- `Not saved: this phone is full` after a refused save

`#less` and `#more` change `#people`, from `1` to `6`. At an end that button is disabled, and the press moves the focus to the other.

The read-only phone buttons fill the storage and call `openOrder()`. Studio's preview forgets it on reopening, Submit does not.

**Example.** "Phone that went off" holds versions 8 and 7: Dal roti for 2.
