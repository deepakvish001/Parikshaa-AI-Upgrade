**Write `script.js`** so that one dialog, `#spice`, sets the spice of any of four tiffins. HTML and CSS are fixed.

**Opening**

- A click on a `Change` button opens the dialog as a **modal**.
- `#spice-for` says whose tiffin it is, for example `For Nani`.
- The button of this tiffin's present level gets `aria-pressed="true"` and focus. The other two have `aria-pressed="false"`.

**An answer: `Mild`, `Medium` or `Hot`**

- The dialog closes, and this tiffin's `.spice` says the chosen word. No other tiffin changes.

**No answer: `Not now`** (`#not-now`) **or `Escape`**

- The dialog closes, and no tiffin changes, also when an earlier dialog got an answer.

After every closing, focus is on the `Change` button that opened it. All of it must work again and again.

The buttons stand in a `<form method="dialog">`, so each already closes the dialog. How the answer reaches the page is up to you.

**Example.** Ravi has `Medium`. Press his `Change` and choose `Hot`: Ravi has `Hot`. Then `Change` for Nani and `Not now`: Nani still has `Mild`.
