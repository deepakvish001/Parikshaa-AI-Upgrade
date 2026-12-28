At Rajnagar bus stand people type a notice when they lose or find something. The notices of each day are in `data.js`, but the wall is empty. **Write the function `showNotices(list)` in `script.js`**.

`list` is an array of objects, each with four texts: `kind` (`"lost"` or `"found"`), `item`, `words` and `from`.

`index.html` has a `<template>`, a piece of HTML that the browser does not show. It holds one empty `li` with the class `notice`. For each object in `list`, `#wall` gets one such `li`, in the same order:

- it also has the class `lost` or `found`, from `kind`,
- its elements `.item`, `.words` and `.from` show the texts with the same names.

**Every text is shown exactly as it was typed.** Someone may type `<b>`, `<3` or `&`. These characters are seen, and nothing turns bold or disappears.

**Each call replaces the notices of the call before, in one single change of `#wall`.** `page.js` counts, and below the wall it must say `Changes to the wall: 1`.

An empty list leaves `#wall` empty. The wall then writes a line of its own.

`page.js` calls your function with Monday's list when the page opens, and when someone presses a day.

**Example.** Monday has 4 notices. The first says `Left on the <b>last</b> seat of the 7:40 bus.`
