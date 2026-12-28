Bottles and chargers pile up at the college lost and found desk. **Write `script.js`** so that each form a student sends becomes a slip on the board, without loading the page again.

The fields of `#slip-form` have the names `thing`, `kind`, `finder`, `place` (four boxes) and `kept`.

**Sending** works with the `Add slip` button and with Enter in a text field. The browser checks the `required` fields: while one is empty, no slip is added and the form stays as it is.

**The slip** is a new `<li>` in `#slips`, with four `<p>` in this order:

1. The thing: `Blue steel bottle`
2. The ticked places in the order of the page, with a comma and a space between them: `Seen at Canteen, Library`. If none is ticked: `Place not known`
3. The kind and the name: `Bag or bottle, found by Kabir`
4. `Kept with the desk` or `Kept with the finder`

The newest slip is on **top**, the older ones below. Typed text stays plain text, also when it looks like HTML, such as `<b>Red</b>`.

**After that** the form is as it was when the page opened (text empty, boxes unticked, `The desk` chosen), and the focus is in the first field, `What did you find?`.

**Example.** Two slips are on the board and Zoya sends a third. Hers is on top, and the form is ready for the next student.
