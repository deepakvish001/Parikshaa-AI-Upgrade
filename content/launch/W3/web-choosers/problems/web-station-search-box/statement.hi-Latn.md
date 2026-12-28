Ticket page poochhta hai `Where do you get down?`, par field `#stop` kuch suggest nahi karta. **Use suggestions wala combobox banao, `index.html` aur `script.js` me.** `style.css` aur `stops.js` pakke hain. `findStops(text)` stops `{ code, name }` deta hai, sabse sahi pehle; use codes bhi pata hain.

**Roles**

- `#stop`: `role="combobox"`, `aria-autocomplete="list"`, `aria-controls="stops"`, aur `aria-expanded`, `"true"` ya `"false"`.
- `#stops`: `role="listbox"`, `aria-label="Stops"`, aur band rahne par `hidden`.
- Har stop: ek `<li>` jis par `role="option"`, id `stop-` aur uska code (`stop-RPK`), naam, aur code ek `span.code` me.
- Focus field me hi rehta hai. Active option par `aria-selected="true"` hai, baaki par `"false"`, aur field ke `aria-activedescendant` me uski id hai. Koi active option na ho to wo attribute hat jaata hai.

**Type karna** list ko bina active option ke kholta hai. Kuch match na ho to list band rehti hai aur `#none` kehta hai `No stop found for xyz`; warna `#none` khaali hai.

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | agla ya pichhla option, gol ghoomte hue; koi active na ho to pehla ya aakhri. Band list phir khulti hai |
| `Enter` | active option chunta hai |
| `Escape` | list band karta hai aur text rakhta hai; list band ho to field khaali karta hai |
| `Tab` | aage jaata hai; list band hoti hai, kuch chuna nahi jaata |

**Pointer.** Jis option par pointer hai wo active ban jaata hai, isliye arrows wahin se aage chalte hain. Click use chunta hai.

**Chunna** naam ko field me rakhta hai, list band karta hai, aur `#ticket` kehta hai `Ticket to Rampur Kalan (RPK)`. Uske baad text me koi bhi badlaav use phir `No stop chosen yet` bana deta hai.
