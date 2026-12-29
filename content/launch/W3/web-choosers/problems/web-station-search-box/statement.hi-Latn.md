**`#stop` ko suggestions wala combobox banao, `index.html` aur `script.js` me.** Ye `Where do you get down?` ke neeche hai. `style.css`, `stops.js` pakke. `findStops(text)` stops `{ code, name }` deta hai, best pehle; codes bhi pata hain.

**Roles**

- `#stop`: `role="combobox"`, `aria-autocomplete="list"`, `aria-controls="stops"`, `aria-expanded` `"true"`/`"false"`.
- `#stops`: `role="listbox"`, `aria-label="Stops"`, band ho to `hidden`.
- Har stop: `<li>` `role="option"`, id `stop-` + code (`stop-RPK`), naam, aur code `span.code` me.
- Focus field me rahe. Active option `aria-selected="true"`, baaki `"false"`, field ke `aria-activedescendant` me uski id. Active na ho to attribute nahi.

**Type karne par** list khulti hai, koi active nahi. Match na ho to list band aur `#none` `No stop found for xyz`; warna `#none` khaali.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | agla/pichhla option, gol; koi active na ho to pehla/aakhri. Band list phir khule |
| `Enter` | active option chune |
| `Escape` | list band, text rahe; band ho to field khaali |
| `Tab` | aage jaaye; list band, kuch na chune |

**Pointer.** Jis option par pointer ho wo active, arrows wahin se. Click chunta hai.

**Chunne par** naam field me, list band, `#ticket` `Ticket to Rampur Kalan (RPK)`. Text badalte hi phir `No stop chosen yet`.
