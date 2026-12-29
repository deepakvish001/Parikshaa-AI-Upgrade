**Photo ke `Share` menu ke liye `script.js` likho.** Do items `Send to` aur `Save as` andar ke menu kholte hain. HTML, CSS pakke.

`#share` aur dono parent items `aria-controls` me menu batate hain. Band menu `hidden`, opener `aria-expanded="false"`; khule ka `"true"`.

**Mouse**

- `#share` ya parent item click menu khole, focus pehle item par. Doosra click band.
- Ek waqt ek inner menu.
- Bahar click sab band.

**Menu me keys**

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | **isi** menu ka agla/pichhla, gol |
| parent par `ArrowRight`, `Enter`, `Space` | inner menu khule, pehle item par focus |
| inner me `ArrowLeft` | sirf wo band, parent item par focus |
| `Escape` | sirf focus wala menu band, focus opener par: parent item ya `#share` |
| `Tab` | sab band; focus page me aage |

Baaki jagah `ArrowRight`/`ArrowLeft` kuch nahi.

Koi aur item **chunna** (click, `Enter`, `Space`) sab band, focus `#share`. `#said` `Copy link`, ya inner ke liye `Send to: Family group`. Dobara kholne par inner menus band.

**Example.** `Save as` me `Escape` wapas `Save as` par; ek aur `Escape` menu band, focus `Share`.
