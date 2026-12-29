**Write the colours of the parcel tags in `style.css`.** The HTML and `page.css` are fixed. Some sellers send a colour, others do not.

- A seller gives the colour as `--tag`. It stands on the `.tag` itself, on its `.parcel` or on the whole `.shop`; the nearest one counts. The words of the tag take this colour.
- Where no `--tag` is given, the words are `#4b5563`, on every label, light or dark.
- Parcel 203 says `--tag: initial`. That takes its shop's colour away, so its words are `#4b5563` too.
- The words of a `.returned` parcel are red, `#a61b1b`, whatever the seller wrote. `page.css` does this already; let it win.
- On every tag, the border, the background of the `.dot` and the lines (`stroke`) of the `svg` have the same colour as the words.

The paper of the tag, `#fffdf8`, and its sizes stay.

**Example:** the tag of parcel 208 has `--tag: #9a4300`, so words, border, dot and icon are all `#9a4300`. Parcel 204 has none, so all four are `#4b5563`.
