Shaadi ke album me har photo ke paas `Share` button hai. Uske menu ke do items, `Send to` aur `Save as`, apna andar wala menu kholte hain. **`script.js` likho.** HTML aur CSS pakke hain.

`#share` aur dono parent items `aria-controls` me apne menu ka naam dete hain. Band menu par `hidden` hai, aur uske kholne wale par `aria-expanded="false"`; khule ke liye wo `"true"` hai.

**Mouse**

- `#share` ya parent item par click uska menu kholta hai, focus pehle item par. Doosra click use band karta hai.
- Ek waqt par ek hi andar wala menu khula hota hai.
- Bahar click sab band karta hai.

**Menu me keys**

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | **isi** menu ka agla ya pichhla item, ghoom kar |
| `ArrowRight`, `Enter`, `Space` parent item par | uska andar wala menu khulta hai, focus pehle item par |
| `ArrowLeft` andar wale menu me | sirf wahi band, focus uske parent item par |
| `Escape` | sirf focus wala menu band, focus uske kholne wale par: parent item ya `#share` |
| `Tab` | sab band, aur focus page me aage jaata hai |

Baaki jagah `ArrowRight` aur `ArrowLeft` kuch nahi karte.

Koi aur item **chunna**, click, `Enter` ya `Space` se, sab band karta hai aur focus `#share` par laata hai. `#said` `Copy link` dikhata hai, ya andar wale item ke liye `Send to: Family group`. Dobara khulne par dono andar wale menu band hain.

**Example.** `Save as` me `Escape` wapas `Save as` par laata hai; ek aur `Escape` menu band karta hai, focus `Share` par.
