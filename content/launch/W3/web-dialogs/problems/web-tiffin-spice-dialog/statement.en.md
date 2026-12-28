Four tiffins go out tomorrow, and each has its own spice. One dialog, `#spice`, asks for all of them. **Write `script.js`.** The HTML and the CSS are fixed.

**Opening**

- A click on a `Change` button opens the dialog as a **modal**: the page behind it cannot be used.
- `#spice-for` says whose tiffin it is, for example `For Nani`.
- The button of the level that this tiffin has **now** gets `aria-pressed="true"` and the focus. The other two levels have `aria-pressed="false"`.

**An answer: `Mild`, `Medium` or `Hot`**

- The dialog closes, and the `.spice` of this tiffin says the chosen word. No other tiffin changes.

**No answer: `Not now`** (`#not-now`) **or the `Escape` key**

- The dialog closes, and no tiffin changes. This also holds when an earlier dialog got an answer.

After every closing, the focus is on the `Change` button that opened the dialog. All of it must work again and again on the same page.

The buttons stand in a `<form method="dialog">`, so each of them already closes the dialog. How the answer reaches the page is up to you.

**Example.** Ravi has `Medium`. Press his `Change` and choose `Hot`: Ravi has `Hot`. Then press `Change` for Nani and choose `Not now`: Nani still has `Mild`.
