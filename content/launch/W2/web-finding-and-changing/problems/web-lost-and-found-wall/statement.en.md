**Write the function `showNotices(list)` in `script.js`** for the lost and found wall.

`list` is an array of objects with four texts: `kind` (`"lost"` or `"found"`), `item`, `words` and `from`. `data.js` has each day's list.

`index.html` has a `<template>` holding one empty `li` with class `notice`. For each object, `#wall` gets one such `li`, in the same order:

- it also has class `lost` or `found`, from `kind`,
- its `.item`, `.words` and `.from` show the texts with the same names.

**Every text is shown exactly as typed.** Someone may type `<b>`, `<3` or `&`. These are seen; nothing turns bold or disappears.

**Each call replaces the notices of the call before, in one single change of `#wall`.** `page.js` counts, and below the wall it must say `Changes to the wall: 1`.

An empty list leaves `#wall` empty.

`page.js` calls your function with Monday's list when the page opens, and when someone presses a day.

**Example.** Monday has 4 notices. The first says `Left on the <b>last</b> seat of the 7:40 bus.`
