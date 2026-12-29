**Write `script.js`** so that each form sent becomes a slip on the board, without reloading the page.

The fields of `#slip-form` have the names `thing`, `kind`, `finder`, `place` (four boxes) and `kept`.

**Sending** works with the `Add slip` button and with Enter in a text field. The browser checks the `required` fields: while one is empty, nothing is added and the form stays.

**The slip** is a new `<li>` in `#slips`, with four `<p>` in this order:

1. The thing: `Blue steel bottle`
2. The ticked places in page order, with comma and space: `Seen at Canteen, Library`. If none: `Place not known`
3. Kind and name: `Bag or bottle, found by Kabir`
4. `Kept with the desk` or `Kept with the finder`

The newest slip is on **top**. Typed text stays plain text, also `<b>Red</b>`.

**After that** the form is as when the page opened (text empty, boxes unticked, `The desk` chosen), and focus is in the first field, `What did you find?`.

**Example.** Two slips are on the board and a third is sent. It is on top, and the form is ready for the next student.
