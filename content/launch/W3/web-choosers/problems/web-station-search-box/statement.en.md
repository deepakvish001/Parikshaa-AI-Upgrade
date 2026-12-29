**Make `#stop` a combobox with suggestions, in `index.html` and `script.js`.** It sits under `Where do you get down?`. `style.css` and `stops.js` are fixed. `findStops(text)` gives stops `{ code, name }`, best first; it knows codes too.

**Roles**

- `#stop`: `role="combobox"`, `aria-autocomplete="list"`, `aria-controls="stops"`, and `aria-expanded`, `"true"` or `"false"`.
- `#stops`: `role="listbox"`, `aria-label="Stops"`, `hidden` while closed.
- Each stop: an `<li>` with `role="option"`, id `stop-` plus its code (`stop-RPK`), the name, and the code in a `span.code`.
- Focus stays in the field. The active option has `aria-selected="true"`, others `"false"`, and the field's `aria-activedescendant` holds its id. With no active option the attribute is gone.

**Typing** opens the list with no active option. If nothing matches, the list is closed and `#none` says `No stop found for xyz`; otherwise `#none` is empty.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous option, going round; with none active, the first or last. A closed list opens again |
| `Enter` | chooses the active option |
| `Escape` | closes the list and keeps the text; if closed, empties the field |
| `Tab` | goes on; the list closes, nothing is chosen |

**Pointer.** The pointed option becomes active, so arrows go on from it. A click chooses.

**Choosing** puts the name in the field, closes the list, and `#ticket` says `Ticket to Rampur Kalan (RPK)`. Any later change of the text makes it `No stop chosen yet` again.
