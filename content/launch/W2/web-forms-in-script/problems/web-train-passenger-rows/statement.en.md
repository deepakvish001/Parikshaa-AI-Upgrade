A family books one train ticket. **Write `script.js`** so that the page takes 1 to 6 passengers.

`#rows` holds the first row, a `<fieldset>`. The browser does not show `<template id="empty-row">`: its `content` is an empty row to copy.

**`Add passenger`** puts an empty row at the end and the focus in its `Name` field. In the template, labels point to their fields by `id`. In the page **no `id` may come twice**, also after rows were removed, and each label belongs to a field of its own row.

**`Remove`** takes its row away and puts the focus on `Add passenger`.

**After each:**

- The `<legend>`s say `Passenger 1`, `Passenger 2`, … without a gap.
- What was typed in the other rows stays.
- With 6 rows, `Add passenger` is disabled and `#limit` says `One ticket holds 6 passengers at most`. Below 6 it works, `#limit` is empty.
- A single row's `Remove` is disabled; with more rows all work.

**`Make the list`** sends the form: the browser checks the fields, the page stays, and `#ticket` holds one `<li>` a row, in order, and nothing older: `1. Asha, 34, Lower`. Names stay plain text, also `<b>Ravi</b>`.

**Example.** Of Asha, Ravi and Meena, Ravi's row is removed. Meena is now `Passenger 2`, with her name and age.
