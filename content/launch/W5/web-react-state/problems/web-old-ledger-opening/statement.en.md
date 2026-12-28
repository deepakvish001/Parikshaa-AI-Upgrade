Munshi ji keeps last year's accounts in big red books in a cupboard. The new desk works, but it walks to the cupboard at every key you type. **Repair the component `LedgerDesk` in `ledger-desk.jsx`.** The other files are fixed. Keep the label, the buttons and the id `balance`.

`readLedger(book)` from `ledger.js` gives the old balance of a book as a number. Each call is one trip, and the page counts the trips.

- `#balance` shows the old balance and all that was added, like `₹860`. The old balance of a book can also be `₹0`.
- **Add**, or Enter in the field, adds the amount and empties the field. An amount that is not a whole number from 1 up changes nothing.
- **Rub out** takes away all that was added. The old balance stands there again.
- Once a desk is open, there is **no more trip**: not for typing, not for Add, not for Rub out.

Another book starts a new desk, and may make its own trip. `main.jsx` does that already.

**Count from zero** sets the trips on the page to 0, so that you can test.

**Example.** The seed shop has `₹860`. Press Count from zero, type 40 and press Add: the balance is `₹900` and the trips are still 0.
