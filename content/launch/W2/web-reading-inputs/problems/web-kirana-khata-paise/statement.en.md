In a kirana shop, what a customer takes is written in the khata, and the last paisa must be right. **Write `script.js`** so that the total and the balance follow each key.

The page has the amounts `#sugar` (Sugar), `#tea` (Tea leaves) and `#soap` (Soap), then `#paid` (Paid now), and the lines `#total` and `#balance`.

**An amount** is one or more digits, and if needed a dot with at most two digits after it: `45`, `12.5` (that is 12 rupees 50 paise), `12.50`. `12.` is fine too, somebody is still typing. An empty field counts as 0. Everything else is wrong: `12abc`, `1.005`, `-5`, `1,200`.

**When all four fields are fine**

- `#total` is the sum of the three things, always with two digits of paise: `₹88.25`, `₹0.05`.
- `#balance` says `₹8.25 left to pay`, `₹11.75 to give back` or, when nothing is missing, `Nothing left to pay`.

**When a field is wrong**

- Its `aria-invalid` becomes `true`, and the page marks it red. For every other field it is `false`.
- `#total` says `Check the marked amount`, and `#balance` is empty.

**Example.** Sugar `45`, tea leaves `12.5`, soap `30.75`: the total is `₹88.25`. The customer pays `100`, and `#balance` says `₹11.75 to give back`.
