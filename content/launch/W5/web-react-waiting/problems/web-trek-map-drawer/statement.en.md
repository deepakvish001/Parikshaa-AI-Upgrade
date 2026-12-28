Most people read only the days of a trek, yet everybody gets the code of the big map with the page. **Change `trek-page.tsx`** so that the map comes only when somebody wants it. The other files are fixed. Keep the label `My notes`, the class `drawer` and the button's texts.

`fetchMap()` from `map-file.ts` brings the file `trail-map.tsx` as a promise; the map is its default export. Do not import that file in any other way.

- **Before the first press** on **Open the map** nothing is fetched.
- **While the map is on its way**, an element with `role="status"` inside the `drawer` says `Unrolling the map…`. Everything else stays, and people can go on typing.
- **Once the map is there**, typing in the notes neither hides it nor changes the camp chosen on it.
- **Close the map** takes the drawer away. Opened again, the map is there at once, with any camp chosen. It is fetched one time only, even if the drawer was closed while the map was on its way.

The Practice line counts the fetches, and **Hold the map** keeps the file back.

Submit does not pass with a type error.

**Example.** The page opens: `Map fetched: 0`. Open the map, choose Lake Camp, type `rope` in the notes: Lake Camp is still chosen, and the line says `Map fetched: 1`.
