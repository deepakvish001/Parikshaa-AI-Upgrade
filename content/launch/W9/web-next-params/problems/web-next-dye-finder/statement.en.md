A weaver wants to send her sister the dye she found. But the address always says `/dyes`, whatever stands in the two fields, and the list never changes.

The page is ready: it reads `q`, `source` and `page` from the address and draws the list on the server.

**Finish `components/dye-finder.tsx`: what the visitor enters goes into the address.**

- The field `Dye name` sets `q`, with **every letter**. No letter gets lost in fast typing.
- `Source` sets `source` to the option's value, such as `insect`.
- Each field keeps what the other has set. An empty field, or `All`, has no key in the address.
- Every change drops `page`: the new list starts at its first page.
- **Back:** typing adds no step to the browser's history. Each choice of a source adds one.
- The fields always show what the address says: when it is opened, after Back, and after a click on `All dyes` in the menu.
- The site is not loaded anew. The server must hear of each new address, so `window.history` alone is not enough.

**Example.** On `/`, click `Find a dye` and type `och`. The address is `/dyes?q=och`, the list Red ochre, Cochineal and Yellow ochre. Back leads to `/`. If you choose `Insect` instead, only Cochineal is left, and Back brings all three again.
