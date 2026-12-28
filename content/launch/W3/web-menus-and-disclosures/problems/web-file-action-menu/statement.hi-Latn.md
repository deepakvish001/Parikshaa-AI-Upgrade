Ek study group apni files share karta hai, aur har file ke paas actions ke liye teen dots wala button hai. Menus apne roles ke saath HTML me hain, par kuch khulta nahi. **`script.js` likho.** HTML aur CSS pakke hain.

Har `.file` me ek button `.actions` hai aur uska apna `.menu` hai jis par `role="menu"` hai; andar ke items buttons hain jin par `role="menuitem"` hai. Menu ka `hidden` aur button ka `aria-expanded` (`"true"` ya `"false"`) hamesha ek hi baat kehte hain. Ek waqt par zyada se zyada ek menu khula hota hai.

**Button par**

| Key ya mouse | |
|---|---|
| click, `Enter`, `Space`, `ArrowDown` | menu khulta hai, focus **pehle** item par |
| `ArrowUp` | menu khulta hai, focus **aakhri** item par |
| menu khula ho tab click | use band karta hai |

**Khule menu me**

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | agla ya pichhla item, kinaaron par ghoom kar |
| `Home`, `End` | pehla ya aakhri item |
| koi letter, chhota ya capital | usse shuru hone wala **agla** item, ghoom kar; aisa koi na ho to kuch nahi badalta |
| `Escape` | band, focus button par |
| `Tab` | band, aur focus page me hamesha ki tarah aage jaata hai |

Click, `Enter` ya `Space` se item **chunna**: `#said` action aur file dikhata hai, jaise `Rename: Lab readings`, menu band hota hai, aur focus button par hota hai. Bahar click karne se bhi menu band hota hai.

**Example.** Pehle menu me focus `Open` par hai. `d` `Download` par jaata hai, phir `d` `Duplicate` par, phir `Delete` par, aur phir se `Download` par.
