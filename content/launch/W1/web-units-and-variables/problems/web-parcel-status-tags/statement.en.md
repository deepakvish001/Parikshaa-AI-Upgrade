The craft post counter keeps parcels of three small shops, and a tag on each parcel tells its state. Some sellers send a colour for their tags, others do not. **Write the colours of the tags in `style.css`.** The HTML and `page.css` are fixed.

- A seller gives the colour as `--tag`. It stands on the `.tag` itself, on its `.parcel` or on the whole `.shop`; the nearest one counts. The words of the tag take this colour.
- Where no `--tag` is given, the words are `#4b5563`, on every label, light or dark.
- Parcel 203 says `--tag: initial`. That takes the colour of its shop away again, so its words are `#4b5563` too.
- The words of a `.returned` parcel are red, `#a61b1b`, whatever the seller wrote. `page.css` does this already; let it win.
- On every tag, three more things have the same colour as the words: the border, the background of the `.dot` and the lines (`stroke`) of the `svg`.

The paper of the tag, `#fffdf8`, and its sizes stay as they are.

**Example:** the tag of parcel 208 has `--tag: #9a4300`, so words, border, dot and icon are all `#9a4300`. Parcel 204 has none, so all four are `#4b5563`.
