Students stand in a line at Gupta print shop and ask what their notes will cost. The form is there, but it does not answer. **Make the component `PrintBill` in `print-bill.jsx` work.** The other files are fixed. Keep the labels, the classes and the id `total`.

The line `#total` always fits what is in the form:

- Sheets are pages times copies. A black sheet costs ₹2, a colour sheet ₹10.
- **Spiral binding** adds ₹30 to the order. From **50 sheets** up it is free.
- The text is the number of sheets and the price: `24 sheets, ₹48`. One sheet is `1 sheet, ₹2`.
- When Pages or Copies is empty or not a whole number from 1 up, it says `Enter pages and copies`.

The line changes with each key and each tick, whichever comes first.

**New order** puts the form back as it was at the start: Pages empty, Copies `1`, both boxes without a tick.

**Example.** 12 pages, 2 copies: `24 sheets, ₹48`. Then tick Spiral binding: `24 sheets, ₹78`.
