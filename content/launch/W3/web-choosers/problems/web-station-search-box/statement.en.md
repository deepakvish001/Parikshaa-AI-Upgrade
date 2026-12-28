A ticket page asks `Where do you get down?`, but the field `#stop` suggests nothing. **Make it a combobox with suggestions, in `index.html` and `script.js`.** `style.css` and `stops.js` are fixed. `findStops(text)` gives the stops `{ code, name }`, best first; it knows codes too.

**Roles**

- `#stop`: `role="combobox"`, `aria-autocomplete="list"`, `aria-controls="stops"`, and `aria-expanded`, `"true"` or `"false"`.
- `#stops`: `role="listbox"`, `aria-label="Stops"`, `hidden` while closed.
- Each stop: an `<li>` with `role="option"`, the id `stop-` and its code (`stop-RPK`), the name, and the code in a `span.code`.
- The focus stays in the field. The active option has `aria-selected="true"`, the others `"false"`, and `aria-activedescendant` on the field holds its id. With no active option that attribute is gone.

**Typing** opens the list with no active option. If nothing matches, the list is closed and `#none` says `No stop found for xyz`; otherwise `#none` is empty.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous option, going round; with none active, the first or the last. A closed list opens again |
| `Enter` | chooses the active option |
| `Escape` | closes the list and keeps the text; if it is closed, empties the field |
| `Tab` | goes on; the list closes, nothing is chosen |

**Pointer.** The option you point at becomes the active one, so the arrows go on from it. A click chooses.

**Choosing** puts the name in the field, closes the list, and `#ticket` says `Ticket to Rampur Kalan (RPK)`. Any later change of the text makes it `No stop chosen yet` again.
